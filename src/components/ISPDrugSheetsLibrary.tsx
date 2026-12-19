import React, { useState, useMemo, useRef } from 'react';
import {
  ISPDrugSheet,
  getDrugSheetRegulatoryDisplay,
  isProductRegulatoryVerified,
  normalizeDrugSheetRegulatoryTraceability,
} from '../types/ispDrugSheet';
import { ISP_ESSENTIAL_DRUGS } from '../data/ispEssentialDrugs';
import { ISPDrugDetailModal } from './ISPDrugDetailModal';
import {
  Search,
  Sparkles,
  AlertTriangle,
  ThermometerSnowflake,
  Info,
  CheckCircle2,
  BookOpen,
  Crown,
  FileDown,
  Printer,
  PauseCircle,
  ExternalLink,
  ChevronRight,
  FileText,
} from 'lucide-react';
import { generateDrugSheetPDF, printDrugSheetOfficial } from '../utils/ispDrugPdfGenerator';
import { useSubscription } from '../context/SubscriptionContext';
import { SHOW_PRECEPTOR_IA } from '../config/featureFlags';

interface ISPDrugSheetsLibraryProps {
  onAskPreceptor?: (drugName: string) => void;
}

export const ISPDrugSheetsLibrary: React.FC<ISPDrugSheetsLibraryProps> = ({
  onAskPreceptor,
}) => {
  const { isSubscribed, isMasterAdmin, openSubscriptionModal } = useSubscription();

  // Solo conservar fichas personalizadas que cuenten con verificación oficial directa y fecha de consulta
  const [customSheets] = useState<ISPDrugSheet[]>(() => {
    try {
      const saved = localStorage.getItem('pharmatech_isp_custom_sheets');
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed)
        ? parsed
            .filter((s: ISPDrugSheet) => isProductRegulatoryVerified(s))
            .map((s: ISPDrugSheet) => normalizeDrugSheetRegulatoryTraceability(s))
        : [];
    } catch {
      return [];
    }
  });

  // Active filter state
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedFilter, setSelectedFilter] = useState<
    'all' | 'VD' | 'R' | 'RR' | 'RR-CS' | 'cold-chain' | 'bioequivalent' | 'ges' | 'ai-generated'
  >('all');

  // Modal inspection state
  const [selectedSheet, setSelectedSheet] = useState<ISPDrugSheet | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // AI Generator state (paused until connected to official per-product sources)
  const [aiDrugInput, setAiDrugInput] = useState<string>('');
  const [generatorError, setGeneratorError] = useState<string | null>(null);
  const [generatorSuccess, setGeneratorSuccess] = useState<string | null>(null);

  // PDF download feedback state
  const [generatingPdfId, setGeneratingPdfId] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const catalogListRef = useRef<HTMLDivElement | null>(null);

  const handleDownloadCardPdf = (sheet: ISPDrugSheet) => {
    setGeneratingPdfId(sheet.id);
    try {
      generateDrugSheetPDF(sheet);
    } finally {
      setTimeout(() => setGeneratingPdfId(null), 800);
    }
  };

  // Merge pre-seeded and verified custom sheets
  const allSheets: ISPDrugSheet[] = useMemo(() => {
    const map = new Map<string, ISPDrugSheet>();
    ISP_ESSENTIAL_DRUGS.forEach((item) => map.set(item.id, item));
    customSheets.forEach((item) => map.set(item.id, item));
    return Array.from(map.values());
  }, [customSheets]);

  // Filtered sheets
  const filteredSheets = useMemo(() => {
    return allSheets.filter((sheet) => {
      const isVerified = isProductRegulatoryVerified(sheet);
      const q = searchTerm.toLowerCase().trim();
      const matchesSearch =
        !q ||
        sheet.dci.toLowerCase().includes(q) ||
        (isVerified && sheet.tradeNamesChile.some((name) => name.toLowerCase().includes(q))) ||
        sheet.pharmacologicalClass.toLowerCase().includes(q) ||
        sheet.atcCode.toLowerCase().includes(q) ||
        sheet.therapeuticIndications.some((ind) => ind.toLowerCase().includes(q));

      if (!matchesSearch) return false;

      if (selectedFilter === 'VD') {
        return isVerified && sheet.saleCondition === 'Venta Directa (VD)';
      }
      if (selectedFilter === 'R') {
        return isVerified && sheet.saleCondition === 'Receta Médica Simple (R)';
      }
      if (selectedFilter === 'RR') {
        return isVerified && sheet.saleCondition === 'Receta Médica Retenida (RR)';
      }
      if (selectedFilter === 'RR-CS') {
        return (
          isVerified &&
          (sheet.saleCondition === 'Receta Médica Retenida con Control de Saldo (RR-CS)' ||
            sheet.saleCondition === 'Receta Cheque (RCh)')
        );
      }
      if (selectedFilter === 'cold-chain') {
        return sheet.storageConditions.isColdChain;
      }
      if (selectedFilter === 'bioequivalent') {
        return isVerified && sheet.isBioequivalent;
      }
      if (selectedFilter === 'ges') {
        return isVerified && sheet.isGesAuge;
      }
      if (selectedFilter === 'ai-generated') {
        return sheet.generatedByAI === true;
      }

      return true;
    });
  }, [allSheets, searchTerm, selectedFilter]);

  // Automatic generation is paused until official per-product sources are integrated
  const handleGenerateSheet = async () => {
    setGeneratorSuccess(null);
    setGeneratorError(
      'Generación automática pausada: no se fabrican ni guardan fichas técnicas sin conexión a fuentes oficiales verificables por producto (ISP / MINSAL / BCN).'
    );
  };

  const getConditionColor = (condition: string) => {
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
    <div className="space-y-6 animate-fade-in">
      {/* Mobile 2-Card Entry (celular-3.png — Teléfono 1: Biblioteca) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:hidden">
        <button
          type="button"
          onClick={() => catalogListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          className="bg-white rounded-2xl border border-[#cde6ea] p-4 flex items-center gap-3.5 text-left hover:border-[#7cd0db] transition-colors cursor-pointer shadow-2xs"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#eef6fa] border border-[#cde6ea] flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6 text-[#08203e]" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="block text-base font-bold text-[#08203e] font-display">Fichas ISP</span>
            <span className="block text-xs text-[#355070]">{allSheets.length} fichas educativas de referencia</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#0e9aa7] shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => {
            searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => searchInputRef.current?.focus(), 200);
          }}
          className="bg-white rounded-2xl border border-[#cde6ea] p-4 flex items-center gap-3.5 text-left hover:border-[#7cd0db] transition-colors cursor-pointer shadow-2xs"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#eef6fa] border border-[#cde6ea] flex items-center justify-center shrink-0">
            <Search className="w-6 h-6 text-[#08203e]" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="block text-base font-bold text-[#08203e] font-display">Buscar una ficha</span>
            <span className="block text-xs text-[#355070]">Por DCI, código ATC o familia</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#0e9aa7] shrink-0" />
        </button>
      </div>

      {/* Canva Card 01 Header (computador-3.png) */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#cde6ea] shadow-2xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#071e46] text-white font-display font-bold text-sm shrink-0">
                01
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-[#08203e]">
                Biblioteca · Fichas de medicamentos
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#355070] leading-relaxed">
              Catálogo docente de referencia para formación en farmacia. No constituye un catálogo oficial ni exhaustivo del ISP:
              los registros sanitarios, marcas comerciales, condiciones de venta, cobertura GES y bioequivalencia se presentan con fines formativos
              y requieren verificación por producto en fuentes oficiales vigentes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-semibold bg-amber-50 text-amber-900 border border-amber-200">
              <Info className="w-3.5 h-3.5 text-amber-700 shrink-0" />
              <span>Material educativo · No oficial</span>
            </span>
            <a
              href="https://www.ispch.cl"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0e9aa7] hover:bg-[#0b8591] text-white font-bold text-xs transition-colors"
            >
              <span>ISP Chile (ispch.cl)</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>

        {/* Dark-Navy Search Bar matching computador-3.png Card 01 */}
        <div className="relative">
          <input
            ref={searchInputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar una ficha ISP (DCI, código ATC, familia o indicación)..."
            aria-label="Buscar una ficha ISP"
            className="w-full pl-5 pr-12 py-3.5 text-sm rounded-2xl bg-[#071e46] text-white placeholder:text-slate-300 border border-[#071e46] focus:outline-hidden focus:ring-2 focus:ring-[#22b8cf] transition-all"
          />
          {searchTerm ? (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white text-sm font-bold cursor-pointer"
            >
              ✕
            </button>
          ) : (
            <Search className="w-5 h-5 text-[#22b8cf] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#355070]">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#0e9aa7] shrink-0" />
            <span>{allSheets.length} fichas educativas · D.S. 466 · D.S. 404/405 · NT 147</span>
          </span>
          <span className="font-medium text-[#08203e]">
            Consulta siempre el folleto oficial del medicamento.
          </span>
        </div>
      </div>

      {/* AI Sheet Generator Section (Paused) */}
      <div className="bg-white rounded-2xl border border-amber-200 shadow-sm p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-amber-50 text-amber-700">
                <PauseCircle className="w-4 h-4" />
              </span>
              <h3 className="font-bold text-slate-900 text-base">
                Generador Automático de Fichas Técnicas (Pausado)
              </h3>
            </div>
            <p className="text-xs text-slate-600">
              Esta función permanece pausada mientras el proyecto no cuente con conexión verificable a registros oficiales por producto del ISP. No se generan ni guardan fichas con registros sanitarios o bioequivalencia asumida.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
            {isMasterAdmin ? (
              <span className="text-2xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1 shadow-2xs">
                <Crown className="w-3 h-3 text-amber-600" />
                <span>Máster Fundador</span>
              </span>
            ) : isSubscribed ? (
              <span className="text-2xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1 shadow-2xs">
                <span>Pro Mensual Activo</span>
              </span>
            ) : (
              <button
                onClick={() => openSubscriptionModal('Acceso completo al entorno formativo PharmaTech Pro')}
                className="text-2xs font-bold px-2.5 py-1 rounded-full bg-linear-to-r from-teal-600 to-teal-700 text-white flex items-center gap-1 shadow-2xs hover:shadow-xs cursor-pointer transition-all"
              >
                <Crown className="w-3 h-3 text-amber-300" />
                <span>Mejorar a Pro</span>
              </button>
            )}
            <div className="text-2xs font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-300 flex items-center gap-1">
              <PauseCircle className="w-3 h-3 text-amber-700" />
              <span>Generación pausada</span>
            </div>
          </div>
        </div>

        {/* Input Bar (Paused) */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <input
              type="text"
              value={aiDrugInput}
              onChange={(e) => setAiDrugInput(e.target.value)}
              placeholder="Generación automática pausada hasta integrar fuentes oficiales verificables por producto"
              className="w-full pl-3.5 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-100 text-slate-500 cursor-not-allowed"
              disabled
            />
          </div>

          <button
            type="button"
            onClick={() => handleGenerateSheet()}
            disabled
            className="px-5 py-2.5 rounded-xl bg-slate-200 text-slate-500 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shrink-0 cursor-not-allowed"
          >
            <PauseCircle className="w-4 h-4" />
            <span>Generación pausada</span>
          </button>
        </div>

        {/* Explanatory Notice */}
        <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-amber-950 text-xs flex items-start gap-2">
          <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <span>
            Puedes explorar las {allSheets.length} fichas educativas del catálogo inferior y validar cualquier dato regulatorio o de bioequivalencia directamente en el portal oficial del{' '}
            <a
              href="https://www.ispch.cl"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline text-teal-900 hover:text-teal-700 inline-flex items-center gap-1"
            >
              <span>Instituto de Salud Pública (ispch.cl)</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            .
          </span>
        </div>

        {/* Status / Error / Success Messages */}
        {generatorError && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2 animate-fade-in">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{generatorError}</span>
          </div>
        )}

        {generatorSuccess && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center justify-between gap-2 animate-fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{generatorSuccess}</span>
            </div>
            <button
              onClick={() => setGeneratorSuccess(null)}
              className="text-2xs font-semibold text-emerald-900 hover:underline cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        )}
      </div>

      {/* Filters & Counter Bar */}
      <div ref={catalogListRef} className="space-y-3 scroll-mt-20">
        <div className="flex items-center justify-between gap-2 text-xs text-[#355070] font-medium">
          <span>Filtros de referencia educativa</span>
          <span className="font-mono text-[#08203e]">
            Mostrando {filteredSheets.length} de {allSheets.length} medicamentos
          </span>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              selectedFilter === 'all'
                ? 'bg-slate-900 text-white shadow-2xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Todos ({allSheets.length})
          </button>
          <button
            onClick={() => setSelectedFilter('VD')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              selectedFilter === 'VD'
                ? 'bg-emerald-700 text-white shadow-2xs'
                : 'bg-white text-emerald-800 border border-emerald-200 hover:bg-emerald-50'
            }`}
          >
            🟢 Venta Directa (Por verificar)
          </button>
          <button
            onClick={() => setSelectedFilter('R')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              selectedFilter === 'R'
                ? 'bg-blue-700 text-white shadow-2xs'
                : 'bg-white text-blue-800 border border-blue-200 hover:bg-blue-50'
            }`}
          >
            🔵 Receta Simple (Por verificar)
          </button>
          <button
            onClick={() => setSelectedFilter('RR')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              selectedFilter === 'RR'
                ? 'bg-amber-600 text-white shadow-2xs'
                : 'bg-white text-amber-800 border border-amber-200 hover:bg-amber-50'
            }`}
          >
            🟠 Receta Retenida (Por verificar)
          </button>
          <button
            onClick={() => setSelectedFilter('RR-CS')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              selectedFilter === 'RR-CS'
                ? 'bg-purple-700 text-white shadow-2xs'
                : 'bg-white text-purple-800 border border-purple-200 hover:bg-purple-50'
            }`}
          >
            🟣 Controlados D.S. 404/405 (Por verificar)
          </button>
          <button
            onClick={() => setSelectedFilter('cold-chain')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              selectedFilter === 'cold-chain'
                ? 'bg-sky-700 text-white shadow-2xs'
                : 'bg-white text-sky-800 border border-sky-200 hover:bg-sky-50'
            }`}
          >
            ❄️ Cadena de Frío (NT 147)
          </button>
          <button
            onClick={() => setSelectedFilter('bioequivalent')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              selectedFilter === 'bioequivalent'
                ? 'bg-amber-500 text-slate-950 font-black shadow-2xs'
                : 'bg-white text-amber-800 border border-amber-300 hover:bg-amber-50'
            }`}
          >
            ⚖️ Bioequivalencia (Por verificar)
          </button>
          <button
            onClick={() => setSelectedFilter('ges')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              selectedFilter === 'ges'
                ? 'bg-teal-700 text-white shadow-2xs'
                : 'bg-white text-teal-800 border border-teal-200 hover:bg-teal-50'
            }`}
          >
            🏥 Cobertura GES (Por verificar)
          </button>
          {customSheets.length > 0 && (
            <button
              onClick={() => setSelectedFilter('ai-generated')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedFilter === 'ai-generated'
                  ? 'bg-violet-700 text-white shadow-2xs'
                  : 'bg-white text-violet-800 border border-violet-200 hover:bg-violet-50'
              }`}
            >
              ✨ Generadas por IA ({customSheets.length})
            </button>
          )}
        </div>
      </div>

      {/* Quick PDF Export Banner (light Canva turquoise card) */}
      <div className="bg-[#eef9fb] rounded-2xl p-4 sm:p-5 text-[#08203e] border border-[#7cd0db] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-white border border-[#cde6ea] flex items-center justify-center text-[#0e9aa7] shrink-0">
            <FileDown className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-sm sm:text-base text-[#08203e] font-display">
                Fichas Educativas en Formato PDF Listas para Imprimir
              </span>
              <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-amber-100 text-amber-950 border border-amber-200">
                Material educativo independiente · No oficial
              </span>
            </div>
            <p className="text-xs text-[#355070] mt-1 max-w-2xl leading-relaxed">
              Descarga o imprime la ficha educativa en formato A4 con orientación sanitaria referencial (D.S. 466, D.S. 405, Norma Técnica 147 y farmacovigilancia). Los datos regulatorios requieren verificación en la fuente oficial vigente del ISP.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-start md:self-auto">
          {filteredSheets.length > 0 && (
            <button
              onClick={() => handleDownloadCardPdf(filteredSheets[0])}
              disabled={generatingPdfId === filteredSheets[0].id}
              className="px-4 py-2 rounded-xl bg-[#0e9aa7] hover:bg-[#0b8591] text-white font-bold text-xs flex items-center gap-2 shadow-2xs transition-colors cursor-pointer disabled:opacity-50"
              title={`Generar y descargar PDF educativo de ${filteredSheets[0].dci}`}
            >
              <FileDown className="w-4 h-4 text-white" />
              <span>
                {generatingPdfId === filteredSheets[0].id ? 'Generando PDF...' : `PDF Educativo: ${filteredSheets[0].dci.split(' ')[0]}`}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Grid of Drug Cards */}
      {filteredSheets.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
            <Search className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-slate-900 text-base">
              {selectedFilter === 'VD' ||
              selectedFilter === 'R' ||
              selectedFilter === 'RR' ||
              selectedFilter === 'RR-CS' ||
              selectedFilter === 'bioequivalent' ||
              selectedFilter === 'ges'
                ? 'Sin registros con verificación oficial directa para este filtro'
                : 'No se encontraron medicamentos con los filtros actuales'}
            </h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              {selectedFilter === 'VD' ||
              selectedFilter === 'R' ||
              selectedFilter === 'RR' ||
              selectedFilter === 'RR-CS' ||
              selectedFilter === 'bioequivalent' ||
              selectedFilter === 'ges'
                ? 'En este material educativo independiente, la condición de venta, el registro ISP, las marcas, la cobertura GES y la bioequivalencia figuran como «Por verificar» mientras cada producto no cuente con fuente oficial directa y fecha de consulta registradas (ispch.cl / minsal.cl / bcn.cl).'
                : 'Intenta con otro término de búsqueda en el catálogo educativo curado. La generación automática está pausada hasta contar con respaldo oficial por producto.'}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSheets.map((sheet) => {
            const reg = getDrugSheetRegulatoryDisplay(sheet);
            return (
            <div
              key={sheet.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group"
            >
              {/* Card Header */}
              <div className="p-5 pb-4 space-y-3">
                {/* Badges Strip */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`px-2 py-0.5 rounded-md text-3xs font-bold border ${
                      reg.isVerified
                        ? getConditionColor(sheet.saleCondition)
                        : 'bg-slate-100 text-slate-700 border-slate-300'
                    }`}
                  >
                    Condición de venta: {reg.saleCondition}
                  </span>

                  <span className="px-2 py-0.5 rounded-md text-3xs font-bold bg-slate-100 text-slate-700 border border-slate-300">
                    Bioequivalencia: {reg.bioequivalence}
                  </span>

                  <span className="px-1.5 py-0.5 rounded-md text-3xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                    Cobertura GES: {reg.gesCoverage}
                  </span>

                  {sheet.storageConditions.isColdChain && (
                    <span className="px-1.5 py-0.5 rounded-md text-3xs font-semibold bg-sky-50 text-sky-700 border border-sky-200 flex items-center gap-1">
                      <ThermometerSnowflake className="w-3 h-3 text-sky-600" /> 2-8°C
                    </span>
                  )}

                  {sheet.generatedByAI && (
                    <span className="px-1.5 py-0.5 rounded-md text-3xs font-semibold bg-violet-50 text-violet-700 border border-violet-200 flex items-center gap-0.5">
                      <Sparkles className="w-2.5 h-2.5 text-violet-600" /> IA
                    </span>
                  )}
                </div>

                {/* Drug Name & ATC */}
                <div>
                  <h3 className="font-bold text-slate-900 text-lg group-hover:text-teal-800 transition-colors">
                    {sheet.dci}
                  </h3>
                  <p className="text-2xs text-slate-500 font-mono mt-0.5">
                    ATC: {sheet.atcCode} · Reg. ISP: {reg.ispRegistration}
                  </p>
                  <p className="text-xs text-teal-900 font-medium mt-1">
                    {sheet.pharmacologicalClass}
                  </p>
                </div>

                {/* Traceability & Brands */}
                <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-100 text-2xs space-y-1">
                  <div>
                    <span className="font-semibold text-slate-600">Marcas comerciales: </span>
                    <span className="text-slate-800">{reg.tradeNames}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-600">Fuente y fecha de consulta: </span>
                    <span className="text-slate-700">
                      {reg.isVerified ? `${reg.sourceLabel} · ${reg.verifiedAt}` : 'Por verificar'}
                    </span>
                  </div>
                </div>

                {/* Summary Pearl */}
                <p className="text-xs text-slate-600 line-clamp-2 italic leading-relaxed">
                  "{sheet.summaryPearl}"
                </p>

                {/* Quick Points */}
                <div className="space-y-1.5 pt-1 text-2xs text-slate-700">
                  <div className="flex items-start gap-1.5">
                    <span className="font-semibold text-slate-800 shrink-0">Adultos:</span>
                    <span className="line-clamp-1 text-slate-600">{sheet.posologyAdult}</span>
                  </div>
                  {sheet.criticalInteractions.length > 0 && (
                    <div className="flex items-start gap-1.5">
                      <span className="font-semibold text-rose-700 shrink-0">Interacción:</span>
                      <span className="line-clamp-1 text-rose-800">
                        Con {sheet.criticalInteractions[0].drug} ({sheet.criticalInteractions[0].severity})
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-1.5">
                <button
                  onClick={() => {
                    setSelectedSheet(sheet);
                    setIsModalOpen(true);
                  }}
                  className="flex-1 py-1.5 px-2.5 rounded-lg bg-white hover:bg-teal-50 text-teal-800 border border-slate-200 hover:border-teal-300 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <BookOpen className="w-3.5 h-3.5 text-teal-600" />
                  <span>Ver Ficha</span>
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDownloadCardPdf(sheet);
                  }}
                  disabled={generatingPdfId === sheet.id}
                  className="py-1.5 px-2.5 rounded-lg bg-teal-50 hover:bg-teal-700 text-teal-800 hover:text-white border border-teal-200 font-semibold text-xs transition-all flex items-center justify-center gap-1 cursor-pointer shadow-2xs disabled:opacity-50"
                  title={`Descargar ficha educativa en PDF de ${sheet.dci}`}
                >
                  <FileDown className="w-3.5 h-3.5 text-teal-600 group-hover:text-white" />
                  <span>{generatingPdfId === sheet.id ? '...' : 'PDF'}</span>
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    printDrugSheetOfficial(sheet);
                  }}
                  className="p-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 text-xs transition-colors cursor-pointer"
                  title={`Imprimir ficha educativa A4 de ${sheet.dci}`}
                >
                  <Printer className="w-3.5 h-3.5 text-slate-500" />
                </button>

                {SHOW_PRECEPTOR_IA && onAskPreceptor && (
                  <button
                    onClick={() => onAskPreceptor(sheet.dci)}
                    className="p-1.5 rounded-lg bg-white hover:bg-teal-50 text-slate-600 hover:text-teal-700 border border-slate-200 transition-colors cursor-pointer"
                    title="Consultar al Preceptor Clínico IA sobre este fármaco"
                  >
                    <Sparkles className="w-4 h-4 text-teal-600" />
                  </button>
                )}
              </div>
            </div>
            );
          })}
        </div>
      )}

      {/* Detail Modal */}
      <ISPDrugDetailModal
        sheet={selectedSheet}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedSheet(null);
        }}
        onAskPreceptor={onAskPreceptor}
      />
    </div>
  );
};
