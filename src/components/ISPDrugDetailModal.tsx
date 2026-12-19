import React, { useState } from 'react';
import { ISPDrugSheet, getDrugSheetRegulatoryDisplay } from '../types/ispDrugSheet';
import {
  X,
  FileText,
  FileDown,
  ShieldCheck,
  AlertTriangle,
  ThermometerSnowflake,
  Clock,
  Sparkles,
  CheckCircle2,
  Copy,
  Printer,
  Building2,
  BookOpen,
  Info,
  ExternalLink,
} from 'lucide-react';
import { generateDrugSheetPDF, printDrugSheetOfficial } from '../utils/ispDrugPdfGenerator';
import { SHOW_PRECEPTOR_IA } from '../config/featureFlags';

interface ISPDrugDetailModalProps {
  sheet: ISPDrugSheet | null;
  isOpen: boolean;
  onClose: () => void;
  onAskPreceptor?: (drugName: string) => void;
}

export const ISPDrugDetailModal: React.FC<ISPDrugDetailModalProps> = ({
  sheet,
  isOpen,
  onClose,
  onAskPreceptor,
}) => {
  const [copied, setCopied] = useState(false);
  const [isPdfGenerating, setIsPdfGenerating] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<
    'general' | 'almacenamiento' | 'riesgos' | 'posology' | 'interactions' | 'tens' | 'pdf-preview'
  >('general');

  if (!isOpen || !sheet) return null;

  const reg = getDrugSheetRegulatoryDisplay(sheet);

  const handleCopySummary = () => {
    const textToCopy = `[MATERIAL EDUCATIVO INDEPENDIENTE · NO OFICIAL - ${sheet.dci}]
Estado Regulatorio: ${reg.statusLabel}
Reg. ISP: ${reg.ispRegistration}
Condición de Venta: ${reg.saleCondition}
Bioequivalencia / Equivalencia Terapéutica: ${reg.bioequivalence}
Cobertura GES: ${reg.gesCoverage}
Marcas comerciales: ${reg.tradeNames}
Marco Normativo del Producto: ${reg.legalBasis}
Fuente Oficial del Producto: ${reg.sourceLabel}
Fecha de Consulta: ${reg.verifiedAt}${
      sheet.clinicalReferenceSources && sheet.clinicalReferenceSources.length > 0
        ? `\nFuentes Clínicas / Alertas Consultadas (Material Educativo): ${sheet.clinicalReferenceSources
            .map((s) => `${s.name} (${s.url}) [${s.consultedAt}]`)
            .join('; ')}`
        : ''
    }
Clase Farmacológica: ${sheet.pharmacologicalClass} (${sheet.atcCode})
Almacenamiento (NT 147): ${sheet.storageConditions.temperature} - ${sheet.storageConditions.isColdChain ? 'Cadena de frío (2-8°C)' : 'Temperatura ambiente controlada'}
Riesgos / Advertencias: ${sheet.blackBoxWarning || 'Sin alerta de caja negra registrada'}
Contraindicaciones: ${sheet.contraindications.join('; ')}
Embarazo/Lactancia: Cat. ${sheet.pregnancyLactation.fdaCategory} - ${sheet.pregnancyLactation.summary}
Posología Adulto (ref.): ${sheet.posologyAdult}
Perla Clínica: ${sheet.summaryPearl}
Nota: Verificar registros sanitarios, marcas, condición de venta, cobertura GES y bioequivalencia por producto en fuente oficial vigente (ISP: ispch.cl / MINSAL: minsal.cl / BCN: bcn.cl).`;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    printDrugSheetOfficial(sheet);
  };

  const handleDownloadPDF = () => {
    setIsPdfGenerating(true);
    try {
      generateDrugSheetPDF(sheet);
    } finally {
      setTimeout(() => setIsPdfGenerating(false), 800);
    }
  };

  const getSaleConditionBadge = (condition: string) => {
    if (condition.includes('Control de Saldo') || condition.includes('Cheque')) {
      return 'bg-purple-100 text-purple-900 border-purple-300';
    }
    if (condition.includes('Retenida')) {
      return 'bg-amber-100 text-amber-900 border-amber-300';
    }
    if (condition.includes('Simple')) {
      return 'bg-blue-100 text-blue-900 border-blue-300';
    }
    return 'bg-emerald-100 text-emerald-900 border-emerald-300';
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fade-in print:bg-white print:p-0">
      <div
        className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden print:shadow-none print:border-none print:max-h-none"
        role="dialog"
        aria-modal="true"
      >
        {/* Header Bar */}
        <div className="bg-navy-hero px-6 py-4 sm:py-5 text-white flex items-start justify-between border-b border-teal-800/50">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-2xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-200 border border-amber-400/40">
                <Info className="w-3 h-3" /> Material educativo independiente · No oficial
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-2xs font-semibold bg-slate-800 text-slate-200 border border-slate-600">
                Bioequivalencia: {reg.bioequivalence}
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-2xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-400/30">
                Cobertura GES: {reg.gesCoverage}
              </span>
              {sheet.storageConditions.isColdChain && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-2xs font-semibold bg-sky-500/20 text-sky-300 border border-sky-400/30">
                  <ThermometerSnowflake className="w-3 h-3" /> Cadena de Frío
                </span>
              )}
              {sheet.generatedByAI && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-2xs font-semibold bg-violet-500/25 text-violet-200 border border-violet-400/30">
                  <Sparkles className="w-2.5 h-2.5 text-violet-300" /> Generada con IA
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-white tracking-tight">
              {sheet.dci}
            </h2>
            <p className="text-xs sm:text-sm text-teal-200/80 font-mono">
              ATC: {sheet.atcCode} · Reg. ISP: {reg.ispRegistration} · {sheet.pharmacologicalClass}
            </p>
          </div>

          {/* Quick Header Actions */}
          <div className="flex items-center gap-2 print:hidden shrink-0">
            <button
              onClick={handleDownloadPDF}
              disabled={isPdfGenerating}
              className="px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50 shadow-xs"
              title="Descargar ficha educativa en PDF lista para imprimir"
            >
              <FileDown className="w-4 h-4 text-slate-950" />
              <span className="hidden sm:inline">
                {isPdfGenerating ? 'Generando...' : 'Descargar PDF'}
              </span>
            </button>
            <button
              onClick={handlePrint}
              className="p-2 text-teal-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              title="Imprimir ficha educativa A4 (No oficial)"
            >
              <Printer className="w-5 h-5" />
            </button>
            <button
              onClick={handleCopySummary}
              className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              title="Copiar resumen educativo"
            >
              {copied ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              title="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Chilean Regulatory Banner Strip */}
        <div className="bg-slate-50 border-b border-slate-200 px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-slate-600 font-medium">Condición de Venta:</span>
            <span
              className={`px-2.5 py-0.5 rounded-md font-semibold border ${
                reg.isVerified
                  ? getSaleConditionBadge(sheet.saleCondition)
                  : 'bg-slate-100 text-slate-700 border-slate-300'
              }`}
            >
              {reg.saleCondition}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-slate-600">
            <span className="font-medium text-slate-800">Trazabilidad Regulatoria:</span>
            <span className="italic">
              {reg.isVerified ? `${reg.sourceLabel} · ${reg.verifiedAt}` : 'Por verificar'}
            </span>
            <a
              href="https://www.ispch.cl"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-teal-800 hover:text-teal-950 underline"
            >
              <span>ISP Chile (ispch.cl)</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {sheet.storageConditions.isColdChain && (
            <div className="flex items-center gap-1.5 text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-md font-medium">
              <ThermometerSnowflake className="w-3.5 h-3.5 text-sky-600" />
              <span>Cadena de Frío (2°C - 8°C) NT 147</span>
            </div>
          )}
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-white px-6 overflow-x-auto print:hidden gap-1">
          <button
            onClick={() => setActiveSubTab('general')}
            className={`py-3 px-3 text-xs font-semibold border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
              activeSubTab === 'general'
                ? 'border-teal-600 text-teal-800'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            1. Clasificación & Identidad
          </button>
          <button
            onClick={() => setActiveSubTab('almacenamiento')}
            className={`py-3 px-3 text-xs font-semibold border-b-2 cursor-pointer transition-colors whitespace-nowrap flex items-center gap-1.5 ${
              activeSubTab === 'almacenamiento'
                ? 'border-teal-600 text-teal-800'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ThermometerSnowflake className="w-3.5 h-3.5 text-sky-600" />
            <span>2. Almacenamiento (NT 147)</span>
          </button>
          <button
            onClick={() => setActiveSubTab('riesgos')}
            className={`py-3 px-3 text-xs font-semibold border-b-2 cursor-pointer transition-colors whitespace-nowrap flex items-center gap-1.5 ${
              activeSubTab === 'riesgos'
                ? 'border-teal-600 text-teal-800'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
            <span>3. Riesgos y Farmacovigilancia</span>
          </button>
          <button
            onClick={() => setActiveSubTab('posology')}
            className={`py-3 px-3 text-xs font-semibold border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
              activeSubTab === 'posology'
                ? 'border-teal-600 text-teal-800'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            4. Posología & Indicaciones
          </button>
          <button
            onClick={() => setActiveSubTab('interactions')}
            className={`py-3 px-3 text-xs font-semibold border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
              activeSubTab === 'interactions'
                ? 'border-teal-600 text-teal-800'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            5. Interacciones ({sheet.criticalInteractions.length})
          </button>
          <button
            onClick={() => setActiveSubTab('tens')}
            className={`py-3 px-3 text-xs font-semibold border-b-2 cursor-pointer transition-colors whitespace-nowrap ${
              activeSubTab === 'tens'
                ? 'border-teal-600 text-teal-800'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            6. Pautas TENS (D.S. 466)
          </button>
          <button
            onClick={() => setActiveSubTab('pdf-preview')}
            className={`py-3 px-3 text-xs font-bold border-b-2 cursor-pointer transition-colors whitespace-nowrap flex items-center gap-1.5 bg-teal-50/60 ${
              activeSubTab === 'pdf-preview'
                ? 'border-teal-600 text-teal-900 bg-teal-100/70'
                : 'border-transparent text-teal-700 hover:text-teal-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-teal-700" />
            <span>📄 Vista Previa PDF / Imprimir</span>
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-slate-800 text-sm">
          {/* Black box warning banner if exists and not in pdf-preview */}
          {sheet.blackBoxWarning && activeSubTab !== 'pdf-preview' && (
            <div className="p-4 rounded-xl bg-rose-50 border-l-4 border-rose-600 text-rose-900 flex items-start gap-3 shadow-2xs">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-rose-800">
                  Advertencia Crítica de Seguridad (Referencial · Verificar en ISP / FDA)
                </h4>
                <p className="mt-1 text-xs leading-relaxed font-medium">{sheet.blackBoxWarning}</p>
              </div>
            </div>
          )}

          {/* Quick Pearl Banner */}
          {activeSubTab !== 'pdf-preview' && (
            <div className="p-3.5 rounded-xl bg-teal-50/80 border border-teal-200 text-teal-900 flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed">
                <span className="font-bold text-teal-950">Perla Farmacológica Rápida de Mostrador: </span>
                {sheet.summaryPearl}
              </div>
            </div>
          )}

          {/* TAB 1: CLASIFICACION & IDENTIDAD */}
          {activeSubTab === 'general' && (
            <div className="space-y-4 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-teal-600" /> Clasificación Farmacológica y ATC
                  </h4>
                  <dl className="space-y-2 text-xs">
                    <div>
                      <dt className="text-slate-500 font-medium">Principio Activo (DCI):</dt>
                      <dd className="font-bold text-slate-900 text-sm">{sheet.dci}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 font-medium">Marcas comerciales:</dt>
                      <dd className="text-slate-800 font-medium">{reg.tradeNames}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 font-medium">Código ATC OMS:</dt>
                      <dd className="font-mono text-teal-800 font-bold">{sheet.atcCode}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 font-medium">Familia Farmacológica:</dt>
                      <dd className="text-slate-800">{sheet.pharmacologicalClass}</dd>
                    </div>
                  </dl>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-teal-600" /> Trazabilidad Regulatoria ({reg.statusLabel})
                  </h4>
                  <dl className="space-y-2 text-xs">
                    <div>
                      <dt className="text-slate-500 font-medium">Registro Sanitario del ISP:</dt>
                      <dd className="font-mono text-teal-800 font-bold">{reg.ispRegistration}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 font-medium">Condición de Venta:</dt>
                      <dd className="font-bold text-slate-900">{reg.saleCondition}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 font-medium">Bioequivalencia / Equivalencia Terapéutica:</dt>
                      <dd className="text-slate-800 font-semibold">{reg.bioequivalence}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 font-medium">Cobertura GES:</dt>
                      <dd className="text-slate-800 font-semibold">{reg.gesCoverage}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 font-medium">Marco Normativo del Producto:</dt>
                      <dd className="text-slate-700">{reg.legalBasis}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 font-medium">Fuente Oficial y Fecha de Consulta:</dt>
                      <dd className="text-slate-700">
                        {reg.isVerified ? `${reg.sourceLabel} · Consulta: ${reg.verifiedAt}` : 'Por verificar'}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Verification Notice Callout */}
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 flex items-start gap-3">
                <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed">
                  <p className="font-bold text-amber-950">
                    Material educativo independiente · No oficial — Verificación obligatoria por producto
                  </p>
                  <p className="text-amber-900 mt-0.5">
                    {reg.isVerified
                      ? `Producto verificado con fuente directa (${reg.sourceLabel}) consultada el ${reg.verifiedAt}. Confirme igualmente la vigencia actual en el portal del ISP.`
                      : 'Los registros sanitarios, marcas comerciales, condiciones de venta, cobertura GES y bioequivalencia figuran como «Por verificar» al no contar con fuente oficial directa y fecha de consulta registradas para este producto. Consulte siempre las fuentes oficiales vigentes en ISP (ispch.cl), MINSAL (minsal.cl) y BCN (bcn.cl).'}
                  </p>
                </div>
              </div>

              {sheet.clinicalReferenceSources && sheet.clinicalReferenceSources.length > 0 && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                  <h4 className="font-bold text-slate-800 uppercase tracking-wider text-2xs">
                    Fuentes Clínicas y Alertas Oficiales Consultadas (Material Educativo)
                  </h4>
                  <ul className="space-y-1 text-slate-700">
                    {sheet.clinicalReferenceSources.map((src, idx) => (
                      <li key={idx} className="leading-relaxed">
                        <strong>{src.name}:</strong>{' '}
                        <span className="font-mono text-teal-800 break-all">{src.url}</span>{' '}
                        <span className="text-slate-500">(Consulta: {src.consultedAt})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: ALMACENAMIENTO (NORMA TÉCNICA 147 ISP) */}
          {activeSubTab === 'almacenamiento' && (
            <div className="space-y-4 animate-fade-in">
              <div className={`p-5 rounded-2xl border ${sheet.storageConditions.isColdChain ? 'bg-sky-50/70 border-sky-300' : 'bg-emerald-50/60 border-emerald-300'}`}>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className={`p-2 rounded-xl ${sheet.storageConditions.isColdChain ? 'bg-sky-600 text-white' : 'bg-emerald-600 text-white'}`}>
                      <ThermometerSnowflake className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">
                        Condiciones Referenciales de Almacenamiento y Conservación
                      </h4>
                      <p className="text-xs text-slate-600">
                        Norma Técnica N° 147 de Buenas Prácticas de Almacenamiento y Transporte (ISP Chile)
                      </p>
                    </div>
                  </div>

                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${sheet.storageConditions.isColdChain ? 'bg-sky-200 text-sky-900' : 'bg-emerald-200 text-emerald-900'}`}>
                    {sheet.storageConditions.isColdChain ? 'Termolábil: 2°C a 8°C' : 'Temperatura < 25°C'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1">
                    <span className="font-bold text-slate-700 block">Rango Térmico Estricto:</span>
                    <p className="font-mono text-sm font-extrabold text-slate-900">{sheet.storageConditions.temperature}</p>
                    <p className="text-slate-500 text-2xs">
                      {sheet.storageConditions.isColdChain ? 'Exige refrigerador calificado con termorregistro continuo (D.S. 466).' : 'Almacenar en lugar fresco, seco y ventilado.'}
                    </p>
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1">
                    <span className="font-bold text-slate-700 block">Sensibilidad Fotolumínica:</span>
                    <p className="font-semibold text-slate-900">
                      {sheet.storageConditions.lightProtection ? 'Fotosensible: Proteger de luz solar directa' : 'Estable a la luz ambiental'}
                    </p>
                    <p className="text-slate-500 text-2xs">
                      {sheet.storageConditions.lightProtection ? 'Conservar siempre en su caja secundaria original o alvéolos opacos.' : 'Conservar en envase sellado de fábrica.'}
                    </p>
                  </div>
                </div>

                <div className="mt-4 p-3 rounded-xl bg-white border border-slate-200 text-xs space-y-1">
                  <span className="font-bold text-slate-800">Referencia de Conservación (NT 147):</span>
                  <p className="text-slate-700 leading-relaxed">{sheet.storageConditions.ispStandardNote}</p>
                </div>

                <div className="mt-3 p-3 rounded-xl bg-amber-50/90 border border-amber-200 text-amber-950 text-xs">
                  <span className="font-bold block mb-1">Protocolo de Contingencia ante Excursión Térmica:</span>
                  <p className="text-2xs leading-relaxed">
                    Si se registra una temperatura fuera del rango autorizado (quiebre de cadena de frío o calor excesivo), se debe aislar de inmediato el lote en área de cuarentena, registrar la duración del desvío y solicitar la evaluación del Químico Farmacéutico Director Técnico antes de cualquier dispensación.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: RIESGOS Y RAM ISP */}
          {activeSubTab === 'riesgos' && (
            <div className="space-y-4 animate-fade-in">
              {/* Pregnancy & Lactation Risk */}
              <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-200">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-purple-900 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-purple-700" /> Riesgo Materno-Fetal (Embarazo y Lactancia)
                  </h4>
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-purple-200 text-purple-950 border border-purple-300">
                    Categoría de Riesgo (Ref.): {sheet.pregnancyLactation.fdaCategory}
                  </span>
                </div>
                <p className="text-xs text-purple-950 leading-relaxed font-medium">
                  {sheet.pregnancyLactation.summary}
                </p>
              </div>

              {/* Contraindications */}
              <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-rose-900 mb-2.5 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-600" /> Contraindicaciones Absolutas y Factores de Alto Riesgo
                </h4>
                <ul className="space-y-1.5 text-xs text-rose-950">
                  {sheet.contraindications.map((contra, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-white/80 p-2 rounded-lg border border-rose-200">
                      <span className="text-rose-600 font-bold shrink-0">✕</span>
                      <span>{contra}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Adverse Reactions RAM & RED-RAM */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-teal-600" /> Farmacovigilancia y Reacciones Adversas (RED-RAM ISP)
                  </h4>
                  <span className="text-2xs font-mono text-slate-500">Notificación Obligatoria D.S. N° 3/2010 Art. 217 / NGT N° 140 ISP</span>
                </div>
                <div className="space-y-2">
                  {sheet.adverseReactionsRAM.map((ram, idx) => (
                    <div
                      key={idx}
                      className={`p-2.5 rounded-lg border text-xs flex items-start gap-2.5 ${
                        ram.frequency.includes('Grave') || ram.frequency.includes('RED-RAM')
                          ? 'bg-rose-50 border-rose-300 text-rose-950 font-medium'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <span className={`px-2 py-0.5 rounded-md font-bold text-2xs uppercase shrink-0 ${
                        ram.frequency.includes('Grave') ? 'bg-rose-600 text-white' : 'bg-slate-200 text-slate-800'
                      }`}>
                        {ram.frequency}
                      </span>
                      <span className="leading-relaxed">{ram.description}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: INDICACIONES & POSOLOGÍA */}
          {activeSubTab === 'posology' && (
            <div className="space-y-4 animate-fade-in">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Indicaciones Terapéuticas Referenciales (Verificar en Folleto ISP)
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {sheet.therapeuticIndications.map((ind, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-teal-600 font-bold">•</span>
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-teal-50/50 border border-teal-200">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-teal-900 mb-2 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-teal-700" /> Posología en Adultos
                  </h4>
                  <p className="text-xs text-teal-950 leading-relaxed font-medium">
                    {sheet.posologyAdult}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-200">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-blue-900 mb-2 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-blue-700" /> Posología y Consideraciones en Pediatría
                  </h4>
                  <p className="text-xs text-blue-950 leading-relaxed">
                    {sheet.posologyPediatric}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: INTERACCIONES */}
          {activeSubTab === 'interactions' && (
            <div className="space-y-4 animate-fade-in">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600" /> Interacciones Medicamentosas Críticas de Mostrador
                </h4>

                {sheet.criticalInteractions.length === 0 ? (
                  <p className="text-xs text-slate-500 italic">No se registran interacciones críticas mayores catalogadas.</p>
                ) : (
                  <div className="space-y-3">
                    {sheet.criticalInteractions.map((inter, idx) => (
                      <div key={idx} className="p-3 bg-white rounded-lg border border-slate-200 shadow-2xs space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs text-slate-900">
                            Con: {inter.drug}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-2xs font-bold ${
                            inter.severity === 'Alta' ? 'bg-rose-100 text-rose-800 border border-rose-300' : 'bg-amber-100 text-amber-800 border border-amber-300'
                          }`}>
                            Severidad {inter.severity}
                          </span>
                        </div>
                        <p className="text-xs text-slate-700">
                          <strong>Efecto clínico: </strong>{inter.clinicalEffect}
                        </p>
                        <p className="text-xs text-teal-900 font-medium bg-teal-50/60 p-2 rounded-md border border-teal-100">
                          <strong>Conducta recomendada para el TENS: </strong>{inter.recommendation}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 6: GUÍA TENS MOSTRADOR */}
          {activeSubTab === 'tens' && (
            <div className="space-y-4 animate-fade-in">
              <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-teal-900 mb-2.5 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-teal-700" /> Responsabilidades del TENS en Mostrador (BPD & D.S. 466)
                </h4>
                <ul className="space-y-2 text-xs text-teal-950">
                  {sheet.tensDispensingRole.map((role, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-white/80 p-2.5 rounded-lg border border-teal-100">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed font-medium">{role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* TAB 7: VISTA PREVIA A4 (PDF PARA IMPRIMIR) */}
          {activeSubTab === 'pdf-preview' && (
            <div className="space-y-4 animate-fade-in">
              {/* PDF Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-slate-900 text-white rounded-xl">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-teal-300" />
                  <span className="text-xs font-bold">Vista Previa A4 · Material educativo independiente · No oficial</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleDownloadPDF}
                    disabled={isPdfGenerating}
                    className="px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5 text-slate-950" />
                    <span>{isPdfGenerating ? 'Generando...' : 'Descargar Archivo .PDF'}</span>
                  </button>
                  <button
                    onClick={handlePrint}
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer border border-white/20"
                  >
                    <Printer className="w-3.5 h-3.5 text-teal-300" />
                    <span>Imprimir Ficha (A4)</span>
                  </button>
                </div>
              </div>

              {/* Paper Sheet Preview Container */}
              <div className="bg-slate-100 p-4 sm:p-6 rounded-2xl border border-slate-300 overflow-x-auto flex justify-center">
                <div className="bg-white max-w-3xl w-full p-6 sm:p-8 rounded-lg shadow-lg border border-slate-300 text-slate-900 space-y-4 font-sans text-xs">
                  {/* Paper Header */}
                  <div className="bg-slate-900 text-white p-4 rounded-t-lg border-b-4 border-teal-600 flex justify-between items-start gap-4">
                    <div>
                      <div className="text-3xs font-bold tracking-widest uppercase text-amber-300">
                        Material educativo independiente · No oficial
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                        FICHA EDUCATIVA DE MEDICAMENTO (USO FORMATIVO)
                      </h3>
                      <p className="text-2xs text-slate-300">
                        Referencia de estudio · No emitida por ISP ni MINSAL · Verificar datos en fuente oficial vigente
                      </p>
                    </div>
                    <div className="text-right text-2xs text-slate-300 font-mono shrink-0">
                      <div>Documento no oficial</div>
                      <div>Reg. ISP: {reg.ispRegistration}</div>
                      <div>Emisión: {new Date().toLocaleDateString('es-CL')}</div>
                    </div>
                  </div>

                  {/* Badges strip */}
                  <div className="flex flex-wrap gap-2 text-2xs font-bold">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 border border-slate-300">
                      Condición de Venta: {reg.saleCondition}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 border border-slate-300">
                      Bioequivalencia: {reg.bioequivalence}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-900 border border-blue-300">
                      Cobertura GES: {reg.gesCoverage}
                    </span>
                    {sheet.storageConditions.isColdChain && (
                      <span className="px-2 py-0.5 rounded-md bg-sky-100 text-sky-900 border border-sky-300">
                        ❄ CADENA DE FRÍO (2°C - 8°C)
                      </span>
                    )}
                  </div>

                  {/* Drug Identity Box */}
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1">
                    <div className="text-lg font-black text-slate-950">{sheet.dci}</div>
                    <div className="grid grid-cols-2 gap-2 text-2xs">
                      <div><strong>Código ATC:</strong> {sheet.atcCode}</div>
                      <div><strong>Reg. ISP:</strong> {reg.ispRegistration}</div>
                      <div><strong>Clase:</strong> {sheet.pharmacologicalClass}</div>
                      <div><strong>Marco Normativo:</strong> {reg.legalBasis}</div>
                      <div className="col-span-2"><strong>Marcas comerciales:</strong> {reg.tradeNames}</div>
                      <div><strong>Fuente Oficial:</strong> {reg.sourceLabel}</div>
                      <div><strong>Fecha de Consulta:</strong> {reg.verifiedAt}</div>
                      {sheet.clinicalReferenceSources && sheet.clinicalReferenceSources.length > 0 && (
                        <div className="col-span-2 pt-1 border-t border-slate-200 mt-1">
                          <strong>Fuentes Clínicas Consultadas (Educativo):</strong>{' '}
                          {sheet.clinicalReferenceSources
                            .map((s) => `${s.name} (${s.url} · ${s.consultedAt})`)
                            .join(' | ')}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Section 1: Almacenamiento */}
                  <div className="space-y-1">
                    <div className="font-bold text-xs uppercase tracking-wide text-slate-900 border-b border-teal-600 pb-0.5">
                      1. Condiciones de Almacenamiento (Referencia Norma Técnica N° 147)
                    </div>
                    <div className={`p-2.5 rounded-md border text-2xs space-y-0.5 ${sheet.storageConditions.isColdChain ? 'bg-sky-50 border-sky-200 text-sky-950' : 'bg-emerald-50 border-emerald-200 text-emerald-950'}`}>
                      <div><strong>• Rango Térmico:</strong> {sheet.storageConditions.temperature}</div>
                      <div><strong>• Fotosensibilidad:</strong> {sheet.storageConditions.lightProtection ? 'Fotosensible. Mantener en caja secundaria protegida de luz directa.' : 'Conservación estándar protegido de la humedad.'}</div>
                      <div><strong>• Nota Técnica Referencial:</strong> {sheet.storageConditions.ispStandardNote}</div>
                    </div>
                  </div>

                  {/* Section 2: Riesgos */}
                  <div className="space-y-1">
                    <div className="font-bold text-xs uppercase tracking-wide text-slate-900 border-b border-teal-600 pb-0.5">
                      2. Riesgos Sanitarios, Contraindicaciones y Farmacovigilancia
                    </div>
                    {sheet.blackBoxWarning && (
                      <div className="p-2 rounded-md bg-rose-50 border border-rose-300 text-rose-900 text-2xs font-semibold">
                        ⚠ ADVERTENCIA DE SEGURIDAD (REFERENCIAL): {sheet.blackBoxWarning}
                      </div>
                    )}
                    <div className="text-2xs space-y-0.5">
                      <div><strong>• Contraindicaciones Referenciales:</strong> {sheet.contraindications.join('; ')}</div>
                      <div><strong>• Embarazo y Lactancia (Cat.: {sheet.pregnancyLactation.fdaCategory}):</strong> {sheet.pregnancyLactation.summary}</div>
                    </div>
                  </div>

                  {/* Section 3: Interacciones */}
                  {sheet.criticalInteractions.length > 0 && (
                    <div className="space-y-1">
                      <div className="font-bold text-xs uppercase tracking-wide text-slate-900 border-b border-teal-600 pb-0.5">
                        3. Interacciones Medicamentosas Críticas (Referencia)
                      </div>
                      <div className="text-2xs space-y-1">
                        {sheet.criticalInteractions.map((i, idx) => (
                          <div key={idx} className="p-1.5 rounded-md bg-slate-50 border border-slate-200 flex justify-between gap-2">
                            <div>
                              <strong>{i.drug}:</strong> {i.clinicalEffect}
                            </div>
                            <span className="font-bold text-rose-700 shrink-0">Severidad {i.severity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Section 4: Posología */}
                  <div className="space-y-1">
                    <div className="font-bold text-xs uppercase tracking-wide text-slate-900 border-b border-teal-600 pb-0.5">
                      4. Pautas Posológicas Referenciales (Verificar en Folleto ISP)
                    </div>
                    <div className="text-2xs space-y-0.5">
                      <div><strong>• Adultos:</strong> {sheet.posologyAdult}</div>
                      <div><strong>• Pediatría:</strong> {sheet.posologyPediatric}</div>
                    </div>
                  </div>

                  {/* Educational Verification Disclaimer (replaces official signatures) */}
                  <div className="mt-4 p-3 rounded-lg bg-amber-50 border border-amber-300 text-amber-950 text-3xs leading-relaxed">
                    <strong>Material educativo independiente · No oficial:</strong> Este documento es una síntesis docente y no es emitido por el ISP, MINSAL ni por un establecimiento sanitario. Los registros sanitarios, marcas comerciales, condiciones de venta, cobertura GES y bioequivalencia requieren verificación por producto en las fuentes oficiales vigentes (<strong>ispch.cl</strong>, <strong>minsal.cl</strong> y <strong>bcn.cl</strong>).
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className="bg-slate-50 border-t border-slate-200 px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 print:hidden">
          <div className="text-2xs text-slate-500 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-slate-400" />
            <span>Material educativo independiente · No oficial. Verificar registros y datos regulatorios en ISP / MINSAL / BCN.</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleDownloadPDF}
              disabled={isPdfGenerating}
              className="flex-1 sm:flex-none px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 active:bg-teal-900 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50"
              title="Descarga directa del PDF educativo en tamaño A4 (material independiente no oficial)"
            >
              <FileDown className="w-4 h-4 text-teal-200" />
              <span>{isPdfGenerating ? 'Generando PDF...' : 'Descargar Ficha en PDF'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3.5 py-2 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
              title="Abrir diálogo de impresión directa o Guardar como PDF del navegador"
            >
              <Printer className="w-4 h-4 text-slate-600" />
              <span>Imprimir Ficha (A4)</span>
            </button>

            {SHOW_PRECEPTOR_IA && onAskPreceptor && (
              <button
                onClick={() => {
                  onClose();
                  onAskPreceptor(sheet.dci);
                }}
                className="px-3.5 py-2 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                <span className="hidden sm:inline">Preceptor IA</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition-colors cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
