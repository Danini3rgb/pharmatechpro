import React from 'react';
import { ShieldAlert, Scale, Lock, Eye } from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';

export interface SectionWaveHeaderProps {
  /** Primary title shown in desktop accent header and mobile navy header */
  title: string;
  /** Shorter title for mobile navy header when desired */
  mobileTitle?: string;
  /** Descriptive subtitle for desktop light header */
  subtitle?: string;
  /** Short notice displayed beside or beneath the section heading */
  disclaimer?: string;
  onOpenAIPrecautions?: () => void;
  onOpenChileanStandards?: () => void;
  onOpenDataProtection?: () => void;
  onOpenVisitsCounter?: () => void;
  showVisitsButton?: boolean;
  /** Optional custom desktop right-hand slot */
  rightSlot?: React.ReactNode;
}

export const SectionWaveHeader: React.FC<SectionWaveHeaderProps> = ({
  title,
  mobileTitle,
  subtitle,
  disclaimer,
  onOpenAIPrecautions,
  onOpenChileanStandards,
  onOpenDataProtection,
  onOpenVisitsCounter,
  showVisitsButton = false,
  rightSlot,
}) => {
  const { isMasterAdmin } = useSubscription();

  return (
    <>
      {/* ============================================================ */}
      {/* MÓVIL (< md): Cabecera azul oscuro + curva turquesa (Canva) */}
      {/* ============================================================ */}
      <div className="md:hidden w-full bg-[#f9fbfc] overflow-x-clip">
        <div className="bg-[#081b33] px-5 pt-3 pb-2 text-white">
          <h1 className="text-2xl font-bold font-display leading-tight tracking-tight text-white">
            {mobileTitle || title}
          </h1>
          <p className="text-sm font-semibold text-[#22b8cf] leading-snug mt-0.5">
            PharmaTech Pro
          </p>
        </div>
        <svg
          viewBox="0 0 360 44"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="w-full h-9 block pointer-events-none select-none -mt-px"
        >
          <path
            d="M0,0 L360,0 L360,24 C280,6 190,42 0,28 Z"
            fill="#18a8bc"
          />
          <path
            d="M0,0 L360,0 L360,14 C265,2 175,38 0,22 Z"
            fill="#081b33"
          />
        </svg>
      </div>

      {/* ============================================================ */}
      {/* ESCRITORIO (>= md): Barra vertical turquesa sobre fondo claro */}
      {/* ============================================================ */}
      <div className="hidden md:block bg-[#f8fafc] border-b border-[#e2eef0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 lg:py-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="border-l-[4px] border-[#14b8a6] pl-4 space-y-1 max-w-3xl">
              <h1 className="text-2xl lg:text-[2.1rem] font-extrabold font-display text-[#08203e] tracking-tight leading-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm text-[#1e3a5f] leading-relaxed">
                  {subtitle}
                </p>
              )}
              {disclaimer && (
                <p className="text-[11px] font-medium text-[#355070] pt-0.5">
                  {disclaimer}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {rightSlot}
              {onOpenDataProtection && (
                <button
                  type="button"
                  onClick={onOpenDataProtection}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-[#f2fbfd] text-[#08203e] border border-[#cde6ea] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5 text-[#0e9aa7] shrink-0" />
                  <span>Privacidad</span>
                </button>
              )}
              {onOpenChileanStandards && (
                <button
                  type="button"
                  onClick={onOpenChileanStandards}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-[#f2fbfd] text-[#08203e] border border-[#cde6ea] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Scale className="w-3.5 h-3.5 text-[#0e9aa7] shrink-0" />
                  <span>Fuentes oficiales</span>
                </button>
              )}
              {onOpenAIPrecautions && (
                <button
                  type="button"
                  onClick={onOpenAIPrecautions}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  <span>Precauciones de uso de IA</span>
                </button>
              )}
              {showVisitsButton && isMasterAdmin && onOpenVisitsCounter && (
                <button
                  type="button"
                  onClick={onOpenVisitsCounter}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 text-xs font-bold transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  <span>Visitas (Fundador)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
