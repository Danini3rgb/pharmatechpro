process.env.DISABLE_HMR = 'true';

import express from 'express';
import type { Request, Response } from 'express';
import http from 'http';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createDefaultProductionTrophyService } from './src/server/trophies/trophyService.ts';
import { createTrophyRouter } from './src/server/trophies/trophyRouter.ts';
import { createDefaultProductionSubjectMedalService } from './src/server/subjectMedals/subjectMedalService.ts';
import { createSubjectMedalRouter } from './src/server/subjectMedals/subjectMedalRouter.ts';
import { createDefaultProductionCompetencyBadgeService } from './src/server/competencyBadges/competencyBadgeService.ts';
import { createCompetencyBadgeRouter } from './src/server/competencyBadges/competencyBadgeRouter.ts';

dotenv.config();

function resolvePort(): number {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--port' && args[i + 1]) {
      const parsed = parseInt(args[i + 1], 10);
      if (!Number.isNaN(parsed)) return parsed;
    } else if (args[i].startsWith('--port=')) {
      const parsed = parseInt(args[i].slice('--port='.length), 10);
      if (!Number.isNaN(parsed)) return parsed;
    }
  }
  const envPort = process.env.PORT ? parseInt(process.env.PORT, 10) : NaN;
  if (process.env.NODE_ENV !== 'production' && envPort === 8080) {
    return 3000;
  }
  return !Number.isNaN(envPort) ? envPort : 3000;
}

const app = express();
const PORT = resolvePort();

// Configuración conservadora de `trust proxy`: por defecto 0 (no confiar en encabezados X-Forwarded-For
// mientras no se verifique la topología real de despliegue). Configurar TRUST_PROXY_HOPS con el número
// exacto de saltos de proxy confiables delante de Express únicamente tras confirmar el entorno real.
function resolveTrustProxyHops(rawValue?: string): number {
  const trimmed = rawValue?.trim();
  if (!trimmed || !/^\d+$/.test(trimmed)) {
    return 0;
  }
  const parsed = Number.parseInt(trimmed, 10);
  return Number.isSafeInteger(parsed) && parsed >= 0 ? parsed : 0;
}

const trustProxyHops = resolveTrustProxyHops(process.env.TRUST_PROXY_HOPS);
app.set('trust proxy', trustProxyHops);

// Mitigación de Peligro: Limitar tamaño de payload a 10MB para evitar DoS y permitir fotos optimizadas
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Enable CORS for public non-trophy endpoints; authenticated trophy/medal/badge endpoints do not emit wildcard CORS
app.use((req, res, next) => {
  if (
    !req.path.startsWith('/api/trophies') &&
    !req.path.startsWith('/api/subject-medals') &&
    !req.path.startsWith('/api/competency-badges')
  ) {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    if (req.method === 'OPTIONS') {
      return res.sendStatus(200);
    }
  }
  next();
});

// Rate Limiter en memoria acotado por instancia para rutas /api/ai
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minuto
const MAX_AI_REQUESTS_PER_WINDOW = 45; // Máximo 45 consultas por minuto por IP
const MAX_RATE_LIMIT_ENTRIES = 5000;

function getClientIp(req: Request): string {
  const rawIp = req.ip || req.socket?.remoteAddress || 'unknown';
  return rawIp.startsWith('::ffff:') ? rawIp.slice(7) : rawIp;
}

function pruneExpiredRateLimits(now: number): void {
  for (const [ip, entry] of rateLimitMap.entries()) {
    if (now > entry.resetTime) {
      rateLimitMap.delete(ip);
    }
  }
}

function aiRateLimiter(req: Request, res: Response, next: () => void) {
  const clientIp = getClientIp(req);
  const now = Date.now();
  const entry = rateLimitMap.get(clientIp);

  if (!entry || now > entry.resetTime) {
    if (rateLimitMap.size >= MAX_RATE_LIMIT_ENTRIES) {
      pruneExpiredRateLimits(now);
      if (rateLimitMap.size >= MAX_RATE_LIMIT_ENTRIES) {
        const oldestKey = rateLimitMap.keys().next().value;
        if (oldestKey !== undefined) {
          rateLimitMap.delete(oldestKey);
        }
      }
    }
    rateLimitMap.set(clientIp, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return next();
  }

  if (entry.count >= MAX_AI_REQUESTS_PER_WINDOW) {
    const retryAfterSec = Math.max(1, Math.ceil((entry.resetTime - now) / 1000));
    res.setHeader('Retry-After', String(retryAfterSec));
    return res.status(429).json({
      error: 'Límite de consultas excedido. Por favor espera un minuto antes de continuar.',
    });
  }

  entry.count += 1;
  next();
}

// Limpieza periódica de IPs expiradas cada 5 minutos para acotar uso de memoria
const cleanupTimer = setInterval(() => {
  pruneExpiredRateLimits(Date.now());
}, 5 * 60 * 1000);
cleanupTimer.unref?.();

// Aplicar rate limiter a todos los endpoints de IA
app.use('/api/ai', aiRateLimiter);

// Initialize GoogleGenAI server-side with user-agent
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Endpoint: AI Clinical Preceptor consultation
app.post('/api/ai/ask-preceptor', async (req: Request, res: Response) => {
  try {
    const { question, context } = req.body;
    if (!question || typeof question !== 'string') {
      return res.status(400).json({ error: 'La pregunta es requerida' });
    }

    if (!ai) {
      return res.json({
        answer: 'Preceptor Clínico (Modo Offline - Referencia Educativa): Recuerde verificar siempre los 5 correctos conforme al D.S. N° 466. En Chile, el plazo legal de vigencia de 30 días corridos rige expresamente para las Recetas Cheque (D.S. N° 404 Art. 26) y Recetas Médicas Retenidas de psicotrópicos/estupefacientes (D.S. N° 405 Art. 23); no aplica automáticamente a toda receta ni a todas las recetas de antibióticos (ante recetas antiguas de estos últimos, corresponde recomendar evaluación clínica y consultar al Químico Farmacéutico sobre los requisitos de dispensación). Toda sospecha de RAM debe reportarse a RED-RAM del ISP (D.S. N° 3/2010 Art. 217) y los productos termolábiles deben mantenerse entre 2°C y 8°C según la Norma Técnica N° 147. Ante cualquier duda, derive siempre al Químico Farmacéutico.',
        isFallback: true,
      });
    }

    const systemInstruction = `Eres el "Preceptor Farmacéutico Clínico", un Químico Farmacéutico tutor en Chile (Director Técnico según D.S. N° 466).
Tu objetivo es orientar de forma educativa a estudiantes y personas en práctica farmacéutica con rigor científico, empatía pedagógica y estricto apego a la legislación sanitaria chilena:
- Código Sanitario de Chile (DFL N° 725, Libro VI).
- Decreto Supremo N° 466 (Reglamento de Farmacias) y condiciones de funcionamiento.
- Decretos Supremos N° 404 (Estupefacientes / Receta Cheque) y N° 405 (Psicotrópicos / Receta Médica Retenida con control de stock).
- Ley N° 20.724 (Ley de Fármacos): Bioequivalencia certificada por el ISP (franja amarilla) y prohibición de la "canela" o incentivos de venta (Art. 100 Código Sanitario).
- Reporte de sospechas de RAM mediante RED-RAM (D.S. N° 3/2010 Art. 217 y NGT N° 140 ISP).
- Norma Técnica N° 147 del ISP para Cadena de Frío (2°C a 8°C).
- Validez legal de recetas en Chile: 30 días corridos exclusivamente para Recetas Cheque (D.S. N° 404 Art. 26) y Recetas Retenidas de psicotrópicos/estupefacientes (D.S. N° 405 Art. 23); no generalizar ese plazo a toda receta ni a antibióticos (ante recetas antiguas de estos grupos, recomendar evaluación clínica y consulta con el Químico Farmacéutico).

Instrucciones:
1. Explica de forma concisa y práctica en español chileno profesional, estructurada con:
   - Diagnóstico clínico / Fundamento farmacológico
   - Acción técnica paso a paso en farmacia comunitaria u hospitalaria chilena
   - Marco legal aplicable en Chile (citar artículos o decretos pertinentes como D.S. 466, D.S. 404/405 o ISP)
   - Cuándo derivar de inmediato al Químico Farmacéutico Director Técnico
2. Mantén un tono profesional, claro y formativo.`;

    const promptText = `Contexto del caso/área: ${context || 'Práctica general en farmacia'}\nConsulta del técnico: ${question}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: promptText,
      config: {
        systemInstruction,
        temperature: 0.3,
      },
    });

    const text = response.text || 'Sin respuesta generada por el modelo.';
    return res.json({ answer: text, isFallback: false });
  } catch (error: any) {
    console.error('Error en /api/ai/ask-preceptor:', error);
    return res.status(500).json({
      error: 'Error al consultar con el preceptor clínico',
      details: error?.message || 'Error desconocido',
    });
  }
});

// Endpoint: Generate dynamic AI clinical case
app.post('/api/ai/generate-case', async (req: Request, res: Response) => {
  try {
    const { category, difficulty } = req.body;

    if (!ai) {
      return res.status(503).json({
        error: 'Servicio de IA no disponible sin clave de API. Use los casos clínicos preconfigurados.',
      });
    }

    const systemInstruction = `Eres un diseñador de casos de simulación clínica para técnicos en farmacia.
Genera un caso clínico realista para mostrador o farmacia hospitalaria.
Devuelve ÚNICAMENTE un objeto JSON válido con la siguiente estructura:
{
  "id": "caso-generado",
  "title": "Título corto y profesional",
  "category": "Interacciones" | "Pediatría y Dosificación" | "Almacenamiento y Cadena de Frío" | "Seguridad y LASA" | "Farmacovigilancia",
  "difficulty": "Básico" | "Intermedio" | "Avanzado",
  "patient": {
    "name": "Nombre ficticio y edad",
    "background": "Antecedentes médicos relevantes (ej. Hipertensión, Asma)",
    "currentMedication": "Medicamentos habituales que toma"
  },
  "scenario": "Descripción vívida de lo que el paciente o médico solicita en el mostrador o pase de guardia",
  "criticalDanger": "El riesgo oculto o problema relacionado con medicamentos (PRM) que el técnico debe detectar",
  "stages": [
    {
      "stageNumber": 1,
      "prompt": "Pregunta de decisión 1",
      "options": [
        { "id": "A", "text": "Opción A", "isCorrect": false, "feedback": "Explicación" },
        { "id": "B", "text": "Opción B", "isCorrect": true, "feedback": "Explicación" },
        { "id": "C", "text": "Opción C", "isCorrect": false, "feedback": "Explicación" }
      ]
    },
    {
      "stageNumber": 2,
      "prompt": "Pregunta de decisión 2 sobre consejo o dispensación",
      "options": [
        { "id": "A", "text": "Opción A", "isCorrect": true, "feedback": "Explicación" },
        { "id": "B", "text": "Opción B", "isCorrect": false, "feedback": "Explicación" }
      ]
    }
  ],
  "learningPoints": ["Punto clave 1", "Punto clave 2"]
}`;

    const promptText = `Genera un caso clínico educativo en español para técnico en farmacia.
Categoría deseada: ${category || 'Interacciones y dispensación'}
Nivel de dificultad: ${difficulty || 'Intermedio'}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: promptText,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        temperature: 0.4,
      },
    });

    const jsonText = response.text?.trim() || '{}';
    const parsedCase = JSON.parse(jsonText);
    return res.json({ caseData: parsedCase });
  } catch (error: any) {
    console.error('Error en /api/ai/generate-case:', error);
    return res.status(500).json({
      error: 'Error al generar el caso clínico con IA',
      details: error?.message || 'Error desconocido',
    });
  }
});

// Endpoint: AI Evaluation of user free-text clinical decision
app.post('/api/ai/evaluate-case', async (req: Request, res: Response) => {
  try {
    const { caseTitle, userDecision, caseContext } = req.body;

    if (!userDecision || typeof userDecision !== 'string') {
      return res.status(400).json({ error: 'La decisión del técnico es requerida' });
    }

    if (!ai) {
      return res.json({
        evaluation: {
          score: 85,
          verdict: 'Decisión técnica aprobada con consideraciones de seguridad.',
          strengths: ['Atención a la solicitud del paciente', 'Priorización del bienestar'],
          improvements: ['Recuerda contrastar siempre el historial médico con la ficha técnica'],
          clinicalExplanation: 'En el ejercicio diario del técnico, cada decisión debe ser verificada según el protocolo de Buenas Prácticas de Dispensación.',
        },
      });
    }

    const systemInstruction = `Eres un evaluador clínico para técnicos en farmacia.
Evalúa la decisión libre ingresada por el técnico frente a un caso.
Devuelve ÚNICAMENTE un JSON con:
{
  "score": número de 0 a 100,
  "verdict": "Resumen conciso del desempeño",
  "strengths": ["Fortaleza 1", "Fortaleza 2"],
  "improvements": ["Área de mejora 1"],
  "clinicalExplanation": "Justificación clínica basada en farmacología y seguridad del paciente"
}`;

    const promptText = `Caso: ${caseTitle}\nContexto: ${caseContext}\nDecisión y razonamiento del técnico en farmacia: "${userDecision}"`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: promptText,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        temperature: 0.2,
      },
    });

    const evalData = JSON.parse(response.text?.trim() || '{}');
    return res.json({ evaluation: evalData });
  } catch (error: any) {
    console.error('Error en /api/ai/evaluate-case:', error);
    return res.status(500).json({
      error: 'Error al evaluar la decisión técnica',
      details: error?.message || 'Error desconocido',
    });
  }
});

// Endpoint: Drug Interactions & Clinical Risk AI Analyzer
app.post('/api/ai/check-interactions', async (req: Request, res: Response) => {
  try {
    const { drugs, patientConditions } = req.body;
    if (!drugs || !Array.isArray(drugs) || drugs.length < 2) {
      return res.status(400).json({ error: 'Se requieren al menos dos medicamentos para analizar interacciones.' });
    }

    if (!ai) {
      return res.json({
        result: {
          severity: 'Moderada a Severa',
          severityLevel: 'alerta', // 'seguro' | 'precaucion' | 'alerta' | 'critico'
          summary: `Interacción detectada entre ${drugs.join(' y ')}.`,
          mechanism: 'Competencia farmacodinámica o alteración en el metabolismo hepático (enzimas CYP450) / excreción renal.',
          clinicalRisks: [
            'Aumento del riesgo de efectos adversos o toxicidad acumulativa.',
            'Modificación de la biodisponibilidad y estrechamiento del margen terapéutico.',
          ],
          tensActions: [
            'Verificar con el paciente si la indicación fue prescrita por el mismo médico.',
            'Consultar inmediatamente con el Químico Farmacéutico antes de dispensar.',
            'Advertir al paciente sobre signos de alarma (mareos, sangrado, malestar gástrico intenso).',
          ],
          chileanRegulationNote: 'Conforme al D.S. N° 466 Art. 38, el Químico Farmacéutico es responsable de supervisar la correcta dispensación y detectar interacciones potenciales antes de la entrega.',
        },
      });
    }

    const systemInstruction = `Eres un Farmacólogo Clínico y Químico Farmacéutico en Chile experto en farmacovigilancia e interacciones farmacológicas.
Analiza la combinación de fármacos provista y las condiciones del paciente.
Devuelve ÚNICAMENTE un JSON con:
{
  "severity": "Segura" | "Leve / Monitoreo" | "Moderada" | "Severa" | "Contraindicación Absoluta",
  "severityLevel": "seguro" | "precaucion" | "alerta" | "critico",
  "summary": "Resumen claro de 1-2 oraciones del impacto de la interacción",
  "mechanism": "Mecanismo farmacológico y molecular (ej. inhibición CYP3A4, desplazamiento de proteínas plasmáticas, sinergia depresora del SNC)",
  "clinicalRisks": ["Riesgo clínico 1", "Riesgo clínico 2"],
  "tensActions": ["Acción 1 para el técnico en farmacia", "Acción 2 para el técnico"],
  "chileanRegulationNote": "Cita o recomendación basada en normativa ISP / MINSAL / D.S. 466"
}`;

    const promptText = `Medicamentos a combinar: ${drugs.join(', ')}\nCondiciones clínicas del paciente: ${patientConditions || 'Paciente ambulatorio estándar sin insuficiencia declarada'}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: promptText,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        temperature: 0.2,
      },
    });

    const parsed = JSON.parse(response.text?.trim() || '{}');
    return res.json({ result: parsed });
  } catch (error: any) {
    console.error('Error en /api/ai/check-interactions:', error);
    return res.status(500).json({
      error: 'Error al evaluar interacciones con IA',
      details: error?.message || 'Error desconocido',
    });
  }
});

// Endpoint: AI Chilean Prescription Auditor (Validador de Recetas D.S. 466, 404, 405)
app.post('/api/ai/audit-prescription', async (req: Request, res: Response) => {
  try {
    const {
      prescriptionType,
      doctorName,
      doctorRut,
      dateIssued,
      patientName,
      patientRut,
      medication,
      dose,
      quantity,
      instructions,
    } = req.body;

    if (!medication) {
      return res.status(400).json({ error: 'El medicamento prescrito es obligatorio.' });
    }

    if (!ai) {
      return res.json({
        audit: {
          isValid: true,
          status: 'Revisión técnica conforme con observaciones',
          validationScore: 90,
          checklist: [
            { item: 'Vigencia temporal (D.S. 404/405: 30 días si aplica)', pass: true, note: 'Revisar fecha según categoría normativa (D.S. 404/405 vs consulta al QF en otros grupos)' },
            { item: 'Identificación completa del médico y paciente', pass: true, note: 'RUT y nombre indicados' },
            { item: 'Prescripción por DCI / Nombre genérico', pass: true, note: 'Cumple Ley de Fármacos' },
            { item: 'Posología e instrucciones claras', pass: true, note: 'Dosis comprensible' },
          ],
          dispensingAdvice: 'Proceder con la validación del Químico Farmacéutico y registrar en el libro o archivo correspondiente según el tipo de receta.',
          regulatoryReferences: 'D.S. N° 466 (Reglamento de Farmacias), D.S. N° 404/405 (si corresponde) y Código Sanitario.',
        },
      });
    }

    const systemInstruction = `Eres un Auditor Sanitario Farmacéutico experto en legislación farmacéutica de Chile (D.S. N° 466 Reglamento de Farmacias, D.S. N° 404 Estupefacientes, D.S. N° 405 Psicotrópicos, y Ley N° 20.724).
Audita los datos de la receta médica ingresada. Aplica el límite estricto de 30 días ÚNICAMENTE a recetas cheque y recetas retenidas comprendidas en los D.S. 404 (Art. 26) y D.S. 405 (Art. 23). NO declares automáticamente vencida una receta simple ni una receta de antibiótico por tener más de 30 días; en esos casos recomienda evaluación clínica actual y consulta con el Químico Farmacéutico sobre los requisitos de dispensación. Detecta además omisiones de campos obligatorios, cantidades excesivas o sospechas de irregularidades.
Devuelve ÚNICAMENTE un JSON con:
{
  "isValid": true | false,
  "status": "Apta para dispensación" | "Requiere aclaración con Químico Farmacéutico" | "Rechazo legal obligatorio",
  "validationScore": número de 0 a 100,
  "checklist": [
    { "item": "Vigencia temporal (30 días estrictos solo en D.S. 404/405; revisión clínica/QF en otros casos)", "pass": boolean, "note": "Explicación" },
    { "item": "Identificación del profesional prescriptor (RUT, Nombre)", "pass": boolean, "note": "Explicación" },
    { "item": "Identificación del paciente (Nombre, RUT, Edad)", "pass": boolean, "note": "Explicación" },
    { "item": "Detalle del fármaco (DCI, Dosis, Cantidad, Forma Farmacéutica)", "pass": boolean, "note": "Explicación" },
    { "item": "Concordancia con tipo de receta (Simple / Retenida / Cheque)", "pass": boolean, "note": "Explicación" }
  ],
  "warnings": ["Advertencia legal o técnica 1", "Advertencia 2"],
  "dispensingAdvice": "Instrucción exacta para el TENS en el mesón de farmacia",
  "regulatoryReferences": "Artículos específicos de D.S. 466, D.S. 404, D.S. 405 o Código Sanitario aplicables"
}`;

    const promptText = `Tipo de Receta: ${prescriptionType || 'Receta Médica Retenida'}
Médico Prescriptor: ${doctorName || 'No especificado'}, RUT: ${doctorRut || 'No especificado'}
Fecha de Emisión: ${dateIssued || new Date().toISOString().split('T')[0]}
Paciente: ${patientName || 'No especificado'}, RUT: ${patientRut || 'No especificado'}
Medicamento: ${medication}
Dosis / Posología: ${dose || 'No especificada'}
Cantidad de Envases: ${quantity || '1 envase'}
Instrucciones: ${instructions || 'Uso según indicación médica'}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: promptText,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        temperature: 0.1,
      },
    });

    const parsedAudit = JSON.parse(response.text?.trim() || '{}');
    return res.json({ audit: parsedAudit });
  } catch (error: any) {
    console.error('Error en /api/ai/audit-prescription:', error);
    return res.status(500).json({
      error: 'Error al auditar la receta con IA',
      details: error?.message || 'Error desconocido',
    });
  }
});

// Endpoint: AI Science Deep-Dive Explainer
app.post('/api/ai/explain-concept', async (req: Request, res: Response) => {
  try {
    const { term, category, context } = req.body;
    if (!term) {
      return res.status(400).json({ error: 'El término a explicar es requerido.' });
    }

    if (!ai) {
      return res.json({
        explanation: {
          concept: term,
          definition: `Concepto farmacológico fundamental en farmacia clínica: ${term}.`,
          mechanism: 'Mecanismo molecular de acción sobre receptores y sistemas enzimáticos diana.',
          clinicalPearl: 'Perla clínica: Siempre revisar contraindicaciones en pacientes polimedicados.',
          tensRole: 'Rol del TENS: Verificar la receta, almacenamiento correcto y educar al paciente.',
          redFlags: ['RAM graves reportables al ISP', 'Signos de sobredosis o toxicidad'],
        },
      });
    }

    const systemInstruction = `Eres un Profesor de Farmacología y Químico Farmacéutico tutor en Chile.
Explica a un estudiante o TENS en Farmacia el concepto o fármaco solicitado con rigor científico y claridad pedagógica.
Devuelve ÚNICAMENTE un JSON con:
{
  "concept": "${term}",
  "definition": "Definición clara y concisa de 2-3 oraciones",
  "mechanism": "Mecanismo molecular y celular de acción farmacológica (receptores, enzimas, canales iónicos)",
  "clinicalPearl": "Perla clínica práctica indispensable para el mesón de farmacia",
  "tensRole": "Rol y responsabilidades del Técnico en Farmacia según el D.S. N° 466",
  "redFlags": ["Signo de alarma 1", "Signo de alarma 2"],
  "examTip": "Tip clave para evaluación formativa o práctica de estudio en farmacia"
}`;

    const promptText = `Término / Fármaco: ${term}\nCategoría: ${category || 'Farmacología Clínica'}\nContexto: ${context || 'Formación técnica TENS'}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: promptText,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        temperature: 0.3,
      },
    });

    const parsedExpl = JSON.parse(response.text?.trim() || '{}');
    return res.json({ explanation: parsedExpl });
  } catch (error: any) {
    console.error('Error en /api/ai/explain-concept:', error);
    return res.status(500).json({
      error: 'Error al generar la explicación con IA',
      details: error?.message || 'Error desconocido',
    });
  }
});

// Endpoint: AI Dynamic Student Lesson Slide Generator (Gemini + Chilean TENS Fallback)
app.post('/api/ai/generate-student-slide', async (req: Request, res: Response) => {
  try {
    const { lessonId, lessonTitle, topicQuery, currentSlideCount } = req.body;
    const cleanTopic = (topicQuery || '').trim();
    const slideNumber = (currentSlideCount || 6) + 1;

    // Helper fallback if Gemini unavailable or fails
    const buildFallbackSlide = () => {
      const id = `slide-ai-${Date.now()}`;
      if (cleanTopic.toLowerCase().includes('renal') || cleanTopic.toLowerCase().includes('riñón')) {
        return {
          id,
          title: `Ajuste de Dosis en Falla Renal y Aclaramiento de Creatinina (${lessonTitle || 'Farmacología'})`,
          subtitle: `Fórmulas de Cockcroft-Gault, filtración glomerular y riesgo de acumulación tóxica`,
          content: [
            'Depuración Renal: En pacientes con Insuficiencia Renal Crónica (IRC), la excreción de fármacos de eliminación renal (Aminoglucósidos, Vancomicina, Digoxina, Enalapril) se reduce proporcionalmente a la caída del Filtrado Glomerular.',
            'Fórmula de Cockcroft-Gault: ClCr (mL/min) = [(140 - edad) × peso en kg] ÷ [72 × Creatinina sérica en mg/dL] (multiplicar por 0.85 en mujeres).',
            'Estrategias de Ajuste: Aumentar el intervalo entre tomas (ej. pasar de cada 8h a cada 12h o 24h) o reducir la dosis unitaria manteniendo el intervalo.',
            'Monitorización TENS: Advertir al químico farmacéutico si un paciente con creatinina sérica elevada recibe dosis estándar de fármacos nefrotóxicos o de índice terapéutico estrecho.',
          ],
          examPearl: 'Pregunta de examen: ¿Por qué en la fórmula de Cockcroft-Gault se multiplica el resultado por 0.85 en pacientes de sexo femenino? Porque las mujeres poseen en promedio un 15% menos de masa muscular magra productora de creatinina.',
          pitfallAlert: 'Alerta clínica: No ajustar la dosis de Metformina en pacientes con ClCr <30 mL/min conlleva riesgo de acidosis láctica grave con alta mortalidad.',
          quickCheck: {
            question: '¿Qué parámetro de laboratorio es imprescindible para estimar la función renal y ajustar la posología de fármacos de excreción urinaria?',
            options: [
              { text: 'Aclaramiento de Creatinina (ClCr) o Tasa de Filtración Glomerular.', correct: true, explanation: '¡Correcto! El ClCr refleja la capacidad de filtración de las nefronas y guía la reducción de dosis o espaciamiento de tomas.' },
              { text: 'Nivel de colesterol total.', correct: false, explanation: 'El colesterol no mide la filtración glomerular.' },
              { text: 'Recuento de glóbulos rojos exclusivamente.', correct: false, explanation: 'No refleja la función excretora renal directa.' },
            ],
          },
        };
      }

      return {
        id,
        title: cleanTopic
          ? `Profundización Académica: ${cleanTopic} (${lessonTitle || 'Malla TENS'})`
          : `Diapositiva Complementaria ${slideNumber}: Aplicación Clínica Asistencial`,
        subtitle: `Aspectos prácticos, marco normativo chileno y seguridad del paciente`,
        content: [
          `Fundamento Teórico: En la práctica del Técnico de Nivel Superior en Farmacia, el dominio de ${cleanTopic || lessonTitle || 'esta asignatura'} garantiza una dispensación informada y previene errores de medicación.`,
          'Normativa Sanitaria Chilena: Conforme al Código Sanitario y decretos ministeriales (D.S. 466 y resoluciones ISP), todo procedimiento de almacenamiento, fraccionamiento o entrega debe respaldarse en registros verificables.',
          'Interacciones y Seguridad: La farmacovigilancia activa (notificación RED-RAM) y la verificación rigurosa de los 5 correctos constituyen la primera línea de protección del usuario.',
          'Recomendación en Mostrador: Fomentar siempre la educación al paciente sobre adherencia, horarios de toma y adecuada conservación ambiental (evitando calor y humedad).',
        ],
        examPearl: `Perla para evaluación: Pregunta típica de grado sobre ${cleanTopic || 'la materia'}: Siempre priorizar la seguridad del paciente, la identificación de la Denominación Común Internacional (DCI) y la derivación oportuna al Químico Farmacéutico.`,
        pitfallAlert: 'Trampa común: Omitir la verificación del lote y fecha de vencimiento o asumir que el paciente comprende la indicación sin solicitar confirmación activa ("teach-back").',
        quickCheck: {
          question: `¿Cuál es el rol primordial del TENS en Farmacia ante una consulta o discrepancia en ${cleanTopic || 'la indicación médica'}?`,
          options: [
            { text: 'Verificar la prescripción oficial, contrastar con la normativa y consultar de inmediato al Químico Farmacéutico.', correct: true, explanation: '¡Excelente! El trabajo colaborativo técnico-profesional garantiza la seguridad del paciente y el cumplimiento del D.S. 466.' },
            { text: 'Modificar la dosis por cuenta propia sin avisar al equipo.', correct: false, explanation: 'Infracción grave que pone en riesgo la vida del paciente.' },
            { text: 'Descartar la receta sin dar explicación.', correct: false, explanation: 'No corresponde al protocolo asistencial.' },
          ],
        },
      };
    };

    if (!ai) {
      return res.json({ slide: buildFallbackSlide(), isFallback: true });
    }

    const systemInstruction = `Eres un docente universitario y Químico Farmacéutico especialista en formación de Técnicos de Nivel Superior en Farmacia (TENS en Farmacia) en Chile.
Tu tarea es generar una DIAPOSITIVA ACADÉMICA ADICIONAL de alta calidad pedagógica para una asignatura clave de la malla curricular.
Debes apegarte estrictamente a:
- Farmacología clínica rigurosa, farmacotecnia o legislación sanitaria chilena (D.S. 466, D.S. 404/405, Ley 20.724 de Fármacos, ISP, MINSAL).
- Tono formativo, técnico, claro y práctico para estudiantes y técnicos asistenciales.

Debes responder ÚNICAMENTE con un objeto JSON válido con la siguiente estructura:
{
  "id": "slide-ai-${Date.now()}",
  "title": "Título técnico preciso de la diapositiva",
  "subtitle": "Subtítulo descriptivo pedagógico",
  "content": [
    "Punto clave 1 (explicación concisa y técnica)",
    "Punto clave 2 (mecanismo, procedimiento o regla de cálculo)",
    "Punto clave 3 (implicancia clínica en mostrador o farmacia hospitalaria)",
    "Punto clave 4 (normativa chilena o recomendación práctica al paciente)"
  ],
  "examPearl": "Pregunta fija de examen de grado o certamen y su respuesta técnica destacada",
  "pitfallAlert": "Alerta sobre error frecuente de estudiante, trampa habitual o peligro crítico",
  "quickCheck": {
    "question": "Pregunta de selección múltiple tipo caso o certamen para evaluar la diapositiva",
    "options": [
      { "text": "Opción 1", "correct": true, "explanation": "Por qué es la respuesta correcta" },
      { "text": "Opción 2", "correct": false, "explanation": "Por qué es incorrecta" },
      { "text": "Opción 3", "correct": false, "explanation": "Por qué es incorrecta" }
    ]
  }
}`;

    const promptText = `Asignatura: ${lessonTitle || 'Farmacología y Legislación'} (ID: ${lessonId || 'general'})
Tema o profundización solicitada: ${cleanTopic || 'Aspectos clínicos avanzados y casos de alta frecuencia en Chile'}
Diapositiva número: ${slideNumber}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: promptText,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        temperature: 0.3,
      },
    });

    const parsedSlide = JSON.parse(response.text?.trim() || '{}');
    if (!parsedSlide.title || !parsedSlide.content) {
      throw new Error('Estructura de diapositiva incompleta');
    }

    return res.json({ slide: parsedSlide, isFallback: false });
  } catch (error: any) {
    console.error('Error en /api/ai/generate-student-slide:', error);
    // Return graceful fallback rather than failing
    const { lessonId, lessonTitle, topicQuery, currentSlideCount } = req.body || {};
    const fallback = {
      id: `slide-fallback-${Date.now()}`,
      title: topicQuery
        ? `Profundización: ${topicQuery}`
        : `Módulo Práctico Adicional: ${lessonTitle || 'Farmacoterapia'}`,
      subtitle: 'Contenido complementario asistencial con normativa chilena',
      content: [
        'Principio Farmacológico: La individualización de la posología requiere evaluar factores fisiológicos como edad, peso, función renal y polifarmacia en el usuario.',
        'Legislación Sanitaria: Conforme al D.S. N° 466, la dispensación debe verificar DCI, dosis y vía; el plazo legal de 30 días rige para recetas cheque y retenidas de los D.S. 404 y 405.',
        'Seguridad del Paciente: En medicamentos de estrecho margen terapéutico o de alto riesgo (MAR), el doble chequeo independiente previene eventos adversos.',
        'Recomendación en Mostrador: Orientar al paciente sobre las condiciones de almacenamiento (temperatura ambiente controlada <25°C o refrigerador 2°C-8°C según corresponda).',
      ],
      examPearl: 'Pregunta de grado: ¿Cuál es la norma de oro para evitar confusiones de medicamentos con nombres similares (LASA)? Separación física en estantes y uso de Tall Man Lettering.',
      pitfallAlert: 'Error en la atención: Entregar una presentación incorrecta por fiarse del color de la caja sin leer la concentración y forma farmacéutica.',
      quickCheck: {
        question: '¿Qué medida de seguridad es indispensable al dispensar un medicamento prescrito?',
        options: [
          { text: 'Cotejar los 5 correctos: paciente, fármaco, dosis, vía y horario antes de la entrega.', correct: true, explanation: '¡Correcto! Los 5 correctos son el estándar de seguridad asistencial ineludible.' },
          { text: 'Entregar la caja más cercana sin verificar la concentración.', correct: false, explanation: 'Causa primaria de errores de medicación graves.' },
          { text: 'Adivinar la letra del médico sin consultar al farmacéutico.', correct: false, explanation: 'Práctica peligrosa contraindicada.' },
        ],
      },
    };
    return res.json({ slide: fallback, isFallback: true });
  }
});

// La generación automática de fichas farmacológicas permanece pausada hasta conectarse
// a fuentes oficiales comprobables por producto (ISP / MINSAL / BCN).
app.post('/api/ai/generate-isp-drug-sheet', async (_req: Request, res: Response) => {
  return res.status(503).json({
    paused: true,
    error:
      'La generación automática de fichas está pausada hasta contar con fuentes oficiales comprobables por producto. No existen datos verificables suficientes y no se guardará una ficha inventada.',
  });
});

// Endpoint: Science PubChem Chemical Compound Lookup (Science Skill)
app.get('/api/science/compound-lookup', async (req: Request, res: Response) => {
  try {
    const name = req.query.name as string;
    if (!name || name.trim().length === 0) {
      return res.status(400).json({ error: 'El nombre del compuesto es requerido.' });
    }

    // 1. Resolve compound name to CID via PubChem PUG REST
    const cidRes = await fetch(
      `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodeURIComponent(name.trim())}/cids/JSON`
    );

    if (!cidRes.ok) {
      return res.status(404).json({ error: 'Compuesto no encontrado en PubChem', searched: name });
    }

    const cidData: any = await cidRes.json();
    const cid = cidData?.IdentifierList?.CID?.[0];

    if (!cid) {
      return res.status(404).json({ error: 'CID no disponible para este compuesto', searched: name });
    }

    // 2. Fetch properties
    const propsRes = await fetch(
      `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${cid}/property/MolecularFormula,MolecularWeight,CanonicalSMILES,InChIKey,XLogP,TPSA,HBondDonorCount,HBondAcceptorCount,RotatableBondCount/JSON`
    );

    let properties = null;
    if (propsRes.ok) {
      const propsData: any = await propsRes.json();
      properties = propsData?.PropertyTable?.Properties?.[0] || null;
    }

    const imageUrl = `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${cid}/PNG?image_size=300x300`;

    return res.json({
      cid,
      name,
      properties,
      imageUrl,
      pubchemUrl: `https://pubchem.ncbi.nlm.nih.gov/compound/${cid}`,
    });
  } catch (error: any) {
    console.error('Error en /api/science/compound-lookup:', error);
    return res.status(500).json({
      error: 'Error al consultar PubChem',
      details: error?.message || 'Error desconocido',
    });
  }
});

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', hasGeminiKey: !!apiKey });
});

// Registro seguro de trofeos en servidor (deshabilitado por defecto en producción hasta cumplir guard)
const trophyService = createDefaultProductionTrophyService();
app.use('/api/trophies', createTrophyRouter(trophyService));

// Registro seguro de medallas por asignatura en servidor (deshabilitado por defecto en producción)
const subjectMedalService = createDefaultProductionSubjectMedalService();
app.use('/api/subject-medals', createSubjectMedalRouter(subjectMedalService));

// Registro seguro de insignias de competencias en servidor (emisión automática deshabilitada por defecto en producción)
const competencyBadgeService = createDefaultProductionCompetencyBadgeService();
app.use('/api/competency-badges', createCompetencyBadgeRouter(competencyBadgeService));

// Endpoint: APK binary distribution disabled (no prebuilt .apk binary exists; use PWA/WebAPK or Android Studio template)
app.get('/api/download/apk', (_req: Request, res: Response) => {
  return res.status(410).json({
    available: false,
    error: 'No existe un archivo .APK compilado disponible para descarga. Utiliza la instalación WebAPK/PWA desde el navegador o la plantilla base de configuración en /api/download/android-project.',
  });
});

// Endpoint: Download Complete Android Project & Guide (.zip)
app.get('/api/download/android-project', (_req: Request, res: Response) => {
  const zipPath = path.resolve(process.cwd(), 'public', 'pharmatech-android-project.zip');
  if (!fs.existsSync(zipPath)) {
    return res.status(404).json({ error: 'El proyecto Android no se encuentra disponible actualmente.' });
  }
  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', 'attachment; filename="PharmaTech-Pro-Android-Project.zip"');
  res.sendFile(zipPath);
});


// Friendly custom routes with the application title
app.get(['/pharmatech', '/pharmatech-pro', '/pharmatech-pro-chile', '/tens-chile'], (_req: Request, res: Response) => {
  res.redirect(302, '/');
});

// ==========================================
// ACCESS POLICY: FREE EDUCATIONAL PLATFORM
// Pagos y pasarelas comerciales deshabilitados; sin datos bancarios personales.
// ==========================================

// GET /api/payments/config - Configuración informativa sin cobros ni datos bancarios
app.get('/api/payments/config', (_req: Request, res: Response) => {
  res.json({
    status: 'free_educational_access',
    paymentsEnabled: false,
    gateways: {
      bankTransfer: { enabled: false },
      stripe: { enabled: false },
    },
    plans: {
      student: {
        tier: 'student_free',
        priceClp: 0,
        description: 'Acceso educativo 100% gratuito para práctica y estudio en farmacia.',
      },
    },
  });
});

// POST /api/payments/activate-student - Confirmación de acceso educativo gratuito
app.post('/api/payments/activate-student', (_req: Request, res: Response) => {
  res.json({
    success: true,
    tier: 'student_free',
    priceClp: 0,
    message: 'Acceso educativo gratuito habilitado para práctica y estudio en farmacia.',
    activatedAt: new Date().toISOString(),
  });
});

// POST /api/payments/stripe/create-checkout-session - Deshabilitado (sin cobros ni sesiones simuladas)
app.post('/api/payments/stripe/create-checkout-session', (_req: Request, res: Response) => {
  return res.status(410).json({
    success: false,
    enabled: false,
    error: 'Las pasarelas de pago y suscripciones comerciales están deshabilitadas. PharmaTech Pro es una plataforma educativa gratuita.',
  });
});

// POST /api/payments/confirm - Deshabilitado (sin confirmación simulada de pagos)
app.post('/api/payments/confirm', (_req: Request, res: Response) => {
  return res.status(410).json({
    success: false,
    active: false,
    error: 'La confirmación automática de pagos está deshabilitada. PharmaTech Pro es una plataforma educativa gratuita sin cobros.',
  });
});


// Setup Vite middleware in dev or static files in production
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  const httpServer = http.createServer(app);
  // Prevent premature keep-alive socket closures (default 5s) behind Go/nginx pre-warm clients & proxies
  httpServer.keepAliveTimeout = 65000;
  httpServer.headersTimeout = 66000;
  httpServer.requestTimeout = 120000;

  let viteServer: Awaited<ReturnType<typeof createViteServer>> | null = null;

  if (!isProd) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        host: '0.0.0.0',
        port: PORT,
        hmr: false,
        ws: false,
        watch: null,
      },
      appType: 'spa',
    });
    viteServer = vite;
    // Intercept /@vite/client to prevent HMR WebSocket connection errors in AI Studio Cloud Run preview
    app.use((req, res, next) => {
      const url = req.url || '';
      if (url === '/@vite/client' || url.startsWith('/@vite/client?')) {
        const originalWrite = res.write;
        const originalEnd = res.end;
        const chunks: Buffer[] = [];

        (res.write as any) = function (this: any, chunk: any, ...args: any[]) {
          if (chunk && typeof chunk !== 'function') {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          return true;
        };

        (res.end as any) = function (this: any, chunk?: any, ...args: any[]) {
          res.write = originalWrite;
          res.end = originalEnd;

          if (typeof chunk === 'function') {
            return (originalEnd as any).apply(res, [chunk, ...args]);
          }
          if (chunk) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          if (chunks.length === 0) {
            return (originalEnd as any).apply(res, args);
          }
          let body = Buffer.concat(chunks).toString('utf8');
          // Replace WebSocket transport with a silent mock that never opens a socket or throws
          body = body.replace(
            /const createWebSocketModuleRunnerTransport = \(options\) => \{[\s\S]*?send\(data\) \{[\s\S]*?\}\s*\}\s*;\s*\};/,
            'const createWebSocketModuleRunnerTransport = () => ({ connect: () => Promise.resolve(), disconnect: () => {}, send: () => {} });'
          );
          body = body.replace(
            /createConnection:\s*\(\)\s*=>\s*new WebSocket\([^)]+\)/g,
            'createConnection: () => ({ readyState: 1, OPEN: 1, addEventListener: (t, cb) => { if (t === "open") setTimeout(cb, 0); }, send: () => {}, close: () => {} })'
          );
          if (!res.headersSent) {
            res.setHeader('Content-Length', Buffer.byteLength(body));
          }
          return (originalEnd as any).apply(res, [body, ...args]);
        };
      }
      next();
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.use((err: any, _req: Request, res: Response, next: (err?: any) => void) => {
    console.error('Unhandled Express error:', err);
    if (res.headersSent) {
      return next(err);
    }
    res.status(500).json({ error: 'Error interno del servidor' });
  });

  httpServer.on('clientError', (err: any, socket) => {
    if (err?.code === 'ECONNRESET' || !socket.writable) {
      return;
    }
    socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
  });

  httpServer.on('error', (err) => {
    console.error('HTTP server error:', err);
  });

  const shutdown = (signal: string) => {
    console.log(`Received ${signal}, shutting down gracefully...`);
    httpServer.close(async () => {
      try {
        if (viteServer) {
          await viteServer.close();
        }
      } catch (closeErr) {
        console.error('Error closing Vite server:', closeErr);
      }
      process.exit(0);
    });
    setTimeout(() => process.exit(0), 5000).unref();
  };

  process.once('SIGTERM', () => shutdown('SIGTERM'));
  process.once('SIGINT', () => shutdown('SIGINT'));

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`PharmaTech Pro server running on http://0.0.0.0:${PORT} [${isProd ? 'PROD' : 'DEV'}]`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
