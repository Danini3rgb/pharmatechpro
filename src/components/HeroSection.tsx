import React from 'react';
import { ArrowRight, BookOpen, Stethoscope, ShieldCheck, Calculator, GraduationCap, Smartphone, CheckCircle2, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { GoogleIcon } from './GoogleLoginModal';
import heroImage from '../assets/images/hero_pharmacy_technician_1791764802648.jpg';

interface HeroSectionProps {
  onStartSimulation: () => void;
  onOpenLessons: () => void;
  onOpenToolkit: () => void;
  onOpenStudents?: () => void;
  onOpenInstallModal?: () => void;
  completedCasesCount: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartSimulation,
  onOpenLessons,
  onOpenToolkit,
  onOpenStudents,
  onOpenInstallModal,
  completedCasesCount,
}) => {
  const { user, openLoginModal } = useAuth();
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        {/* Two-column balanced split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Value Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-2 flex-wrap mb-3">
              <span className="text-xs font-semibold text-teal-700 tracking-wider uppercase">
                Capacitación Continua para Técnicos en Farmacia (TENS) · Legislación Chilena
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11px] font-semibold">
                <Globe className="w-3 h-3 text-teal-600" />
                <span>Web 100% Online</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15] mb-5 font-display text-balance">
              Entrena tu criterio clínico y normativo en la dispensación farmacéutica
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl">
              Plataforma web interactiva para Técnicos de Nivel Superior en Farmacia (TENS), estudiantes y auxiliares:
              accede desde cualquier navegador en computador, tablet o celular y resuelve casos clínicos reales conforme al Código Sanitario de Chile, D.S. N° 466,
              condiciones de venta (VD, R, RR, RCh), Ley de Fármacos, Bioequivalencia del ISP y farmacovigilancia en RED-RAM.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={onStartSimulation}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors cursor-pointer shadow-xs whitespace-nowrap"
              >
                <Stethoscope className="w-4 h-4" />
                Iniciar Simulador Clínico
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                onClick={onOpenLessons}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4 text-slate-500" />
                Módulos BPD
              </button>

              {onOpenStudents && (
                <button
                  onClick={onOpenStudents}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <GraduationCap className="w-4 h-4 text-blue-600" />
                  Zona Estudiantes TENS (Gratis)
                </button>
              )}

              {onOpenInstallModal && (
                <button
                  onClick={onOpenInstallModal}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-teal-800 hover:text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-200/90 rounded-lg transition-colors cursor-pointer whitespace-nowrap shadow-2xs"
                  title="Acceso web, instalar App PWA o descargar APK Android"
                >
                  <Smartphone className="w-4 h-4 text-teal-600" />
                  <span>Acceso Web & Móvil</span>
                </button>
              )}

              {!user && (
                <button
                  onClick={openLoginModal}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap shadow-2xs"
                  title="Acceder con cuenta de Google"
                >
                  <GoogleIcon className="w-4 h-4" />
                  <span>Acceder con Google</span>
                </button>
              )}
            </div>

            {/* Metadata info strip - unboxed text with dot separators, zero pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-6 pt-5 border-t border-slate-100">
              <span className="font-medium text-teal-800">Conforme a Legislación Sanitaria Chilena (ISP / D.S. 466)</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-slate-700">Web en PC, Mac y Móviles</span>
              <span aria-hidden="true">·</span>
              <span>D.S. 404/405 & Ley 20.724</span>
              <span aria-hidden="true">·</span>
              <span>{completedCasesCount > 0 ? `${completedCasesCount} casos resueltos` : 'Comienza tu primer caso'}</span>
              <span aria-hidden="true">·</span>
              {user ? (
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Google: {user.name}</span>
                </span>
              ) : (
                <button
                  onClick={openLoginModal}
                  className="inline-flex items-center gap-1 text-teal-700 hover:text-teal-900 font-semibold cursor-pointer underline"
                >
                  <GoogleIcon className="w-3 h-3" />
                  <span>Conectar cuenta Google</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Hero Image with Fallback */}
          <div className="lg:col-span-5 relative flex items-center">
            <div className="w-full h-72 sm:h-88 lg:h-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100 relative group">
              <img
                src={heroImage}
                alt="Técnica en farmacia hospitalaria verificando prescripción y medicamentos con rigor clínico"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-[1.01] transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent flex flex-col justify-end p-5 text-white">
                <span className="text-xs font-mono tracking-wider text-teal-300 uppercase">
                  Práctica Asistencial Segura
                </span>
                <p className="text-sm font-medium mt-1 text-slate-100">
                  El técnico en farmacia es la primera barrera activa para la seguridad del paciente.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column KPI strip below hero split */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-8 border-t border-slate-100">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-2 text-teal-700 mb-1">
              <Stethoscope className="w-4 h-4" />
              <span className="text-xs font-semibold text-slate-600">Simulador Clínico</span>
            </div>
            <div className="text-2xl font-bold font-mono text-slate-900 tabular-nums">6 Casos</div>
            <div className="text-xs text-slate-500 mt-1">Con toma de decisiones ramificada</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-2 text-teal-700 mb-1">
              <BookOpen className="w-4 h-4" />
              <span className="text-xs font-semibold text-slate-600">Academia BPD</span>
            </div>
            <div className="text-2xl font-bold font-mono text-slate-900 tabular-nums">6 Módulos</div>
            <div className="text-xs text-slate-500 mt-1">Farmacología, BPD, Cadena de Frío, RED-RAM</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-2 text-teal-700 mb-1">
              <Calculator className="w-4 h-4" />
              <span className="text-xs font-semibold text-slate-600">Cálculos en Mostrador</span>
            </div>
            <div className="text-2xl font-bold font-mono text-slate-900 tabular-nums">100% Precisión</div>
            <div className="text-xs text-slate-500 mt-1">Pediatría, infusiones y diluciones</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-2 text-teal-700 mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs font-semibold text-slate-600">Certificación Técnica</span>
            </div>
            <div className="text-2xl font-bold font-mono text-slate-900 tabular-nums">Evaluaciones</div>
            <div className="text-xs text-slate-500 mt-1">Check diario y examen con diploma</div>
          </div>
        </div>
      </div>
    </div>
  );
};
