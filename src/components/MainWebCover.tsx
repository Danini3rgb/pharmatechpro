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
  Smartphone,
  Globe,
  FileDown,
  Building2,
  ThermometerSnowflake,
  ExternalLink,
  MessageSquareHeart,
  Film,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSubscription } from '../context/SubscriptionContext';
import { GoogleIcon } from './GoogleLoginModal';
import { SocialCommunitySection } from './SocialCommunitySection';
import heroImage from '../assets/images/hero_pharmacy_technician_1791764802648.jpg';
import simImage from '../assets/images/sim_clinical_counter_1791764816692.jpg';
import studentImage from '../assets/images/student_tens_academy_1791776790167.jpg';
import coldChainImage from '../assets/images/cold_chain_pharmacy_1791764830974.jpg';

interface MainWebCoverProps {
  onNavigateTab: (tab: 'casos' | 'lecciones' | 'estudiantes' | 'evaluaciones' | 'herramientas' | 'encuesta' | 'perfil' | 'comunidad') => void;
  onOpenAIPrecautions: () => void;
  onOpenChileanStandards: () => void;
  onOpenPreceptor: () => void;
  onOpenPrescriptionAuditor: () => void;
  onOpenInteractions?: () => void;
  onOpenDataProtection?: () => void;
  onOpenInstallModal?: () => void;
  completedCasesCount: number;
}

export const MainWebCover: React.FC<MainWebCoverProps> = ({
  onNavigateTab,
  onOpenAIPrecautions,
  onOpenChileanStandards,
  onOpenPreceptor,
  onOpenPrescriptionAuditor,
  onOpenInteractions,
  onOpenDataProtection,
  onOpenInstallModal,
  completedCasesCount,
}) => {
  const { user, openLoginModal } = useAuth();
  const { isMasterAdmin } = useSubscription();

  const sectionCards = [
    {
      id: 'casos' as const,
      badge: '6 Casos + Simulador Continuo',
      badgeColor: 'bg-teal-50 text-teal-800 border-teal-200',
      title: 'Simulador Clínico TENS',
      description:
        'Resuelve casos de dispensación ambulatoria y hospitalaria: interacciones críticas (Triple Whammy), dosimetría pediátrica, cadena de frío, medicamentos LASA, fitoterapia y psicotrópicos D.S. 405.',
      icon: <Stethoscope className="w-5 h-5 text-teal-600" />,
      features: ['6 Casos clínicos ramificados', 'Simulador continuo progresivo', 'Condiciones de venta (VD, R, RR, RCh)'],
      cta: 'Abrir Simulador Clínico',
      borderHover: 'hover:border-teal-500 hover:shadow-teal-100/50',
      image: simImage,
    },
    {
      id: 'lecciones' as const,
      badge: '6 Módulos BPD & Leyes',
      badgeColor: 'bg-indigo-50 text-indigo-800 border-indigo-200',
      title: 'Academia BPD & Legislación',
      description:
        '6 módulos interactivos: Farmacología General, Buenas Prácticas de Dispensación, Cálculos de Mostrador, Cadena de Frío NGT 147, Farmacovigilancia CENAMED/RED-RAM y Legislación Sanitaria Chilena D.S. 466.',
      icon: <BookOpen className="w-5 h-5 text-indigo-600" />,
      features: ['Código Sanitario & D.S. 466', 'Cadena de frío 2°C a 8°C', 'Notificación RED-RAM CENAMED'],
      cta: 'Ver Lecciones BPD',
      borderHover: 'hover:border-indigo-500 hover:shadow-indigo-100/50',
      image: coldChainImage,
    },
    {
      id: 'estudiantes' as const,
      badge: '100% Libre y Gratuito',
      badgeColor: 'bg-purple-50 text-purple-800 border-purple-200',
      title: 'Zona Estudiantes de Farmacia',
      description:
        'Espacio abierto sin costo para estudiantes y público interesado: 8 asignaturas formativas clave, farmacología básica, fórmulas de conversión y simulacro formativo de práctica con escala referencial (1.0 a 7.0).',
      icon: <GraduationCap className="w-5 h-5 text-purple-600" />,
      features: ['Simulacro formativo (1.0-7.0)', '8 Asignaturas de estudio clave', 'Acceso 100% Gratuito y Libre'],
      cta: 'Entrar a Zona Estudiantes',
      borderHover: 'hover:border-purple-500 hover:shadow-purple-100/50',
      image: studentImage,
    },
    {
      id: 'evaluaciones' as const,
      badge: 'Banco de 80 Preguntas',
      badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
      title: 'Simulacros y Evaluación Formativa',
      description:
        'Banco formativo de 80 preguntas en 4 módulos: Check de Turno, Simulacro Integral, Fármacos Críticos y Legislación con registro educativo interno descargable (no habilitante).',
      icon: <Award className="w-5 h-5 text-amber-600" />,
      features: ['80 Preguntas en 4 Módulos', 'Registro interno de práctica (≥75%)', 'Justificación clínica y normativa'],
      cta: 'Rendir Simulacros',
      borderHover: 'hover:border-amber-500 hover:shadow-amber-100/50',
    },
    {
      id: 'herramientas' as const,
      badge: 'Vademécum & Dosimetría',
      badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      title: 'Herramientas Clínicas & Fichas',
      description:
        'Biblioteca de Fichas Educativas Referenciales (no oficiales) en PDF descargables, calculadora pediátrica mg/kg/día a mL, goteo en macrogotero/microgotero y glosario legal referencial D.S. 466.',
      icon: <Calculator className="w-5 h-5 text-emerald-600" />,
      features: ['Fichas educativas PDF (no oficiales)', 'Calculadora pediátrica a mL', 'Glosario sanitario D.S. 466'],
      cta: 'Abrir Herramientas',
      borderHover: 'hover:border-emerald-500 hover:shadow-emerald-100/50',
    },
    {
      id: 'encuesta' as const,
      badge: 'Voz de la Comunidad',
      badgeColor: 'bg-rose-50 text-rose-800 border-rose-200',
      title: 'Encuesta y Sugerencias',
      description:
        'Expresa tu opinión, propón nuevas funciones y evalúa la plataforma de forma 100% anónima para seguir construyendo la mejor academia técnica de farmacia en Chile.',
      icon: <MessageSquareHeart className="w-5 h-5 text-rose-600" />,
      features: ['100% Anónimo y Seguro', '7 Preguntas breves', 'Desbloquea medalla comunitaria'],
      cta: 'Dejar mi opinión',
      borderHover: 'hover:border-rose-500 hover:shadow-rose-100/50',
    },
    {
      id: 'perfil' as const,
      badge: 'Perfil de Estudio',
      badgeColor: 'bg-cyan-50 text-cyan-800 border-cyan-200',
      title: 'Mi Perfil & Logros',
      description:
        'Consulta tus horas de estudio, progreso en casos, logros internos de aprendizaje, enlace/QR para compartir perfil (no verifica identidad) y estado local vs Google.',
      icon: <UserCheck className="w-5 h-5 text-cyan-600" />,
      features: ['QR de enlace (no verifica identidad)', 'Bitácora local o nube con Google', 'Vitrina de logros internos'],
      cta: 'Ver Mi Perfil',
      borderHover: 'hover:border-cyan-500 hover:shadow-cyan-100/50',
    },
    {
      id: 'comunidad' as const,
      badge: 'Instagram Oficial & Reels',
      badgeColor: 'bg-rose-50 text-rose-800 border-rose-200',
      title: 'Comunidad Oficial & Reels',
      description:
        'Canal oficial verificado de Instagram, cápsulas formativas breves en video vertical y comunidad estudiantil TENS sobre Buenas Prácticas de Dispensación.',
      icon: <Film className="w-5 h-5 text-rose-600" />,
      features: ['Canal oficial de Instagram', '6 Cápsulas formativas breves', 'Compatible con PWA móvil'],
      cta: 'Abrir Comunidad & Reels',
      borderHover: 'hover:border-rose-500 hover:shadow-rose-100/50',
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* 1. TOP PORTADA PRINCIPAL HERO BANNER */}
      <section className="relative bg-gradient-to-b from-slate-900 via-teal-950 to-slate-900 text-white border-b border-teal-900 overflow-hidden">
        {/* Decorative Grid Texture */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#2dd4bf_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Col: Main Presentation */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/40 flex items-center gap-1.5 shadow-xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                  <span>Plataforma Educativa para Capacitación en Farmacia</span>
                </span>
                <span className="text-[11px] font-mono text-slate-300 bg-white/10 px-2.5 py-1 rounded-full border border-white/10 flex items-center gap-1">
                  <Globe className="w-3 h-3 text-teal-300" />
                  <span>ISP · CENABAST · D.S. 466</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-white tracking-tight leading-[1.12] text-balance">
                Portada Principal: Criterio Clínico y Normativo en Farmacia
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Bienvenido a <strong className="text-white font-semibold">PharmaTech Pro</strong>, herramienta educativa, de capacitación y práctica interactiva sobre farmacia. Entrena la resolución de casos de dispensación y normativa sanitaria chilena (<strong className="text-teal-300">Código Sanitario DFL 725</strong>, <strong className="text-teal-300">D.S. 466</strong>, <strong className="text-teal-300">Ley de Fármacos</strong> y directrices del <strong className="text-teal-300">ISP</strong>). Esta aplicación tiene fines educativos y de entretenimiento formativo: no reemplaza la formación académica formal, la evaluación profesional, las fuentes normativas vigentes ni el criterio del Químico Farmacéutico.
              </p>

              {/* Main CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onNavigateTab('casos')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-sm font-bold transition-all shadow-md cursor-pointer hover:shadow-teal-500/20"
                >
                  <Stethoscope className="w-4 h-4 text-slate-950" />
                  <span>Entrar al Simulador Clínico</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </button>

                <button
                  onClick={() => onNavigateTab('estudiantes')}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-purple-600/30 hover:bg-purple-600/40 text-purple-200 border border-purple-400/40 text-sm font-semibold transition-all cursor-pointer"
                >
                  <GraduationCap className="w-4 h-4 text-purple-300" />
                  <span>Zona Estudiantes (100% Gratis)</span>
                </button>

                <button
                  onClick={() => onNavigateTab('herramientas')}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-semibold transition-all cursor-pointer"
                >
                  <Calculator className="w-4 h-4 text-teal-300" />
                  <span>Fichas & Cálculos</span>
                </button>

                {isMasterAdmin && onOpenInstallModal && (
                  <button
                    onClick={onOpenInstallModal}
                    className="inline-flex items-center gap-2 px-3.5 py-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/40 text-xs font-bold transition-all cursor-pointer shadow-xs"
                    title="Opciones de instalación WebAPK/PWA y paquete base Android (.zip)"
                  >
                    <Smartphone className="w-4 h-4 text-amber-300" />
                    <span>App Móvil & Android (.zip)</span>
                  </button>
                )}
              </div>

              {/* Legal & Medical Verification Notice Shortcut Strip */}
              <div className="flex flex-wrap items-center gap-3 pt-3 text-xs border-t border-white/10 text-slate-300">
                <button
                  onClick={onOpenAIPrecautions}
                  className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 font-semibold cursor-pointer underline underline-offset-4"
                >
                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                  <span>Aviso de Precaución en el Uso de IA</span>
                </button>
                <span className="text-slate-600">•</span>
                <button
                  onClick={onOpenChileanStandards}
                  className="inline-flex items-center gap-1.5 text-teal-300 hover:text-teal-200 font-semibold cursor-pointer underline underline-offset-4"
                >
                  <Scale className="w-4 h-4 text-teal-400" />
                  <span>Fuentes Oficiales y Medidas según Leyes Chilenas</span>
                </button>
                {onOpenDataProtection && (
                  <>
                    <span className="text-slate-600">•</span>
                    <button
                      onClick={onOpenDataProtection}
                      className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-cyan-200 font-semibold cursor-pointer underline underline-offset-4"
                    >
                      <Lock className="w-4 h-4 text-cyan-400" />
                      <span>Privacidad y Manejo de Datos</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Right Col: Editorial Clinical Card / Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-teal-800/80 bg-slate-800">
                <img
                  src={heroImage}
                  alt="Técnico en Farmacia dispensando con criterio clínico en Chile"
                  className="w-full h-72 sm:h-80 object-cover object-top opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                <div className="absolute bottom-0 inset-x-0 p-5 space-y-2">
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-teal-500/30 text-teal-200 border border-teal-400/30">
                    Estándar Sanitario ISP
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white font-display">
                    Dispensación Informada y Trazabilidad TENS
                  </h3>
                  <p className="text-xs text-slate-300 leading-snug">
                    Capacitación permanente en condiciones de venta, bioequivalencia, farmacovigilancia RED-RAM y cadena de frío normada por el D.S. 466.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Metric KPI Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-8 border-t border-teal-900/60">
            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-800/80 border border-teal-800/40">
              <div className="flex items-center gap-2 text-teal-400 mb-1">
                <Stethoscope className="w-4 h-4 shrink-0" />
                <span className="text-[11px] font-semibold text-slate-300">Simulador Clínico</span>
              </div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-white tabular-nums">6 Casos + Infinito</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Dispensación ramificada y mostrador</div>
            </div>

            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-800/80 border border-teal-800/40">
              <div className="flex items-center gap-2 text-indigo-400 mb-1">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span className="text-[11px] font-semibold text-slate-300">Academia BPD</span>
              </div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-white tabular-nums">6 Módulos</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Cadena de frío, BPD y RED-RAM</div>
            </div>

            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-800/80 border border-teal-800/40">
              <div className="flex items-center gap-2 text-amber-400 mb-1">
                <Award className="w-4 h-4 shrink-0" />
                <span className="text-[11px] font-semibold text-slate-300">Evaluación Formativa</span>
              </div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-white tabular-nums">80 Preguntas</div>
              <div className="text-[11px] text-slate-400 mt-0.5">4 modalidades con constancia</div>
            </div>

            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-800/80 border border-teal-800/40">
              <div className="flex items-center gap-2 text-cyan-400 mb-1">
                <Lock className="w-4 h-4 shrink-0" />
                <span className="text-[11px] font-semibold text-slate-300">Almacenamiento</span>
              </div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-white tabular-nums">Local o Nube</div>
              <div className="text-[11px] text-slate-400 mt-0.5">localStorage o Firestore con Google</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NOTICE BANNERS (AI PRECAUTION & CHILEAN STANDARDS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20 space-y-3">
        {/* Requirement 2: Aviso de Precaución Sanitaria e IA */}
        <div className="bg-gradient-to-r from-amber-500/15 via-amber-50 to-orange-50 border border-amber-300/90 rounded-2xl p-4 sm:p-5 text-amber-950 shadow-md">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-800 border border-amber-400/40 shrink-0 mt-0.5">
                <ShieldAlert className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-200 text-amber-900 border border-amber-300">
                    Aviso Obligatorio de Precaución Sanitaria
                  </span>
                  <span className="text-[10px] font-mono text-amber-800">
                    Código Sanitario DFL 725 · D.S. Nº 466 Art. 23
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-amber-950 font-display">
                  Uso Responsable de Modelos de Inteligencia Artificial en Farmacia
                </h3>
                <p className="text-xs text-amber-900/90 leading-relaxed max-w-4xl">
                  Las herramientas con IA de PharmaTech Pro (Preceptor Farmacéutico, Auditor de Recetas D.S. 466, Verificador de Interacciones y Biblioteca de Fichas Educativas con generación automática pausada) son exclusivamente <strong className="font-bold text-amber-950">instrumentos de apoyo educativo y de simulación</strong>. La dispensación física de medicamentos y la validación técnica final son responsabilidad legal indelegable del <strong className="font-bold text-amber-950">Químico Farmacéutico</strong> y del médico tratante. Toda dosis o interacción debe contrastarse obligatoriamente con el <strong className="font-bold text-amber-950">registro sanitario oficial del ISP Chile</strong>.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-amber-200">
              <button
                onClick={onOpenAIPrecautions}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer hover:shadow-sm"
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Ver Marco Legal Completo de IA</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Requirement 3: Fuentes de Información en las Medidas de Uso Conforme a las Leyes Chilenas */}
        <div className="bg-gradient-to-r from-teal-500/15 via-teal-50 to-cyan-50 border border-teal-300/90 rounded-2xl p-4 sm:p-5 text-teal-950 shadow-md">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-teal-500/20 text-teal-800 border border-teal-400/40 shrink-0 mt-0.5">
                <Scale className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-teal-200 text-teal-900 border border-teal-300">
                    Fuentes de Información y Medidas de Uso
                  </span>
                  <span className="text-[10px] font-mono text-teal-800">
                    Ley de Pesos y Medidas · D.S. 466 Art. 34-41 · D.S. 3/2010 Art. 6
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-teal-950 font-display">
                  Conformidad Legal de Unidades de Medida y Dosimetría en Chile
                </h3>
                <p className="text-xs text-teal-900/90 leading-relaxed max-w-4xl">
                  En conformidad con la ley chilena, toda prescripción y dispensación exige el <strong className="font-bold text-teal-950">Sistema Métrico Decimal</strong> (g, mg, mcg/µg, mL, UI). Se prohíbe el uso de medidas caseras ambiguas en recetas. Las calculadoras de PharmaTech Pro (dosimetría pediátrica, velocidad de goteo y reconstitución con aforo) son herramientas de apoyo educativo y deben validarse siempre frente al folleto vigente aprobado por el <strong className="font-bold text-teal-950">Instituto de Salud Pública (ISP)</strong> y las Farmacopeas reconocidas en Chile.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-teal-200">
              <button
                onClick={onOpenChileanStandards}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition-all shadow-xs cursor-pointer hover:shadow-sm"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Consultar Compendio de Medidas Chile</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Requirement 4: Almacenamiento Local vs Cloud Firestore & Regla de No Datos de Pacientes */}
        <div className="bg-gradient-to-r from-cyan-500/15 via-cyan-50 to-blue-50 border border-cyan-300/90 rounded-2xl p-4 sm:p-5 text-cyan-950 shadow-md">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-800 border border-cyan-400/40 shrink-0 mt-0.5">
                <Lock className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-200 text-cyan-950 border border-cyan-300">
                    Almacenamiento de Datos y Uso Seguro
                  </span>
                  <span className="text-[10px] font-mono text-cyan-800">
                    localStorage · Cloud Firestore (solo Google Auth)
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-cyan-950 font-display">
                  Qué se guarda en tu dispositivo vs Firestore y prohibición de datos de pacientes
                </h3>
                <p className="text-xs text-cyan-900/90 leading-relaxed max-w-4xl">
                  En modo invitado o con un perfil de demostración local, tu avance se guarda únicamente en este navegador (<code>localStorage</code>). Solo al iniciar sesión real con Google se sincronizan tus registros en Cloud Firestore bajo tu UID. <strong>Nunca ingreses nombres reales, RUT ni antecedentes que identifiquen a pacientes reales</strong> en simulaciones o consultas de IA.
                </p>
              </div>
            </div>

            {onOpenDataProtection && (
              <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-cyan-200">
                <button
                  onClick={onOpenDataProtection}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white text-xs font-bold transition-all shadow-xs cursor-pointer hover:shadow-sm"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Ver Política de Datos</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. PORTADAS DE CADA SECCIÓN: SHOWCASE DE LOS 6 MÓDULOS PRINCIPALES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
            Portadas y Accesos Temáticos de la Plataforma
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
            Explora Cada Sección con su Portada y Módulo Especializado
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Cada sección cuenta con su propia portada temática, herramientas específicas, marco normativo asociado y recursos descargables para el ejercicio profesional del TENS en Chile.
          </p>
        </div>

        {/* 6 Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectionCards.map((card) => (
            <div
              key={card.id}
              onClick={() => onNavigateTab(card.id)}
              className={`bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 shadow-xs hover:shadow-lg cursor-pointer ${card.borderHover} group`}
            >
              <div className="space-y-4">
                {/* Optional Image Preview */}
                {card.image && (
                  <div className="h-32 -mx-6 -mt-6 mb-4 rounded-t-2xl overflow-hidden relative">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                  </div>
                )}

                {/* Header Strip */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${card.badgeColor}`}
                  >
                    {card.badge}
                  </span>
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-100 group-hover:bg-slate-100 transition-colors">
                    {card.icon}
                  </div>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 font-display group-hover:text-teal-700 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                    {card.description}
                  </p>
                </div>

                {/* Feature Pills */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  {card.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px] text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom CTA Button */}
              <div className="pt-5 mt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-teal-700 group-hover:text-teal-800 flex items-center gap-1">
                  <span>{card.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
                <span className="text-[10px] font-mono text-slate-400 uppercase">
                  #{card.id}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. REDES SOCIALES OFICIALES & REELS EDUCATIVOS */}
      <section id="comunidad" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <SocialCommunitySection onOpenInstallModal={onOpenInstallModal} />
      </section>

      {/* 5. CLINICAL AI TOOLS DIRECT LAUNCHER STRIP */}
      <section className="bg-slate-900 text-white py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-400 block mb-1">
                Herramientas Asistidas por Inteligencia Artificial
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                Preceptor Clínico y Auditor de Recetas D.S. 466
              </h3>
              <p className="text-xs text-slate-400 max-w-2xl mt-0.5">
                Modelos de lenguaje farmacológico ajustados a la farmacopea chilena y directrices del ISP. Siempre con supervisión del profesional Químico Farmacéutico.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={onOpenPreceptor}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
              >
                <Sparkles className="w-4 h-4 text-teal-200" />
                <span>Preceptor IA</span>
              </button>

              <button
                onClick={onOpenPrescriptionAuditor}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 text-xs font-bold transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-blue-400" />
                <span>Auditor D.S. 466</span>
              </button>

              {onOpenInteractions && (
                <button
                  onClick={onOpenInteractions}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 text-xs font-bold transition-colors cursor-pointer"
                >
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span>Interacciones</span>
                </button>
              )}

              {onOpenDataProtection && (
                <button
                  onClick={onOpenDataProtection}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-cyan-950/70 hover:bg-cyan-900/90 text-cyan-200 border border-cyan-800/80 text-xs font-bold transition-colors cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Privacidad y Datos</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
