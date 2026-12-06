import React from 'react';
import { AlertTriangle, ShieldAlert, Sparkles, ChevronRight, Scale } from 'lucide-react';

interface AIPrecautionBannerProps {
  onOpenPrecautionsModal: () => void;
  compact?: boolean;
  className?: string;
}

export const AIPrecautionBanner: React.FC<AIPrecautionBannerProps> = ({
  onOpenPrecautionsModal,
  compact = false,
  className = '',
}) => {
  if (compact) {
    return (
      <div
        className={`bg-amber-50/90 border border-amber-300/80 rounded-xl px-3.5 py-2 flex items-center justify-between gap-3 text-amber-950 text-xs shadow-2xs ${className}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
          <span className="truncate text-[11px] sm:text-xs">
            <strong className="font-semibold text-amber-900">Aviso Sanitario IA:</strong> Herramienta de soporte educativo. Validación humana del QF obligatoria (D.S. 466 / ISP).
          </span>
        </div>
        <button
          onClick={onOpenPrecautionsModal}
          className="shrink-0 text-[11px] font-bold text-amber-900 hover:text-amber-950 underline underline-offset-2 flex items-center gap-0.5 cursor-pointer"
        >
          <span>Ver Aviso Legal</span>
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>
    );
  }

  return (
    <div
      className={`bg-gradient-to-r from-amber-500/10 via-amber-50 to-orange-50 border border-amber-300 rounded-2xl p-4 sm:p-5 text-amber-950 shadow-xs relative overflow-hidden ${className}`}
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-800 border border-amber-400/30 shrink-0 mt-0.5">
            <ShieldAlert className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-200/80 text-amber-900 border border-amber-300">
                Aviso de Precaución Sanitaria e Inteligencia Artificial
              </span>
              <span className="text-[10px] font-mono text-amber-800">
                Código Sanitario DFL 725 · D.S. Nº 466
              </span>
            </div>
            <h4 className="text-sm sm:text-base font-bold text-amber-950 font-display">
              Uso Responsable de Modelos de IA en Farmacia Clínica
            </h4>
            <p className="text-xs text-amber-900/90 leading-relaxed max-w-3xl">
              Las sugerencias del Preceptor IA, auditorías de recetas y fichas técnicas son instrumentos de <strong className="font-bold text-amber-950">soporte formativo y simulación</strong>. No sustituyen el criterio clínico ni la responsabilidad civil del <strong className="font-bold text-amber-950">Químico Farmacéutico</strong> ni del médico tratante. Toda dosis o interacción debe ser corroborada con el folleto oficial del <strong className="font-bold text-amber-950">ISP Chile</strong>.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-amber-200">
          <button
            onClick={onOpenPrecautionsModal}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer hover:shadow-sm"
          >
            <Scale className="w-3.5 h-3.5" />
            <span>Ver Marco Legal Completo</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
