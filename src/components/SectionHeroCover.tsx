import React from 'react';
import {
  Stethoscope,
  BookOpen,
  GraduationCap,
  Award,
  Calculator,
  UserCheck,
  ShieldCheck,
  Scale,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  Eye,
  FileText,
} from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';
import { STUDENT_LESSONS } from '../data/studentAcademyData';
import { LESSON_MODULES } from '../data/lessonsData';
import { ALL_ASSESSMENTS_METRICS } from '../data/assessmentsData';
import { ISP_ESSENTIAL_DRUGS } from '../data/ispEssentialDrugs';
import { CLINICAL_CASES } from '../data/clinicalCasesData';

export type SectionType =
  | 'casos'
  | 'lecciones'
  | 'estudiantes'
  | 'evaluaciones'
  | 'biblioteca'
  | 'herramientas'
  | 'perfil';

interface SectionHeroCoverProps {
  section: SectionType;
  onOpenAIPrecautions: () => void;
  onOpenChileanStandards: () => void;
  onOpenVisitsCounter?: () => void;
  completedCount?: number;
  totalCount?: number;
}

export const SectionHeroCover: React.FC<SectionHeroCoverProps> = ({
  section,
  onOpenAIPrecautions,
  onOpenChileanStandards,
  onOpenVisitsCounter,
  completedCount = 0,
  totalCount = CLINICAL_CASES.length,
}) => {
  const { isMasterAdmin } = useSubscription();

  const configs: Record<
    SectionType,
    {
      eyebrow: string;
      title: string;
      subtitle: string;
      icon: React.ReactNode;
      highlights: string[];
      statsText?: string;
    }
  > = {
    casos: {
      eyebrow: 'Simuladores · Práctica educativa con datos ficticios',
      title: 'Simulador de Dispensación y Criterio Farmacéutico',
      subtitle:
        'Resuelve casos ficticios de farmacia comunitaria y hospitalaria: valida recetas (VD, R, RR, RCh), detecta interacciones críticas, calcula dosis por peso y revisa tu fundamento con respaldo normativo chileno.',
      icon: <Stethoscope className="w-6 h-6 text-teal-400" />,
      highlights: [
        'Práctica educativa con datos ficticios',
        'Condiciones de venta ISP (VD, R, RR, RCh)',
        'Modo Carrera (50 preguntas) y Casos Libres',
      ],
      statsText: `Progreso: ${completedCount} de ${totalCount} casos libres`,
    },
    lecciones: {
      eyebrow: 'Academia · Directrices OMS / FIP & D.S. 466',
      title: 'Lecciones de Buenas Prácticas de Dispensación (BPD)',
      subtitle:
        'Capacitación en Buenas Prácticas de Dispensación conforme a directrices vigentes de la OMS y normativa sanitaria chilena: Código Sanitario, D.S. 466, D.S. 404/405, Cadena de Frío NT 147 y Farmacovigilancia RED-RAM.',
      icon: <BookOpen className="w-6 h-6 text-teal-400" />,
      highlights: [
        '5 Correctos OMS + 2 de Farmacia',
        'D.S. 466 y Ley de Fármacos',
        'Cadena de Frío NT 147 (2°C a 8°C)',
      ],
      statsText: `${LESSON_MODULES.length} módulos interactivos`,
    },
    estudiantes: {
      eyebrow: 'Academia · Formación complementaria abierta',
      title: 'Zona Estudiantes TENS en Farmacia',
      subtitle:
        'Espacio gratuito de estudio y práctica sobre farmacia: resúmenes farmacológicos, farmacotecnia de mostrador, glosario técnico y simulacro formativo con escala referencial (1.0 a 7.0). No otorga títulos ni certificados.',
      icon: <GraduationCap className="w-6 h-6 text-teal-400" />,
      highlights: [
        `${STUDENT_LESSONS.length} asignaturas formativas actuales`,
        'Simulacro referencial (1.0 a 7.0)',
        'Glosario técnico y tarjetas de repaso',
      ],
      statsText: `${STUDENT_LESSONS.length} asignaturas del catálogo vigente`,
    },
    evaluaciones: {
      eyebrow: 'Academia · Simulacros Formativos',
      title: 'Evaluaciones Formativas y Simulacros',
      subtitle:
        `Banco de ${ALL_ASSESSMENTS_METRICS.totalQuestions} preguntas de práctica en 4 modalidades: Check de Turno & BPD, Simulacro Integral, Fármacos Críticos y Legislación Farmacéutica (sin validez habilitante).`,
      icon: <Award className="w-6 h-6 text-teal-400" />,
      highlights: [
        `${ALL_ASSESSMENTS_METRICS.totalQuestions} preguntas en 4 modalidades`,
        'Justificación clínica y normativa',
        'Constancia interna de práctica (no oficial)',
      ],
      statsText: `${ALL_ASSESSMENTS_METRICS.totalQuestions} preguntas disponibles`,
    },
    biblioteca: {
      eyebrow: 'Biblioteca · Catálogo educativo independiente',
      title: 'Fichas educativas de medicamentos',
      subtitle:
        'Consulta fichas educativas referenciales para estudio en farmacia. Incluye enlace directo al Instituto de Salud Pública de Chile (ispch.cl) para contrastar registros sanitarios vigentes, bioequivalencia y condiciones de venta por producto.',
      icon: <FileText className="w-6 h-6 text-teal-400" />,
      highlights: [
        `${ISP_ESSENTIAL_DRUGS.length} fichas educativas en catálogo`,
        'Contraste oficial sugerido en ISP (ispch.cl)',
        'Descarga en PDF e impresión A4 educativa',
      ],
      statsText: `${ISP_ESSENTIAL_DRUGS.length} fichas educativas disponibles`,
    },
    herramientas: {
      eyebrow: 'Herramientas · Dosimetría, Vademécum & Normativa',
      title: 'Herramientas Clínicas y Cálculos Farmacéuticos',
      subtitle:
        'Calculadora farmacéutica educativa (pediatría mg/kg/día y mg/kg/toma, velocidad de infusión y Cockcroft-Gault), vademécum rápido, entrenador LASA, glosario D.S. 466, validador de recetas y herramientas asistidas por IA.',
      icon: <Calculator className="w-6 h-6 text-teal-400" />,
      highlights: [
        'Calculadoras educativas explícitas',
        'Glosario, LASA y Validador D.S. 466',
        'Herramientas IA con advertencias sanitarias',
      ],
      statsText: 'Validación clínica independiente requerida',
    },
    perfil: {
      eyebrow: 'Perfil · Registro de Estudio y Reconocimientos Internos',
      title: 'Mi Perfil de Estudio y Progreso',
      subtitle:
        'Consulta tu avance real, historial de simulacros, vitrina de trofeos, medallas e insignias internas de práctica y tu código QR para compartir el enlace de estudio (no verifica identidad ni estudios).',
      icon: <UserCheck className="w-6 h-6 text-teal-400" />,
      highlights: [
        'QR compartible (sin validación de identidad)',
        'Sincronización local o Google Firestore',
        'Reconocimientos internos formativos',
      ],
      statsText: 'Registro formativo sin validez oficial',
    },
  };

  const current = configs[section];

  return (
    <section className="relative bg-navy-hero text-white border-b border-teal-900/60 overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#2dd4bf_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 relative z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2.5 flex-wrap text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-teal-300 tracking-wide">
                <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
                <span>{current.eyebrow}</span>
              </span>
              {current.statsText && (
                <span className="font-mono text-[11px] text-slate-300 border-l border-slate-700 pl-2.5">
                  {current.statsText}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-teal-500/15 border border-teal-400/30 shrink-0 hidden sm:flex">
                {current.icon}
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-white tracking-tight leading-snug">
                {current.title}
              </h1>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              {current.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-slate-300">
              {current.highlights.map((item, idx) => (
                <span key={idx} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 w-full lg:w-auto pt-2 lg:pt-0 border-t lg:border-t-0 border-white/10">
            <button
              type="button"
              onClick={onOpenAIPrecautions}
              className="inline-flex items-center justify-between sm:justify-start gap-2 px-3.5 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-400/40 text-xs font-semibold transition-all cursor-pointer"
              title="Precauciones de Uso de Inteligencia Artificial"
            >
              <span className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Precauciones de IA</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-300 opacity-80" />
            </button>

            <button
              type="button"
              onClick={onOpenChileanStandards}
              className="inline-flex items-center justify-between sm:justify-start gap-2 px-3.5 py-2.5 rounded-xl bg-teal-500/15 hover:bg-teal-500/25 text-teal-200 border border-teal-400/40 text-xs font-semibold transition-all cursor-pointer"
              title="Fuentes Oficiales y Medidas según Leyes Chilenas"
            >
              <span className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-teal-300 shrink-0" />
                <span>Fuentes Oficiales (ISP)</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-teal-300 opacity-80" />
            </button>

            {section === 'perfil' && isMasterAdmin && onOpenVisitsCounter && (
              <button
                type="button"
                onClick={onOpenVisitsCounter}
                className="inline-flex items-center justify-between sm:justify-start gap-2 px-3.5 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs transition-all cursor-pointer hover:bg-amber-300"
              >
                <span className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-slate-950 shrink-0" />
                  <span>Mostrador Visitas Fundador</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-950" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
