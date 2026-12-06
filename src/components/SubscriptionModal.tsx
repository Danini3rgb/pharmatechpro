import React from 'react';
import {
  X,
  ShieldCheck,
  GraduationCap,
  CheckCircle2,
  Sparkles,
  BookOpen,
  Stethoscope,
  Award,
  ArrowRight,
  Calculator,
  FileCheck,
} from 'lucide-react';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  reason?: string | null;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  reason,
}) => {
  if (!isOpen) return null;

  const freeBenefits = [
    {
      title: 'Simulador Clínico TENS Completo',
      desc: '6 casos ramificados, condiciones de venta (VD, R, RR, RCh) y casos progresivos.',
      icon: <Stethoscope className="w-4 h-4 text-teal-600" />,
    },
    {
      title: 'Academia BPD & Legislación Sanitaria',
      desc: '6 módulos teóricos: D.S. 466, cadena de frío NGT 147, farmacovigilancia RED-RAM y BPD.',
      icon: <BookOpen className="w-4 h-4 text-indigo-600" />,
    },
    {
      title: 'Preceptor Clínico & Asistencia IA',
      desc: 'Consultas farmacológicas educativas y análisis de interacciones para práctica de estudio (no reemplaza fuentes oficiales ni al QF).',
      icon: <Sparkles className="w-4 h-4 text-amber-500" />,
    },
    {
      title: 'Auditor Sanitario de Recetas D.S. 466',
      desc: 'Verificación de requisitos legales de prescripciones médicas y firma electrónica avanzada.',
      icon: <FileCheck className="w-4 h-4 text-blue-600" />,
    },
    {
      title: 'Centro Evaluativo de 80 Preguntas',
      desc: 'Banco de preguntas técnicas en 4 modalidades con constancia académica formativa.',
      icon: <Award className="w-4 h-4 text-emerald-600" />,
    },
    {
      title: 'Herramientas Clínicas & Dosimetría',
      desc: 'Fichas educativas en PDF (no oficiales), calculadora pediátrica mg/kg/día a mL y goteo.',
      icon: <Calculator className="w-4 h-4 text-purple-600" />,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden relative my-4 max-h-[92vh] flex flex-col">
        {/* Modal Header Banner */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-teal-950 text-white p-5 sm:p-6 relative shrink-0">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
            aria-label="Cerrar ventana"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="space-y-2 max-w-lg">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-semibold uppercase tracking-wider">
              <GraduationCap className="w-3.5 h-3.5 text-teal-300" />
              <span>Acceso Educativo Abierto · 100% Gratuito</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold font-display text-white tracking-tight">
              PharmaTech Pro es 100% Libre y Gratuito
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Diseñada para estudiantes, personal en formación de farmacia y público interesado en la práctica farmacéutica. Todas las herramientas educativas están habilitadas sin costo y no sustituyen la educación formal, fuentes regulatorias vigentes ni la evaluación del Químico Farmacéutico.
            </p>

            {reason && (
              <div className="text-xs text-teal-200 bg-teal-500/20 border border-teal-400/30 px-3 py-1.5 rounded-lg flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-300 shrink-0" />
                <span>
                  <strong>Módulo disponible:</strong> {reason}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* Institutional Reassurance Box */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-teal-50 via-emerald-50/40 to-white border border-teal-200 space-y-2">
            <div className="flex items-center gap-2 text-teal-900 font-bold text-sm">
              <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0" />
              <span>Sin cobros, sin suscripciones ni datos bancarios</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              No se solicitan pagos, transferencias ni tarjetas de crédito. Tu avance formativo y puntajes de simulacros se guardan localmente en tu navegador o, si inicias sesión real con Google, se sincronizan en Cloud Firestore.
            </p>
          </div>

          {/* Features Grid */}
          <div className="space-y-2.5">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block font-mono">
              Herramientas y simuladores incluidos con acceso liberado:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {freeBenefits.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200/90 flex items-start gap-2.5"
                >
                  <div className="p-1.5 rounded-lg bg-white border border-slate-200 shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 leading-tight">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Educational notice */}
          <div className="p-3 bg-amber-50/80 border border-amber-200 rounded-xl text-[11px] text-amber-900 leading-relaxed">
            <strong>Recordatorio pedagógico:</strong> La gratuidad de la plataforma no elimina los requisitos académicos. Cada caso clínico y pregunta mantiene el límite de 2 intentos pedagógicos y el desbloqueo secuencial por nivel de dificultad para asegurar un aprendizaje riguroso.
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <span className="text-[11px] text-slate-500 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Acceso educativo abierto y gratuito para práctica en farmacia</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 active:scale-98 text-white font-bold text-xs transition-all shadow-xs hover:shadow flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Comenzar a Estudiar</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
