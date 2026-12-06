import {
  ProgressiveCaseQuestion,
  SimulatorLevelNumber,
  BlockEvaluationReport,
} from '../../types/pharmacy';
import { LEVEL_1_QUESTIONS } from './level1Basic';
import { LEVEL_2_QUESTIONS } from './level2Intermediate';
import { LEVEL_3_QUESTIONS } from './level3Advanced';
import { LEVEL_4_QUESTIONS } from './level4Expert';
import { LEVEL_5_QUESTIONS } from './level5Mastery';

export const PROGRESSIVE_SIMULATOR_QUESTIONS: ProgressiveCaseQuestion[] = [
  ...LEVEL_1_QUESTIONS,
  ...LEVEL_2_QUESTIONS,
  ...LEVEL_3_QUESTIONS,
  ...LEVEL_4_QUESTIONS,
  ...LEVEL_5_QUESTIONS,
];

export interface LevelInfo {
  levelNumber: SimulatorLevelNumber;
  name: string;
  questionRange: string;
  unlockedTitle: string;
  skillsEvaluated: string;
  motivationalMessage: string;
  badgeName: string;
  accentColor: string;
}

export const SIMULATOR_LEVELS_INFO: Record<SimulatorLevelNumber, LevelInfo> = {
  1: {
    levelNumber: 1,
    name: 'Nivel 1: Básico',
    questionRange: 'Preguntas 1 a 10',
    unlockedTitle: '¡Bienvenido al Simulador Crítico 2.0!',
    skillsEvaluated: 'Funciones del Técnico en Farmacia, principios básicos de dispensación (los 5 correctos), identificación de alergias, lectura de recetas y conservación de medicamentos.',
    motivationalMessage: 'Construye cimientos sólidos de seguridad. Cada decisión técnica protege la salud de quien confía en el mostrador.',
    badgeName: 'Centinela Básico de Farmacia',
    accentColor: 'teal',
  },
  2: {
    levelNumber: 2,
    name: 'Nivel 2: Intermedio',
    questionRange: 'Preguntas 11 a 20',
    unlockedTitle: '¡Nivel Intermedio Desbloqueado!',
    skillsEvaluated: 'Interacciones farmacológicas frecuentes, contraindicaciones relevantes, detección de PRMs, interpretación de recetas retenidas, señales de alarma y derivación oportuna al Químico Farmacéutico.',
    motivationalMessage: '¡Excelente avance! Ahora tendrás que aplicar tus conocimientos a situaciones habituales y reales de la farmacia comunitaria y asistencial.',
    badgeName: 'Técnico Aplicado en Farmacia',
    accentColor: 'blue',
  },
  3: {
    levelNumber: 3,
    name: 'Nivel 3: Avanzado',
    questionRange: 'Preguntas 21 a 30',
    unlockedTitle: '¡Nivel Avanzado Desbloqueado!',
    skillsEvaluated: 'Polifarmacia, adultos mayores, alergias cruzadas, interacciones críticas de margen estrecho (cumarínicos, litio), suspensión de dispensación y justificación técnica fundada.',
    motivationalMessage: '¡Nivel avanzado desbloqueado! Analiza los antecedentes, identifica los riesgos y justifica tus decisiones clínicas con rigor.',
    badgeName: 'Especialista en Razonamiento Clínico',
    accentColor: 'indigo',
  },
  4: {
    levelNumber: 4,
    name: 'Nivel 4: Experto',
    questionRange: 'Preguntas 31 a 40',
    unlockedTitle: '¡Nivel Experto Desbloqueado!',
    skillsEvaluated: 'Integración del juicio clínico con el marco normativo chileno (D.S. 404, D.S. 405, Ley 19.799), casos con información incompleta, delimitación de funciones técnicas vs farmacéuticas y farmacovigilancia.',
    motivationalMessage: '¡Nivel experto desbloqueado! Los casos exigirán integrar el criterio clínico con la normativa sanitaria vigente en Chile.',
    badgeName: 'Guardián de la Normativa Farmacéutica',
    accentColor: 'purple',
  },
  5: {
    levelNumber: 5,
    name: 'Nivel 5: Maestría Profesional',
    questionRange: 'Preguntas 41 a 50',
    unlockedTitle: '¡Maestría Profesional Desbloqueada!',
    skillsEvaluated: 'Toma de decisiones en situaciones críticas complejas, comorbilidades múltiples, emergencias toxicológicas, incompatibilidades parenterales hospitalarias, recalls sanitarios y doble chequeo oncológico.',
    motivationalMessage: '¡Maestría profesional desbloqueada! Demuestra que puedes priorizar la seguridad del paciente y fundamentar tus decisiones al más alto nivel.',
    badgeName: 'Maestro de la Práctica Farmacéutica',
    accentColor: 'amber',
  },
};

export function getLevelForQuestionNumber(qNum: number): SimulatorLevelNumber {
  if (qNum <= 10) return 1;
  if (qNum <= 20) return 2;
  if (qNum <= 30) return 3;
  if (qNum <= 40) return 4;
  return 5;
}

/**
 * Generates an extended block of 10 questions for blocks post question 50.
 */
export function generateExtendedBlockQuestions(blockNumber: number): ProgressiveCaseQuestion[] {
  const startNum = (blockNumber - 1) * 10 + 1;
  const basePool = PROGRESSIVE_SIMULATOR_QUESTIONS.slice(20); // sample from advanced, expert & mastery
  const extended: ProgressiveCaseQuestion[] = [];

  for (let i = 0; i < 10; i++) {
    const qIndex = (i + blockNumber * 3) % basePool.length;
    const template = basePool[qIndex];
    extended.push({
      ...template,
      questionNumber: startNum + i,
      level: 5,
      levelName: `Nivel 5: Maestría Extendida (Bloque ${blockNumber})`,
      patient: {
        ...template.patient,
        idCode: `PT-EXT-${startNum + i}`,
      },
    });
  }

  return extended;
}

/**
 * Evaluates free text justification for critical reasoning mode
 */
export function evaluateUserJustification(
  userText: string,
  expectedKeywords: string[]
): {
  score: number;
  maxScore: number;
  matchedKeywords: string[];
  verdict: string;
  feedbackDetails: {
    riskIdentified: boolean;
    conductSafe: boolean;
    normativeBasis: boolean;
  };
} {
  const cleanText = userText.toLowerCase().trim();
  if (!cleanText || cleanText.length < 10) {
    return {
      score: 0,
      maxScore: 50,
      matchedKeywords: [],
      verdict: 'Justificación muy breve o incompleta. Fundamenta tu razonamiento con términos técnicos.',
      feedbackDetails: {
        riskIdentified: false,
        conductSafe: false,
        normativeBasis: false,
      },
    };
  }

  const matched = expectedKeywords.filter((kw) => cleanText.includes(kw.toLowerCase()));
  const matchRatio = matched.length / Math.max(1, expectedKeywords.length);

  // Criteria scoring:
  // 1. Risk identification: up to 15 pts
  // 2. Safe conduct & limits: up to 20 pts
  // 3. Technical/normative basis: up to 15 pts
  let score = 0;
  const riskKeywords = ['riesgo', 'daño', 'hemorragia', 'toxicidad', 'muerte', 'acidosis', 'anafilaxia', 'fallo', 'peligro', 'shock', 'interacción', 'arritmia', 'reacción'];
  const conductKeywords = ['suspender', 'detener', 'consultar', 'químico', 'farmacéutico', 'derivar', 'educar', 'rotular', 'urgencia', 'rectificar', 'retener'];
  const normativeKeywords = ['d.s.', '466', '405', '404', '79', '140', 'ley', 'minsal', 'isp', 'código', 'norma', 'receta', 'reglamento'];

  const hasRisk = riskKeywords.some((rk) => cleanText.includes(rk));
  const hasConduct = conductKeywords.some((ck) => cleanText.includes(ck));
  const hasNorm = normativeKeywords.some((nk) => cleanText.includes(nk));

  if (hasRisk) score += 15;
  if (hasConduct) score += 20;
  if (hasNorm) score += 15;

  // Bonus for specific case keywords
  const keywordBonus = Math.round(matchRatio * 15);
  score = Math.min(50, Math.max(15, score + keywordBonus));

  let verdict = 'Criterio técnico sólido y bien estructurado.';
  if (score < 25) {
    verdict = 'Razonamiento inicial que requiere mayor precisión en la delimitación de riesgos y normas.';
  } else if (score < 40) {
    verdict = 'Buen criterio clínico y técnico. Considera citar expresamente los límites y normativas sanitarias.';
  }

  return {
    score,
    maxScore: 50,
    matchedKeywords: matched,
    verdict,
    feedbackDetails: {
      riskIdentified: hasRisk,
      conductSafe: hasConduct,
      normativeBasis: hasNorm,
    },
  };
}

export function generateBlockReport(
  blockNumber: number,
  answersHistory: Record<number, { isCorrect: boolean; attempt: 1 | 2; pointsEarned: number; question: ProgressiveCaseQuestion }>
): BlockEvaluationReport {
  const startQ = (blockNumber - 1) * 10 + 1;
  const endQ = blockNumber * 10;
  const levelNum = getLevelForQuestionNumber(startQ);
  const levelInfo = SIMULATOR_LEVELS_INFO[levelNum];

  let firstAttemptCount = 0;
  let secondAttemptCount = 0;
  let totalScore = 0;
  let totalAnswered = 0;

  for (let q = startQ; q <= endQ; q++) {
    const record = answersHistory[q];
    if (record) {
      totalAnswered++;
      totalScore += record.pointsEarned;
      if (record.isCorrect) {
        if (record.attempt === 1) firstAttemptCount++;
        else secondAttemptCount++;
      }
    }
  }

  const answeredSafe = Math.max(1, totalAnswered);
  const firstAttemptPct = Math.round((firstAttemptCount / answeredSafe) * 100);
  const secondAttemptPct = Math.round((secondAttemptCount / answeredSafe) * 100);

  const competencyBreakdown = {
    seguridad: Math.min(100, Math.round(firstAttemptPct * 1.05)),
    farmacologia: Math.min(100, Math.round((firstAttemptCount * 100 + secondAttemptCount * 60) / (answeredSafe * 100) * 100)),
    normativa: Math.min(100, Math.round(firstAttemptPct * 0.95 + 10)),
    dispensacion: Math.min(100, Math.round((firstAttemptCount + secondAttemptCount) / answeredSafe * 95)),
  };

  const recommendations: string[] = [];
  if (firstAttemptPct >= 80) {
    recommendations.push('Excelente criterio técnico de primera línea. Mantén la agudeza en la detección de contraindicaciones.');
    recommendations.push('Estás listo para afrontar escenarios de mayor complejidad y polifarmacia en el siguiente bloque.');
  } else if (firstAttemptPct >= 50) {
    recommendations.push('Buen desempeño con apoyo pedagógico en el segundo intento. Revisa con atención las alertas de interacciones.');
    recommendations.push('Refuerza los plazos legales de vigencia de recetas y la diferencia entre formas farmacéuticas.');
  } else {
    recommendations.push('Se recomienda repasar los 5 correctos de dispensación y las pautas de cadena de frío del D.S. 466.');
    recommendations.push('Asegúrate de leer detenidamente todos los antecedentes del paciente antes de seleccionar una alternativa.');
  }

  return {
    blockNumber,
    level: levelNum,
    levelName: levelInfo.name,
    questionsRange: `${startQ} a ${endQ}`,
    totalAnswered,
    firstAttemptAccuracy: firstAttemptPct,
    secondAttemptAccuracy: secondAttemptPct,
    totalScoreEarned: totalScore,
    maxScorePossible: totalAnswered * 150, // 100 base + 50 critical reasoning
    competencyBreakdown,
    recommendations,
  };
}
