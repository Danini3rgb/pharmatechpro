import React from 'react';
import {
  Stethoscope,
  BookOpen,
  GraduationCap,
  Award,
  Calculator,
  UserCheck,
  ShieldCheck,
  Sparkles,
  Scale,
  ShieldAlert,
  ArrowRight,
  FileText,
  Activity,
  Layers,
  CheckCircle2,
  Lock,
  Eye,
  AlertTriangle,
} from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';

export type SectionType = 'casos' | 'lecciones' | 'estudiantes' | 'evaluaciones' | 'herramientas' | 'perfil';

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
  totalCount = 6,
}) => {
  const { isMasterAdmin } = useSubscription();

  const configs: Record<
    SectionType,
    {
      badge: string;
      badgeColor: string;
      title: string;
      subtitle: string;
      gradient: string;
      borderColor: string;
      icon: React.ReactNode;
      chips: { label: string; icon?: React.ReactNode }[];
      statsText?: string;
    }
  > = {
    casos: {
      badge: 'Simulación Clínica y Dispensación en Mostrador · D.S. 466 / ISP',
      badgeColor: 'bg-teal-500/20 text-teal-200 border-teal-400/40',
      title: 'Portada: Simulador de Dispensación y Criterio Farmacéutico TENS',
      subtitle:
        'Resuelve prescripciones médicas reales de farmacia comunitaria y hospitalaria: valida recetas (VD, R, RR, RCh), detecta contraindicaciones críticas, calcula dosis por peso y recibe retroalimentación inmediata con respaldo normativo chileno.',
      gradient: 'from-slate-900 via-teal-950 to-slate-900',
      borderColor: 'border-teal-800/60',
      icon: <Stethoscope className="w-6 h-6 text-teal-400" />,
      chips: [
        { label: 'Condiciones de Venta ISP (VD, R, RR, RCh)' },
        { label: 'Auditoría de RUT y Firma Médica' },
        { label: 'Control de Psicotrópicos y Estupefacientes' },
        { label: 'Evaluación con Inteligencia Artificial' },
      ],
      statsText: `Progreso: ${completedCount} de ${totalCount} casos clínicos completados`,
    },
    lecciones: {
      badge: 'Directrices OMS / FIP de BPD & Marco Sanitario Chileno · MINSAL & ISP',
      badgeColor: 'bg-blue-500/20 text-blue-200 border-blue-400/40',
      title: 'Portada: Academia de Buenas Prácticas de Dispensación (BPD)',
      subtitle:
        'Capacitación integral en Buenas Prácticas de Dispensación conforme a directrices vigentes de la OMS y normativa legal chilena: Código Sanitario DFL Nº 725, D.S. Nº 466/1982, D.S. Nº 404/1983 y D.S. Nº 405/1983, Ley de Fármacos I y II, Cadena de Frío NGT Nº 147 y Farmacovigilancia RED-RAM en el ISP.',
      gradient: 'from-slate-900 via-indigo-950 to-slate-900',
      borderColor: 'border-indigo-800/60',
      icon: <BookOpen className="w-6 h-6 text-indigo-400" />,
      chips: [
        { label: '5 Correctos OMS + 2 de Farmacia' },
        { label: 'D.S. Nº 466/1982 Art. 34 a 43' },
        { label: 'Cadena de Frío NGT Nº 147 (2°C - 8°C)' },
        { label: 'Bioequivalencia y DCI Obligatoria' },
      ],
      statsText: '6 Módulos interactivos con casos prácticos, estándares OMS y evaluación',
    },
    estudiantes: {
      badge: 'Portal Abierto de Práctica Formativa · 100% Libre y Gratuito',
      badgeColor: 'bg-purple-500/20 text-purple-200 border-purple-400/40',
      title: 'Portada: Zona Estudiantes de Farmacia (Práctica y Simulacros)',
      subtitle:
        'Espacio gratuito de estudio y práctica sobre farmacia: resúmenes farmacológicos, farmacotecnia de mostrador, glosario referencial y simulacro formativo con escala referencial (1.0 a 7.0). No reemplaza formación formal ni evaluación profesional.',
      gradient: 'from-slate-900 via-purple-950 to-slate-900',
      borderColor: 'border-purple-800/60',
      icon: <GraduationCap className="w-6 h-6 text-purple-400" />,
      chips: [
        { label: '100% Acceso Gratuito Estudiantil' },
        { label: 'Simulacro de Examen de Grado' },
        { label: 'Farmacología Básica y Formas Farmacéuticas' },
        { label: 'Fórmulas y Conversión de Medidas' },
      ],
      statsText: '8 Asignaturas clave para práctica y simulacros de grado',
    },
    evaluaciones: {
      badge: 'Simulacros Formativos · 80 Preguntas de Práctica',
      badgeColor: 'bg-amber-500/20 text-amber-200 border-amber-400/40',
      title: 'Portada: Evaluaciones Formativas y Simulacros',
      subtitle:
        'Pon a prueba tus conocimientos con 80 preguntas de práctica en 4 módulos: Check de Turno & BPD, Simulacro Integral, Fármacos Críticos y Legislación Farmacéutica (sin validez habilitante).',
      gradient: 'from-slate-900 via-amber-950 to-slate-900',
      borderColor: 'border-amber-800/60',
      icon: <Award className="w-6 h-6 text-amber-400" />,
      chips: [
        { label: '80 Preguntas en 4 Módulos de Práctica' },
        { label: 'Fármacos Críticos y Alto Riesgo' },
        { label: 'Legislación (D.S. 466, 404, 405)' },
        { label: 'Constancia educativa interna (sin validez habilitante)' },
      ],
      statsText: '80 Preguntas con justificación técnica y normativa',
    },
    herramientas: {
      badge: 'Centro Operativo de Mostrador · ISP, Pesos y Medidas & D.S. 466',
      badgeColor: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40',
      title: 'Portada: Herramientas Clínicas, Vademécum y Fichas Educativas',
      subtitle:
        'Visor de Fichas Educativas de Medicamentos en PDF (material independiente no oficial; generación automática pausada), Calculadora dosimétrica pediátrica (mg/kg/día a mL), velocímetro de goteo en macrogotero/microgotero, Glosario legal D.S. 466 y Auditor de Recetas Médicas.',
      gradient: 'from-slate-900 via-emerald-950 to-slate-900',
      borderColor: 'border-emerald-800/60',
      icon: <Calculator className="w-6 h-6 text-emerald-400" />,
      chips: [
        { label: 'Fichas Educativas PDF (No Oficiales)' },
        { label: 'Calculadora Pediátrica mg/kg/día a mL' },
        { label: 'Velocidad de Goteo (gtt/min y mL/h)' },
        { label: 'Compendio de Medidas Ley Chilena' },
      ],
      statsText: 'Herramientas operativas de dispensación sin conexión requerida',
    },
    perfil: {
      badge: 'Perfil de Estudio y Logros Internos',
      badgeColor: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40',
      title: 'Portada: Mi Perfil de Estudio y Logros Internos',
      subtitle:
        'Bitácora personal de estudio, historial de simulacros, logros internos de aprendizaje en PharmaTech Pro, enlace/QR para compartir perfil (no verifica identidad ni estudios) y estado de sesión Google vs perfil local.',
      gradient: 'from-slate-900 via-slate-950 to-teal-950',
      borderColor: 'border-slate-800',
      icon: <UserCheck className="w-6 h-6 text-cyan-400" />,
      chips: [
        { label: 'Enlace y QR compartible (no verifica identidad)' },
        { label: 'Bitácora de Horas de Estudio' },
        { label: 'Google (Firestore) vs Perfil Local' },
        ...(isMasterAdmin
          ? [{ label: 'Mostrador de Visitas (Fundador)' }]
          : [{ label: 'Acceso Educativo Gratuito' }]),
      ],
      statsText: 'Registro interno de aprendizaje (sin validez oficial)',
    },
  };

  const current = configs[section];

  return (
    <div className={`relative bg-gradient-to-r ${current.gradient} text-white border-b ${current.borderColor} overflow-hidden`}>
      {/* Background Subtle Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#2dd4bf_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 relative z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Main Info */}
          <div className="space-y-3 max-w-3xl">
            {/* Top Pill / Badge */}
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${current.badgeColor} flex items-center gap-1.5`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{current.badge}</span>
              </span>

              {current.statsText && (
                <span className="text-[11px] font-mono text-slate-300 bg-white/10 px-2 py-0.5 rounded-md border border-white/10">
                  {current.statsText}
                </span>
              )}
            </div>

            {/* Title */}
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-white/10 border border-white/10 shrink-0 hidden sm:flex">
                {current.icon}
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-white tracking-tight leading-snug">
                {current.title}
              </h1>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              {current.subtitle}
            </p>

            {/* Feature Chips */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {current.chips.map((chip, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-slate-200 border border-white/10 transition-colors"
                >
                  <CheckCircle2 className="w-3 h-3 text-teal-400" />
                  <span>{chip.label}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right Action Tools Column */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 w-full lg:w-auto pt-2 lg:pt-0 border-t lg:border-t-0 border-white/10">
            {/* Button: AI Precautions Notice */}
            <button
              onClick={onOpenAIPrecautions}
              className="inline-flex items-center justify-between sm:justify-start gap-2 px-3.5 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/40 text-xs font-bold transition-all cursor-pointer shadow-xs"
              title="Aviso de Responsabilidad Legal y Precaución Clínica en el Uso de IA"
            >
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Aviso Precaución IA</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-amber-300 opacity-80" />
            </button>

            {/* Button: Chilean Measurements & Posology Standards */}
            <button
              onClick={onOpenChileanStandards}
              className="inline-flex items-center justify-between sm:justify-start gap-2 px-3.5 py-2.5 rounded-xl bg-teal-500/20 hover:bg-teal-500/30 text-teal-200 border border-teal-400/40 text-xs font-bold transition-all cursor-pointer shadow-xs"
              title="Compendio de Unidades de Medida y Posología según Leyes Chilenas"
            >
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-teal-300 shrink-0" />
                <span>Medidas Ley Chilena (ISP)</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-teal-300 opacity-80" />
            </button>

            {/* If section is perfil and master admin, shortcut to visits */}
            {section === 'perfil' && isMasterAdmin && onOpenVisitsCounter && (
              <button
                onClick={onOpenVisitsCounter}
                className="inline-flex items-center justify-between sm:justify-start gap-2 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-extrabold text-xs transition-all cursor-pointer shadow-xs hover:brightness-110"
              >
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-slate-950 animate-pulse" />
                  <span>Mostrador Visitas Fundador</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-950" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
