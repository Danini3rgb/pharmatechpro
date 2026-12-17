import React from 'react';
import { ArrowRight } from 'lucide-react';
import { TOP_NAV_ITEMS, type TabType } from '../types/navigation';

interface MainWebCoverProps {
  onNavigateTab: (tab: TabType) => void;
  onOpenAIPrecautions: () => void;
  onOpenChileanStandards: () => void;
  onOpenPreceptor?: () => void;
  onOpenPrescriptionAuditor?: () => void;
  onOpenInteractions?: () => void;
  onOpenDataProtection?: () => void;
  onOpenInstallModal?: () => void;
  completedCasesCount?: number;
}

export const MainWebCover: React.FC<MainWebCoverProps> = ({
  onNavigateTab,
  onOpenAIPrecautions,
  onOpenChileanStandards,
  onOpenDataProtection,
}) => {
  return (
    <div className="w-full overflow-x-clip">
      {/* =================================================================== */}
      {/* MÓVIL (< 768px) — Referencia celular-1.png (Pantalla 1: Inicio)     */}
      {/* =================================================================== */}
      <section
        aria-label="Portada móvil de PharmaTech Pro"
        className="md:hidden min-h-[calc(100vh-3.5rem)] flex flex-col justify-between bg-[#f9fbfc] text-[#08203e]"
      >
        {/* Transición superior azul oscuro -> curva turquesa -> superficie clara */}
        <div className="w-full bg-[#f9fbfc] shrink-0">
          <svg
            viewBox="0 0 360 72"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="w-full h-14 block pointer-events-none"
          >
            <path
              d="M0,0 L360,0 L360,30 C275,8 190,58 0,46 Z"
              fill="#18a8bc"
            />
            <path
              d="M0,0 L360,0 L360,18 C255,4 165,54 0,42 Z"
              fill="#081b33"
            />
          </svg>
        </div>

        {/* Contenido principal centrado sobre superficie clara */}
        <div className="flex-1 flex flex-col justify-center px-7 py-6 max-w-md mx-auto w-full">
          <h1 className="text-xl font-bold text-[#08203e] font-display leading-snug">
            Formación complementaria
          </h1>

          <p className="mt-3 text-lg text-[#1e3a5f] leading-relaxed">
            Estudia farmacia gratis en la Academia con capítulos, ejercicios y evaluaciones por asignatura a lo largo de cuatro semestres.
          </p>

          <div className="mt-7">
            <button
              type="button"
              onClick={() => onNavigateTab('estudiantes')}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#0e9aa7] hover:bg-[#0b8591] active:bg-[#086f7a] text-white text-base font-bold shadow-md transition-colors cursor-pointer"
            >
              <span>Explorar Academia</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>

          <p className="mt-5 text-[15px] font-bold text-[#08203e] leading-snug">
            No otorga títulos ni certificados. Tampoco habilita para ejercer.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#355070]">
            {onOpenDataProtection && (
              <>
                <button
                  type="button"
                  onClick={onOpenDataProtection}
                  className="hover:text-[#08203e] underline underline-offset-2 cursor-pointer font-medium"
                >
                  Aviso legal y privacidad
                </button>
                <span aria-hidden="true">·</span>
              </>
            )}
            <button
              type="button"
              onClick={onOpenAIPrecautions}
              className="hover:text-[#08203e] underline underline-offset-2 cursor-pointer font-medium"
            >
              Precauciones de uso de IA
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onOpenChileanStandards}
              className="hover:text-[#08203e] underline underline-offset-2 cursor-pointer font-medium"
            >
              Fuentes oficiales
            </button>
          </div>
        </div>

        {/* Cierre inferior con curvas azul oscuro y turquesa */}
        <div className="w-full shrink-0 pt-2">
          <svg
            viewBox="0 0 360 64"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="w-full h-14 block pointer-events-none"
          >
            <path
              d="M0,42 C95,18 215,56 360,22 L360,64 L0,64 Z"
              fill="#18a8bc"
            />
            <path
              d="M0,50 C125,28 245,60 360,32 L360,64 L0,64 Z"
              fill="#081b33"
            />
          </svg>
        </div>
      </section>

      {/* =================================================================== */}
      {/* ESCRITORIO (>= 768px) — Referencia computador-1.png                 */}
      {/* =================================================================== */}
      <section
        aria-label="Portada principal de PharmaTech Pro"
        className="hidden md:flex relative min-h-[calc(100vh-3rem)] bg-[#f8fafc] text-[#08203e] flex-col justify-center overflow-hidden"
      >
        {/* Bloque principal 2 columnas (sin foto ni contadores ni superposición sobre ondas) */}
        <div className="max-w-6xl w-full mx-auto px-8 lg:px-12 pt-10 pb-40 lg:pb-44 relative z-10 grid grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Columna izquierda: Titular, bloque formativo, aviso y accesos legales */}
          <div className="col-span-7 flex flex-col items-start">
            <h1 className="text-5xl lg:text-[3.75rem] font-extrabold font-display text-[#08203e] tracking-tight leading-none">
              PharmaTech Pro
            </h1>

            <div className="mt-8 space-y-2.5 max-w-lg">
              <p className="text-2xl font-semibold text-[#0a2342] leading-snug font-display">
                Formación complementaria
              </p>
              <p className="text-base lg:text-lg text-[#1e3a5f] leading-relaxed">
                Estudia farmacia gratis en la Academia con capítulos, ejercicios y evaluaciones por asignatura a lo largo de cuatro semestres.
              </p>
            </div>

            <p className="mt-8 text-sm lg:text-base font-bold text-[#08203e] max-w-lg leading-snug">
              No otorga títulos ni certificados. Tampoco habilita para ejercer.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs lg:text-sm text-[#355070]">
              {onOpenDataProtection && (
                <>
                  <button
                    type="button"
                    onClick={onOpenDataProtection}
                    className="hover:text-[#08203e] underline underline-offset-4 transition-colors cursor-pointer font-medium"
                  >
                    Aviso legal y privacidad
                  </button>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <button
                type="button"
                onClick={onOpenAIPrecautions}
                className="hover:text-[#08203e] underline underline-offset-4 transition-colors cursor-pointer font-medium"
              >
                Precauciones de uso de IA
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenChileanStandards}
                className="hover:text-[#08203e] underline underline-offset-4 transition-colors cursor-pointer font-medium"
              >
                Fuentes oficiales
              </button>
            </div>
          </div>

          {/* Columna derecha: Menú vertical de 7 accesos dentro de marco redondeado */}
          <div className="col-span-5 flex justify-end">
            <div className="w-full max-w-[330px] lg:max-w-[360px] rounded-3xl border border-[#cde6ea] bg-white/95 p-3.5 shadow-sm">
              <nav aria-label="Menú principal de portada">
                <ul className="space-y-2">
                  {TOP_NAV_ITEMS.map((item) => {
                    const isInicio = item.id === 'inicio';
                    return (
                      <li key={item.id}>
                        <a
                          href={item.hash}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigateTab(item.targetTab);
                          }}
                          aria-current={isInicio ? 'page' : undefined}
                          className={`group flex items-center gap-3 px-4 py-2.5 rounded-xl border text-base font-semibold transition-all cursor-pointer ${
                            isInicio
                              ? 'bg-[#eff9fb] border-[#99d8e0] text-[#08203e]'
                              : 'bg-white border-[#dceef1] text-[#0a2342] hover:bg-[#f2fbfd] hover:border-[#7cd0db]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`w-[3px] h-5 rounded-full shrink-0 transition-colors ${
                              isInicio
                                ? 'bg-[#0e9aa7]'
                                : 'bg-[#14b8a6] group-hover:bg-[#0e9aa7]'
                            }`}
                          />
                          <span>{item.label}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
          </div>
        </div>

        {/* Ilustración molecular y ondas turquesa ligeras en la franja inferior (sin superponerse al texto) */}
        <svg
          viewBox="0 0 1440 165"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 w-full h-32 lg:h-36 pointer-events-none select-none z-0"
        >
          {/* Ondas turquesa ligeras */}
          <path
            d="M-20,120 C240,35 510,165 820,95 C1060,40 1240,140 1460,65"
            fill="none"
            stroke="#14b8a6"
            strokeWidth="1.4"
            strokeOpacity="0.32"
          />
          <path
            d="M-20,136 C270,55 540,170 850,104 C1090,52 1265,148 1460,82"
            fill="none"
            stroke="#0e9aa7"
            strokeWidth="1.1"
            strokeOpacity="0.24"
          />
          <path
            d="M-20,152 C310,75 590,172 900,114 C1120,68 1280,154 1460,98"
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="0.9"
            strokeOpacity="0.22"
          />
          <path
            d="M0,156 C210,128 380,82 610,108 C830,132 1030,68 1440,136"
            fill="none"
            stroke="#0a2342"
            strokeWidth="0.9"
            strokeOpacity="0.16"
          />

          {/* Estructura molecular minimalista en zona inferior izquierda/centro */}
          <g stroke="#0e9aa7" strokeWidth="1.4" strokeOpacity="0.48" fill="none">
            {/* Anillo hexagonal */}
            <polygon points="275,68 312,47 349,68 349,110 312,131 275,110" />
            {/* Dobles enlaces internos ligeros */}
            <line x1="283" y1="73" x2="310" y2="57" strokeOpacity="0.32" />
            <line x1="341" y1="73" x2="341" y2="105" strokeOpacity="0.32" />
            <line x1="283" y1="105" x2="310" y2="121" strokeOpacity="0.32" />

            {/* Ramificaciones moleculares laterales */}
            <line x1="349" y1="110" x2="394" y2="116" stroke="#0a2342" strokeOpacity="0.4" />
            <line x1="394" y1="116" x2="430" y2="90" stroke="#0a2342" strokeOpacity="0.4" />
            <line x1="430" y1="90" x2="466" y2="112" stroke="#0a2342" strokeOpacity="0.4" />
            <line x1="430" y1="90" x2="430" y2="52" stroke="#0e9aa7" strokeOpacity="0.38" />
            <line x1="275" y1="110" x2="232" y2="122" stroke="#0e9aa7" strokeOpacity="0.38" />
            <line x1="312" y1="47" x2="312" y2="20" stroke="#0e9aa7" strokeOpacity="0.38" />
            <line x1="118" y1="138" x2="152" y2="72" stroke="#14b8a6" strokeOpacity="0.32" />
            <line x1="152" y1="72" x2="275" y2="110" stroke="#14b8a6" strokeOpacity="0.22" />
            <line x1="654" y1="100" x2="654" y2="42" stroke="#14b8a6" strokeOpacity="0.28" />
            <line x1="704" y1="112" x2="704" y2="62" stroke="#14b8a6" strokeOpacity="0.24" />
          </g>

          {/* Nodos de red suaves */}
          <g>
            <circle cx="312" cy="20" r="3.5" fill="#ffffff" stroke="#0e9aa7" strokeWidth="1.5" strokeOpacity="0.6" />
            <circle cx="312" cy="47" r="3" fill="#0e9aa7" fillOpacity="0.7" />
            <circle cx="349" cy="68" r="2.8" fill="#0e9aa7" fillOpacity="0.7" />
            <circle cx="349" cy="110" r="3" fill="#0a2342" fillOpacity="0.65" />
            <circle cx="394" cy="116" r="3" fill="#0a2342" fillOpacity="0.65" />
            <circle cx="430" cy="90" r="3.5" fill="#0e9aa7" fillOpacity="0.75" />
            <circle cx="430" cy="52" r="2.8" fill="#ffffff" stroke="#0e9aa7" strokeWidth="1.3" strokeOpacity="0.65" />
            <circle cx="466" cy="112" r="3" fill="#ffffff" stroke="#0a2342" strokeWidth="1.3" strokeOpacity="0.55" />
            <circle cx="232" cy="122" r="3" fill="#ffffff" stroke="#0e9aa7" strokeWidth="1.3" strokeOpacity="0.55" />
            <circle cx="152" cy="72" r="3" fill="#14b8a6" fillOpacity="0.55" />
            <circle cx="118" cy="138" r="4" fill="#14b8a6" fillOpacity="0.7" />
            <circle cx="378" cy="134" r="11" fill="#0e9aa7" fillOpacity="0.78" />
            <circle cx="572" cy="126" r="4" fill="#0a2342" fillOpacity="0.7" />
            <circle cx="654" cy="100" r="4" fill="#0a2342" fillOpacity="0.7" />
            <circle cx="654" cy="42" r="3" fill="#14b8a6" fillOpacity="0.55" />
            <circle cx="704" cy="62" r="2.5" fill="#14b8a6" fillOpacity="0.5" />
            <circle cx="912" cy="130" r="3" fill="#0e9aa7" fillOpacity="0.6" />
          </g>
        </svg>
      </section>
    </div>
  );
};
