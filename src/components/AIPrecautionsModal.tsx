import React from 'react';
import {
  ShieldAlert,
  AlertTriangle,
  Scale,
  FileCheck2,
  Lock,
  X,
  ExternalLink,
  BookOpen,
  UserCheck,
  CheckCircle2,
  Stethoscope,
  Info,
} from 'lucide-react';

interface AIPrecautionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIPrecautionsModal: React.FC<AIPrecautionsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header with High-Visibility Clinical Caution Styling */}
        <div className="bg-gradient-to-r from-amber-600 via-amber-700 to-slate-900 px-6 py-5 text-white flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-amber-500/20 rounded-xl border border-amber-400/30 text-amber-300 shrink-0">
              <ShieldAlert className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-400/40">
                  Marco Regulatorio Chileno · ISP & MINSAL
                </span>
                <span className="text-[11px] font-mono text-slate-300">
                  DFL Nº 725 / D.S. Nº 466
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
                Aviso de Precaución y Responsabilidad Legal en el Uso de IA
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 mt-1">
                Directrices éticas, alcance legal y supervisión obligatoria del Químico Farmacéutico en PharmaTech Pro.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 ml-2"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body with Detailed Chilean Legal & Clinical Articles */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
          {/* Executive Callout */}
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200/90 flex items-start gap-3 text-amber-950">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-amber-900 text-sm">
                Regla de Oro en Dispensación Farmacéutica:
              </h3>
              <p className="mt-1 text-xs text-amber-900/90 leading-relaxed">
                Las herramientas de Inteligencia Artificial en PharmaTech Pro (Preceptor IA, Auditor de Recetas, Verificador de Interacciones y Fichas Técnicas) son exclusivamente <span className="font-semibold underline">herramientas de apoyo educativo y soporte a la decisión clínica</span>. Bajo ninguna circunstancia reemplazan el juicio clínico, la validación profesional ni la responsabilidad legal del <span className="font-bold">Químico Farmacéutico Director Técnico</span> o del <span className="font-bold">Médico Cirujano tratante</span>.
              </p>
            </div>
          </div>

          {/* Section 1: Fundamento Legal Chileno */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-1.5">
              <Scale className="w-4 h-4 text-teal-600" />
              1. Fundamento Legal y Código Sanitario Chileno (DFL Nº 725)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="font-bold text-slate-900 block">Libro V del Código Sanitario (Art. 112 y sigs.):</span>
                <p className="text-slate-600">
                  Establece que la prescripción farmacológica es facultad exclusiva de los profesionales médicos legalmente habilitados (Médicos Cirujanos, Odontólogos y Matronas en sus ámbitos respectivos). Ningún software o IA tiene potestad prescriptiva en Chile.
                </p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="font-bold text-slate-900 block">Decreto Supremo Nº 466/1982 (Art. 23 y 34-41):</span>
                <p className="text-slate-600">
                  Dictamina que la dispensación, supervisión técnica del personal auxiliar (TENS) y custodia de productos farmacéuticos y psicotrópicos en farmacias corresponde exclusivamente al Químico Farmacéutico.
                </p>
              </div>
            </div>
          </div>

          {/* Section 2: Obligación de Contraste con el ISP */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-1.5">
              <FileCheck2 className="w-4 h-4 text-teal-600" />
              2. Obligación de Verificación con el Instituto de Salud Pública (ISP)
            </h3>
            <p className="text-xs text-slate-600">
              Ante cualquier recomendación posológica, cálculo de dilución o interacción sugerida por la IA, el Técnico en Farmacia (TENS) y el estudiante deben verificar rigurosamente los siguientes antecedentes oficiales:
            </p>
            <ul className="space-y-2 text-xs text-slate-700 pl-1">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span><strong className="text-slate-900">Registro Sanitario Vigente del ISP:</strong> Constatar que el producto farmacéutico cuente con registro formal (ej. F-XXXXX/XX) y condición de venta autorizada (VD, R, RR o RCh).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span><strong className="text-slate-900">Folleto al Profesional y al Paciente ISP:</strong> Revisar la posología oficial, contraindicaciones absolutas, advertencias en embarazo/lactancia y dosificación en insuficiencia renal o hepática.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span><strong className="text-slate-900">Bioequivalencia Certificada (Sello Amarillo/Rojo):</strong> Verificar el listado oficial de bioequivalentes de intercambio regulado por el ISP conforme a la Ley de Fármacos.</span>
              </li>
            </ul>
          </div>

          {/* Section 3: Principio Human-In-The-Loop */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-1.5">
              <UserCheck className="w-4 h-4 text-teal-600" />
              3. Principio "Human-In-The-Loop" (Validación Humana Obligatoria)
            </h3>
            <p className="text-xs text-slate-600">
              Queda estrictamente prohibida la automatización completa o la dispensación sin revisión humana en farmacias asistenciales o comunitarias. El TENS debe:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]">
              <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-semibold text-slate-900 block mb-0.5">Inspección Física:</span>
                Revisar indemnidad del envase, fecha de vencimiento, lote y sellos de inviolabilidad.
              </div>
              <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-semibold text-slate-900 block mb-0.5">Validez de Receta:</span>
                Comprobar RUT de médico y paciente, fecha de emisión (30 días para recetas cheque y retenidas de D.S. 404/405; consultar al QF en recetas antiguas de otros grupos), firma y timbre.
              </div>
              <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-semibold text-slate-900 block mb-0.5">Consulta al QF:</span>
                Derivar de inmediato al Químico Farmacéutico cualquier discrepancia de dosis, PRM o sospecha de falsificación.
              </div>
            </div>
          </div>

          {/* Section 4: Confidencialidad y Notificación RED-RAM */}
          <div className="p-3.5 bg-slate-100/70 rounded-xl border border-slate-200 text-xs space-y-2">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <Lock className="w-4 h-4 text-slate-700" />
              <span>Uso sin Datos de Pacientes y Notificación RED-RAM</span>
            </div>
            <p className="text-slate-600">
              En simulaciones y consultas con IA, <strong className="text-slate-900">nunca ingrese datos reales de pacientes</strong> (RUT, nombres completos o historiales clínicos privados). Para reportar Reacciones Adversas a Medicamentos (RAM) reales observadas en la práctica clínica, use exclusivamente la plataforma oficial <strong className="text-slate-900">RED-RAM del Instituto de Salud Pública de Chile</strong>.
            </p>
          </div>
        </div>

        {/* Footer with Affirmative Close Button */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Stethoscope className="w-4 h-4 text-teal-600 shrink-0" />
            <span>Farmacoseguridad y Calidad en la Dispensación Chilena</span>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <a
              href="https://www.ispch.cl"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-white transition-colors cursor-pointer w-full sm:w-auto"
            >
              <span>Portal Oficial ISP</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
            <button
              onClick={onClose}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs w-full sm:w-auto"
            >
              <span>Comprendo y Acepto las Condiciones</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
