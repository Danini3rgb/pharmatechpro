import React, { useState, useEffect } from 'react';
import { VADEMECUM_DRUGS, LASA_PAIRS } from '../data/vademecumData';
import { DrugItem, LasaComparisonPair } from '../types/pharmacy';
import {
  Calculator,
  Search,
  AlertTriangle,
  Layers,
  ThermometerSnowflake,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  Scale,
  FileText,
  Calendar,
  CheckSquare,
  ShieldCheck,
  Building2,
  Info,
  FileDown,
  Printer,
  BookOpen,
  Beaker,
} from 'lucide-react';

import { AIInteractionsModal } from './AIInteractionsModal';
import { AIPrescriptionAuditorModal } from './AIPrescriptionAuditorModal';
import { ISPDrugSheetsLibrary } from './ISPDrugSheetsLibrary';
import { ClinicalGlossary } from './ClinicalGlossary';
import { BookMarked } from 'lucide-react';
import { generateDrugSheetPDF, printDrugSheetOfficial } from '../utils/ispDrugPdfGenerator';
import { ISP_ESSENTIAL_DRUGS, createClientISPDrugSheet } from '../data/ispEssentialDrugs';
import { ISPDrugSheet } from '../types/ispDrugSheet';
import { ISPDrugDetailModal } from './ISPDrugDetailModal';
import { AIPrecautionBanner } from './AIPrecautionBanner';
import { FAQToolkit } from './FAQToolkit';
import { FlashcardsRepaso } from './FlashcardsRepaso';
import {
  calculateCockcroftGault,
  calculateInfusionRate,
  calculatePediatricDosing,
  COCKCROFT_GAULT_LIMITATIONS,
  CockcroftGaultFactor,
  formatExactDecimal,
  parseNumericInput,
  PediatricDosingMode,
} from '../services/pharmaceuticalCalculations';

interface ClinicalToolkitProps {
  onOpenInteractions?: () => void;
  onOpenPrescriptionAuditor?: () => void;
  onAskPreceptor?: (drugName: string) => void;
  onOpenAIPrecautions?: () => void;
  onOpenChileanStandards?: () => void;
  onNavigateToCases?: () => void;
}

export const ClinicalToolkit: React.FC<ClinicalToolkitProps> = ({
  onOpenInteractions,
  onOpenPrescriptionAuditor,
  onAskPreceptor,
  onOpenAIPrecautions,
  onOpenChileanStandards,
  onNavigateToCases,
}) => {
  const [activeTab, setActiveTab] = useState<'calc' | 'vademecum' | 'glosario' | 'lasa' | 'normativa-chile' | 'fichas-isp'>('calc');
  const [normativaSubTab, setNormativaSubTab] = useState<'flashcards' | 'validador' | 'faq'>('flashcards');
  const [isLocalInteractionsOpen, setIsLocalInteractionsOpen] = useState(false);
  const [isLocalAuditorOpen, setIsLocalAuditorOpen] = useState(false);

  // Vademecum Sheet & PDF State
  const [selectedVademecumIspSheet, setSelectedVademecumIspSheet] = useState<ISPDrugSheet | null>(null);
  const [isVademecumIspModalOpen, setIsVademecumIspModalOpen] = useState(false);
  const [isGeneratingVademecumPdf, setIsGeneratingVademecumPdf] = useState(false);
  const [vademecumNotice, setVademecumNotice] = useState<string | null>(null);

  const resolveIspSheetForDrug = (drug: DrugItem): ISPDrugSheet | null => {
    const found = ISP_ESSENTIAL_DRUGS.find(
      (s) =>
        s.id === drug.id ||
        s.dci.toLowerCase().includes(drug.name.toLowerCase()) ||
        drug.name.toLowerCase().includes(s.dci.toLowerCase())
    );
    if (found) return found;
    return createClientISPDrugSheet(drug.name);
  };

  const handleDownloadVademecumPdf = (drug: DrugItem) => {
    const sheet = resolveIspSheetForDrug(drug);
    if (!sheet) {
      setVademecumNotice(
        `No existe una ficha educativa curada para "${drug.name}" y la generación automática está pausada hasta contar con respaldo oficial por producto en el ISP.`
      );
      return;
    }
    setVademecumNotice(null);
    setIsGeneratingVademecumPdf(true);
    try {
      generateDrugSheetPDF(sheet);
    } finally {
      setTimeout(() => setIsGeneratingVademecumPdf(false), 800);
    }
  };

  const handlePrintVademecumDrug = (drug: DrugItem) => {
    const sheet = resolveIspSheetForDrug(drug);
    if (!sheet) {
      setVademecumNotice(
        `No existe una ficha educativa curada para "${drug.name}" y la generación automática está pausada hasta contar con respaldo oficial por producto en el ISP.`
      );
      return;
    }
    setVademecumNotice(null);
    printDrugSheetOfficial(sheet);
  };

  const handleOpenVademecumIspSheet = (drug: DrugItem) => {
    const sheet = resolveIspSheetForDrug(drug);
    if (!sheet) {
      setVademecumNotice(
        `No existe una ficha educativa curada para "${drug.name}" y la generación automática está pausada hasta contar con respaldo oficial por producto en el ISP.`
      );
      return;
    }
    setVademecumNotice(null);
    setSelectedVademecumIspSheet(sheet);
    setIsVademecumIspModalOpen(true);
  };

  // Pediatric Calc State (sin pautas clínicas precargadas)
  const [dosingMode, setDosingMode] = useState<PediatricDosingMode>('mg_kg_day');
  const [weightKgInput, setWeightKgInput] = useState<string>('');
  const [doseMgPerKgDayInput, setDoseMgPerKgDayInput] = useState<string>('');
  const [doseMgPerKgDoseInput, setDoseMgPerKgDoseInput] = useState<string>('');
  const [dosesPerDayInput, setDosesPerDayInput] = useState<string>('');
  const [syrupMgPer5MlInput, setSyrupMgPer5MlInput] = useState<string>('');
  const [bottleTotalMlInput, setBottleTotalMlInput] = useState<string>('');

  // Infusion Calc State (sin valores clínicos precargados)
  const [infusionVolumeMlInput, setInfusionVolumeMlInput] = useState<string>('');
  const [infusionHoursInput, setInfusionHoursInput] = useState<string>('');
  const [dropFactorInput, setDropFactorInput] = useState<string>('');

  // Vademecum State
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedDrug, setSelectedDrug] = useState<DrugItem>(VADEMECUM_DRUGS[0]);
  const [interactDrugA, setInteractDrugA] = useState<string>('ibuprofeno');
  const [interactDrugB, setInteractDrugB] = useState<string>('enalapril');

  // LASA Game State
  const [lasaScore, setLasaScore] = useState<number>(0);
  const [lasaCurrentIndex, setLasaCurrentIndex] = useState<number>(0);
  const [lasaSelectedChoice, setLasaSelectedChoice] = useState<string | null>(null);

  // Chilean Regulatory Validator State
  const [rxType, setRxType] = useState<'VD' | 'R' | 'RR_AB' | 'RR_PSI' | 'RCH'>('RR_PSI');
  const [rxDaysAgo, setRxDaysAgo] = useState<number>(14);
  const [hasDoctorRUT, setHasDoctorRUT] = useState<boolean>(true);
  const [hasDCI, setHasDCI] = useState<boolean>(true);
  const [hasBuyerRUT, setHasBuyerRUT] = useState<boolean>(true);
  const [hasPosologyDuration, setHasPosologyDuration] = useState<boolean>(true);
  const [hasStampSignature, setHasStampSignature] = useState<boolean>(true);
  const [informedBioequivalent, setInformedBioequivalent] = useState<boolean>(true);

  useEffect(() => {
    try {
      localStorage.setItem('pharmatech_rx_validator_used', 'true');
    } catch {}
  }, [rxType, rxDaysAgo]);

  // Cockcroft-Gault Renal Calc State (Adultos, sin valores precargados)
  const [crAgeInput, setCrAgeInput] = useState<string>('');
  const [crWeightInput, setCrWeightInput] = useState<string>('');
  const [crSerumInput, setCrSerumInput] = useState<string>('');
  const [crClassicalFactor, setCrClassicalFactor] = useState<CockcroftGaultFactor | ''>('');

  // Resultados derivados desde funciones puras (src/services/pharmaceuticalCalculations.ts)
  const activeDoseInput =
    dosingMode === 'mg_kg_day' ? doseMgPerKgDayInput : doseMgPerKgDoseInput;

  const pediatricOutcome = calculatePediatricDosing({
    mode: dosingMode,
    weightKg: parseNumericInput(weightKgInput),
    doseMgPerKg: parseNumericInput(activeDoseInput),
    dosesPerDay: parseNumericInput(dosesPerDayInput),
    syrupMgPer5Ml: parseNumericInput(syrupMgPer5MlInput),
    bottleTotalMl: parseNumericInput(bottleTotalMlInput),
  });

  const parsedSyrupMgPer5Ml = parseNumericInput(syrupMgPer5MlInput);
  const derivedConcentrationMgPerMl =
    typeof parsedSyrupMgPer5Ml === 'number' &&
    Number.isFinite(parsedSyrupMgPer5Ml) &&
    parsedSyrupMgPer5Ml > 0
      ? parsedSyrupMgPer5Ml / 5
      : null;

  const infusionOutcome = calculateInfusionRate({
    volumeMl: parseNumericInput(infusionVolumeMlInput),
    hours: parseNumericInput(infusionHoursInput),
    dropFactorGttPerMl: parseNumericInput(dropFactorInput),
  });

  const cockcroftOutcome = calculateCockcroftGault({
    ageYears: parseNumericInput(crAgeInput),
    weightKg: parseNumericInput(crWeightInput),
    serumCreatinineMgDl: parseNumericInput(crSerumInput),
    classicalFactor: crClassicalFactor,
  });

  const resetPediatricCalc = () => {
    setWeightKgInput('');
    setDoseMgPerKgDayInput('');
    setDoseMgPerKgDoseInput('');
    setDosesPerDayInput('');
    setSyrupMgPer5MlInput('');
    setBottleTotalMlInput('');
  };

  const resetInfusionCalc = () => {
    setInfusionVolumeMlInput('');
    setInfusionHoursInput('');
    setDropFactorInput('');
  };

  const resetCockcroftCalc = () => {
    setCrAgeInput('');
    setCrWeightInput('');
    setCrSerumInput('');
    setCrClassicalFactor('');
  };

  // Filter drugs
  const filteredDrugs = VADEMECUM_DRUGS.filter((d) => {
    const q = searchTerm.toLowerCase();
    return (
      d.name.toLowerCase().includes(q) ||
      (d.regulatoryVerified && d.commercialName.toLowerCase().includes(q)) ||
      d.therapeuticClass.toLowerCase().includes(q) ||
      d.family.toLowerCase().includes(q)
    );
  });

  // Cross Interaction Check
  const drugA = VADEMECUM_DRUGS.find((d) => d.id === interactDrugA);
  const drugB = VADEMECUM_DRUGS.find((d) => d.id === interactDrugB);

  let interactionAlert: { severity: 'alta' | 'moderada' | 'leve' | 'ninguna'; text: string } = {
    severity: 'ninguna',
    text: 'No se detecta interacción mayor catalogada entre ambos fármacos en el módulo básico.',
  };

  if (
    (interactDrugA === 'ibuprofeno' && interactDrugB === 'enalapril') ||
    (interactDrugA === 'enalapril' && interactDrugB === 'ibuprofeno')
  ) {
    interactionAlert = {
      severity: 'alta',
      text: 'Riesgo Crítico de Insuficiencia Renal Aguda e Hipertensión Descompensada: Los AINEs inhiben las prostaglandinas vasodilatadoras de la arteriola aferente renal, antagonizando la dilatación de la arteriola eferente mediada por IECAs.',
    };
  } else if (
    (interactDrugA === 'ibuprofeno' && interactDrugB === 'acenocumarol') ||
    (interactDrugA === 'acenocumarol' && interactDrugB === 'ibuprofeno')
  ) {
    interactionAlert = {
      severity: 'alta',
      text: 'Riesgo Hemorrágico Masivo: Los AINEs dañan la mucosa gástrica e inhiben la función plaquetaria de forma competitiva, potenciando la anticoagulación oral.',
    };
  } else if (
    (interactDrugA === 'amoxicilina' && interactDrugB === 'metformina') ||
    (interactDrugA === 'metformina' && interactDrugB === 'amoxicilina')
  ) {
    interactionAlert = {
      severity: 'leve',
      text: 'Riesgo de molestias digestivas acumulativas (diarrea por alteración de flora bacteriana y efecto secundario gastrointestinal de metformina). Recomendar separar tomas y administrar con alimentos.',
    };
  }

  // LASA Game Current Pair
  const currentLasa = LASA_PAIRS[lasaCurrentIndex % LASA_PAIRS.length];

  const handleLasaChoice = (choice: 'A' | 'B') => {
    setLasaSelectedChoice(choice);
    // Let's assume the question prompts for option A's indication
    if (choice === 'A') {
      setLasaScore((prev) => prev + 10);
    }
  };

  const handleNextLasa = () => {
    setLasaSelectedChoice(null);
    setLasaCurrentIndex((prev) => (prev + 1) % LASA_PAIRS.length);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Mobile 2-Card Entry (celular-3.png — Teléfono 2: Herramientas y simuladores) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:hidden">
        <button
          type="button"
          onClick={() => setActiveTab('calc')}
          className={`bg-white rounded-2xl border p-4 flex items-center gap-3.5 text-left transition-colors cursor-pointer shadow-2xs ${
            activeTab === 'calc' ? 'border-2 border-[#7cd0db]' : 'border-[#cde6ea]'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-[#eef6fa] border border-[#cde6ea] flex items-center justify-center shrink-0">
            <Calculator className="w-6 h-6 text-[#08203e]" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="block text-sm font-bold text-[#08203e] font-display">
              Calculadora farmacéutica
            </span>
            <span className="block text-xs text-[#355070]">
              Cálculos educativos. No constituyen prescripción.
            </span>
          </div>
        </button>

        {onNavigateToCases && (
          <button
            type="button"
            onClick={onNavigateToCases}
            className="bg-white rounded-2xl border border-[#cde6ea] hover:border-[#7cd0db] p-4 flex items-center gap-3.5 text-left transition-colors cursor-pointer shadow-2xs"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#eef6fa] border border-[#cde6ea] flex items-center justify-center shrink-0">
              <FileText className="w-6 h-6 text-[#08203e]" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-[#08203e] font-display">
                Casos simulados
              </span>
              <span className="block text-xs text-[#355070]">
                Practica con datos ficticios.
              </span>
            </div>
          </button>
        )}
      </div>

      {/* Header Info (computador-3.png — Card 02 Herramientas) */}
      <div className="bg-white rounded-3xl border border-[#cde6ea] p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#0e9aa7] text-white font-display font-bold text-sm shrink-0">
                02
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#08203e] font-display">
                Herramientas Clínicas de Mostrador y Hospital
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#355070]">
              Calculadora farmacéutica de dosimetría, vademécum rápido, entrenador LASA y validador de normativa chilena (ISP / D.S. 466).
            </p>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[#cde6ea]/80">
          <button
            type="button"
            onClick={() => setActiveTab('calc')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-colors cursor-pointer border ${
              activeTab === 'calc'
                ? 'bg-[#0e9aa7] border-[#0e9aa7] text-white shadow-2xs font-bold'
                : 'bg-white border-[#cde6ea] text-[#08203e] hover:bg-[#eef9fb]'
            }`}
          >
            Calculadora Farmacéutica
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('vademecum')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeTab === 'vademecum'
                ? 'bg-[#0b1b32] text-teal-300 shadow-xs'
                : 'text-slate-700 hover:bg-white'
            }`}
          >
            Vademécum & Interacciones
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('lasa')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeTab === 'lasa'
                ? 'bg-[#0b1b32] text-teal-300 shadow-xs'
                : 'text-slate-700 hover:bg-white'
            }`}
          >
            Entrenador LASA
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('glosario')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'glosario'
                ? 'bg-[#0b1b32] text-teal-300 shadow-xs'
                : 'text-slate-700 hover:bg-white'
            }`}
          >
            <BookMarked className="w-3.5 h-3.5 text-teal-500" />
            <span>Glosario ISP / D.S. 466</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('normativa-chile')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'normativa-chile'
                ? 'bg-[#0b1b32] text-teal-300 shadow-xs'
                : 'text-slate-700 hover:bg-white'
            }`}
          >
            <Scale className="w-3.5 h-3.5 text-teal-500" />
            <span>D.S. 466 & Ley de Fármacos</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('fichas-isp')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'fichas-isp'
                ? 'bg-[#0b1b32] text-teal-300 shadow-xs'
                : 'text-slate-700 hover:bg-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-teal-600" />
            <span>Fichas Educativas (PDF)</span>
          </button>

          <div className="h-4 w-px bg-slate-300 mx-1 hidden sm:block" />

          <button
            type="button"
            onClick={() => (onOpenInteractions ? onOpenInteractions() : setIsLocalInteractionsOpen(true))}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-200 flex items-center gap-1.5 shadow-2xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>IA Interacciones & PubChem</span>
          </button>

          <button
            type="button"
            onClick={() => (onOpenPrescriptionAuditor ? onOpenPrescriptionAuditor() : setIsLocalAuditorOpen(true))}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer bg-[#0b1b32]/5 hover:bg-[#0b1b32]/10 text-[#0b1b32] border border-[#0b1b32]/20 flex items-center gap-1.5 shadow-2xs"
          >
            <FileText className="w-3.5 h-3.5 text-teal-700" />
            <span>IA Auditor Recetas D.S. 466</span>
          </button>

          {onOpenAIPrecautions && (
            <button
              type="button"
              onClick={onOpenAIPrecautions}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1.5 shadow-2xs"
              title="Aviso de Precaución Sanitaria y Responsabilidad Legal IA"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
              <span>Aviso Legal IA (D.S. 466)</span>
            </button>
          )}

          {onOpenChileanStandards && (
            <button
              type="button"
              onClick={onOpenChileanStandards}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-300 flex items-center gap-1.5 shadow-2xs"
              title="Compendio de Medidas y Fuentes Oficiales según Ley Chilena"
            >
              <Scale className="w-3.5 h-3.5 text-teal-700" />
              <span>Medidas Ley Chile (ISP)</span>
            </button>
          )}
        </div>
      </div>

      {/* Tab: Biblioteca Fichas Técnicas ISP (IA) */}
      {activeTab === 'fichas-isp' && (
        <div className="space-y-6">
          {onOpenAIPrecautions && (
            <AIPrecautionBanner onOpenPrecautionsModal={onOpenAIPrecautions} compact />
          )}
          <ISPDrugSheetsLibrary onAskPreceptor={onAskPreceptor} />
        </div>
      )}

      {/* Tab 1: Calculadora Farmacéutica */}
      {activeTab === 'calc' && (
        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-amber-50/90 border border-amber-200/90 flex items-start gap-3 text-xs text-amber-950 leading-relaxed shadow-xs">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block text-amber-950 mb-0.5">
                Herramienta Educativa — Requiere Validación Clínica Independiente:
              </span>
              <span>
                Esta calculadora farmacéutica es estrictamente educativa y realiza conversiones aritméticas explícitas a partir de los valores que ingreses.{' '}
                <strong>No precarga pautas clínicas, no sugiere dosis ni constituye prescripción o validación terapéutica.</strong>{' '}
                Toda dosificación, velocidad de infusión o estimación de aclaramiento renal requiere validación clínica independiente por un profesional habilitado y verificación con la ficha técnica oficial aprobada por el ISP antes de cualquier uso asistencial.
              </span>
            </div>
          </div>

          <div className="space-y-6">
          {/* Pediatric Dosing Sandbox */}
          <div className="bg-white rounded-3xl border-2 border-[#7cd0db] p-6 shadow-2xs space-y-5">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex items-start gap-2.5">
                <Calculator className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-display">
                    Calculadora Pediátrica de Jarabes y Suspensiones
                  </h3>
                  <span className="text-xs text-slate-500 block">
                    {dosingMode === 'mg_kg_day'
                      ? 'Modo mg/kg/día: calcula el total diario (kg × mg/kg/día) y divide entre las tomas diarias.'
                      : 'Modo mg/kg/toma: calcula directamente mg por toma (kg × mg/kg/toma) y proyecta el total diario.'}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={resetPediatricCalc}
                className="shrink-0 px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-medium text-slate-600 whitespace-nowrap cursor-pointer"
              >
                Limpiar
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Parámetros */}
              <div className="lg:col-span-7 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
                  Parámetros
                </div>
            {/* Selector Explícito de Modalidad Posológica */}
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
              <span className="block text-slate-800 font-bold text-xs">
                Modalidad Posológica Explícita:
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDosingMode('mg_kg_day')}
                  aria-pressed={dosingMode === 'mg_kg_day'}
                  className={`p-2.5 rounded-lg border text-xs font-semibold text-left transition-all cursor-pointer flex flex-col gap-0.5 ${
                    dosingMode === 'mg_kg_day'
                      ? 'bg-teal-50 border-teal-500 text-teal-950 ring-1 ring-teal-500 shadow-2xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/70'
                  }`}
                >
                  <span className="flex items-center justify-between gap-1">
                    <span>Dosis diaria total</span>
                    {dosingMode === 'mg_kg_day' && <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />}
                  </span>
                  <span className="text-[11px] font-mono text-slate-600">mg/kg/día</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDosingMode('mg_kg_dose')}
                  aria-pressed={dosingMode === 'mg_kg_dose'}
                  className={`p-2.5 rounded-lg border text-xs font-semibold text-left transition-all cursor-pointer flex flex-col gap-0.5 ${
                    dosingMode === 'mg_kg_dose'
                      ? 'bg-teal-50 border-teal-500 text-teal-950 ring-1 ring-teal-500 shadow-2xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/70'
                  }`}
                >
                  <span className="flex items-center justify-between gap-1">
                    <span>Dosis por toma</span>
                    {dosingMode === 'mg_kg_dose' && <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />}
                  </span>
                  <span className="text-[11px] font-mono text-slate-600">mg/kg/toma</span>
                </button>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed pt-0.5">
                {dosingMode === 'mg_kg_day'
                  ? 'Fórmula: Total diario (mg/día) = Peso (kg) × Dosis (mg/kg/día); Toma (mg) = Total diario ÷ Tomas/día.'
                  : 'Fórmula: Toma (mg) = Peso (kg) × Dosis (mg/kg/toma); Total diario (mg/día) = Toma (mg) × Tomas/día.'}
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="weightKgInput" className="block text-slate-700 font-medium mb-1">
                    Peso corporal (kg):
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="weightKgInput"
                      type="number"
                      step="any"
                      value={weightKgInput}
                      onChange={(e) => setWeightKgInput(e.target.value)}
                      placeholder="Ingrese peso en kg"
                      className={`w-full pr-12 pl-3 py-2 bg-slate-50 border rounded-lg font-mono text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                        pediatricOutcome.fieldErrors.weightKg
                          ? 'border-rose-400 bg-rose-50/50 ring-1 ring-rose-300'
                          : 'border-slate-200'
                      }`}
                    />
                    <span className="absolute right-3 font-mono text-[11px] font-semibold text-slate-500 pointer-events-none">
                      kg
                    </span>
                  </div>
                  {pediatricOutcome.fieldErrors.weightKg && (
                    <span className="text-[11px] text-rose-700 mt-1 block">
                      {pediatricOutcome.fieldErrors.weightKg}
                    </span>
                  )}
                </div>

                {dosingMode === 'mg_kg_day' ? (
                  <div>
                    <label htmlFor="doseMgDayInput" className="block text-slate-700 font-medium mb-1">
                      Dosis prescrita (mg/kg/día):
                    </label>
                    <div className="relative flex items-center">
                      <input
                        id="doseMgDayInput"
                        type="number"
                        step="any"
                        value={doseMgPerKgDayInput}
                        onChange={(e) => setDoseMgPerKgDayInput(e.target.value)}
                        placeholder="Ingrese mg/kg/día"
                        className={`w-full pr-20 pl-3 py-2 bg-slate-50 border rounded-lg font-mono text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                          pediatricOutcome.fieldErrors.doseMgPerKg
                            ? 'border-rose-400 bg-rose-50/50 ring-1 ring-rose-300'
                            : 'border-slate-200'
                        }`}
                      />
                      <span className="absolute right-3 font-mono text-[11px] font-semibold text-slate-500 pointer-events-none">
                        mg/kg/día
                      </span>
                    </div>
                    {pediatricOutcome.fieldErrors.doseMgPerKg && (
                      <span className="text-[11px] text-rose-700 mt-1 block">
                        {pediatricOutcome.fieldErrors.doseMgPerKg}
                      </span>
                    )}
                  </div>
                ) : (
                  <div>
                    <label htmlFor="doseMgDoseInput" className="block text-slate-700 font-medium mb-1">
                      Dosis prescrita (mg/kg/toma):
                    </label>
                    <div className="relative flex items-center">
                      <input
                        id="doseMgDoseInput"
                        type="number"
                        step="any"
                        value={doseMgPerKgDoseInput}
                        onChange={(e) => setDoseMgPerKgDoseInput(e.target.value)}
                        placeholder="Ingrese mg/kg/toma"
                        className={`w-full pr-24 pl-3 py-2 bg-slate-50 border rounded-lg font-mono text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                          pediatricOutcome.fieldErrors.doseMgPerKg
                            ? 'border-rose-400 bg-rose-50/50 ring-1 ring-rose-300'
                            : 'border-slate-200'
                        }`}
                      />
                      <span className="absolute right-3 font-mono text-[11px] font-semibold text-slate-500 pointer-events-none">
                        mg/kg/toma
                      </span>
                    </div>
                    {pediatricOutcome.fieldErrors.doseMgPerKg && (
                      <span className="text-[11px] text-rose-700 mt-1 block">
                        {pediatricOutcome.fieldErrors.doseMgPerKg}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="dosesPerDayInput" className="block text-slate-700 font-medium mb-1">
                    Frecuencia diaria (tomas/día, entero):
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="dosesPerDayInput"
                      type="number"
                      step="1"
                      value={dosesPerDayInput}
                      onChange={(e) => setDosesPerDayInput(e.target.value)}
                      placeholder="Ej. 1, 2, 3 o 4"
                      className={`w-full pr-20 pl-3 py-2 bg-slate-50 border rounded-lg font-mono text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                        pediatricOutcome.fieldErrors.dosesPerDay
                          ? 'border-rose-400 bg-rose-50/50 ring-1 ring-rose-300'
                          : 'border-slate-200'
                      }`}
                    />
                    <span className="absolute right-3 font-mono text-[11px] font-semibold text-slate-500 pointer-events-none">
                      tomas/día
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {[1, 2, 3, 4].map((freq) => (
                      <button
                        key={freq}
                        type="button"
                        onClick={() => setDosesPerDayInput(String(freq))}
                        className={`px-2 py-0.5 rounded border text-[11px] font-mono whitespace-nowrap cursor-pointer ${
                          dosesPerDayInput === String(freq)
                            ? 'bg-teal-50 border-teal-500 text-teal-900 font-semibold'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {freq}/día ({24 / freq}h)
                      </button>
                    ))}
                  </div>
                  {pediatricOutcome.fieldErrors.dosesPerDay && (
                    <span className="text-[11px] text-rose-700 mt-1 block">
                      {pediatricOutcome.fieldErrors.dosesPerDay}
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="syrupConcentrationInput" className="block text-slate-700 font-medium mb-1">
                    Concentración declarada (mg / 5 mL):
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="syrupConcentrationInput"
                      type="number"
                      step="any"
                      value={syrupMgPer5MlInput}
                      onChange={(e) => setSyrupMgPer5MlInput(e.target.value)}
                      placeholder="Ingrese mg por 5 mL"
                      className={`w-full pr-20 pl-3 py-2 bg-slate-50 border rounded-lg font-mono text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                        pediatricOutcome.fieldErrors.syrupMgPer5Ml
                          ? 'border-rose-400 bg-rose-50/50 ring-1 ring-rose-300'
                          : 'border-slate-200'
                      }`}
                    />
                    <span className="absolute right-3 font-mono text-[11px] font-semibold text-slate-500 pointer-events-none">
                      mg/5 mL
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-1 mt-1.5">
                    <span className="text-[11px] text-slate-500 font-mono">
                      {derivedConcentrationMgPerMl !== null
                        ? `Equivale a ${formatExactDecimal(derivedConcentrationMgPerMl, 3)} mg/mL`
                        : 'Conversión automática a mg/mL (÷ 5)'}
                    </span>
                  </div>
                  {pediatricOutcome.fieldErrors.syrupMgPer5Ml && (
                    <span className="text-[11px] text-rose-700 mt-1 block">
                      {pediatricOutcome.fieldErrors.syrupMgPer5Ml}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="bottleTotalMlInput" className="block text-slate-700 font-medium mb-1">
                  Volumen final del frasco (mL):
                </label>
                <div className="relative flex items-center">
                  <input
                    id="bottleTotalMlInput"
                    type="number"
                    step="any"
                    value={bottleTotalMlInput}
                    onChange={(e) => setBottleTotalMlInput(e.target.value)}
                    placeholder="Ingrese volumen total del frasco en mL"
                    className={`w-full pr-12 pl-3 py-2 bg-slate-50 border rounded-lg font-mono text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                      pediatricOutcome.fieldErrors.bottleTotalMl
                        ? 'border-rose-400 bg-rose-50/50 ring-1 ring-rose-300'
                        : 'border-slate-200'
                    }`}
                  />
                  <span className="absolute right-3 font-mono text-[11px] font-semibold text-slate-500 pointer-events-none">
                    mL
                  </span>
                </div>
                {pediatricOutcome.fieldErrors.bottleTotalMl && (
                  <span className="text-[11px] text-rose-700 mt-1 block">
                    {pediatricOutcome.fieldErrors.bottleTotalMl}
                  </span>
                )}
              </div>
              </div>
              </div>

              {/* Right Column: Resultado */}
              <div className="lg:col-span-5 lg:border-l lg:border-[#cde6ea] lg:pl-6 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
                  Resultado
                </div>
            {/* Calculations Output Box */}
            {pediatricOutcome.status === 'invalid' ? (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-300 text-xs text-rose-900 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 font-bold text-rose-950 text-sm">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>Entradas Pediátricas No Válidas</span>
                </div>
                <p className="text-[11px] text-rose-800 leading-relaxed">
                  No se ejecutan cálculos con valores no finitos, no positivos o frecuencias no enteras:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-[11px] text-rose-800">
                  {pediatricOutcome.invalidMessages.map((err, idx) => (
                    <li key={idx}>{err}</li>
                  ))}
                </ul>
              </div>
            ) : pediatricOutcome.status === 'incomplete' || !pediatricOutcome.result ? (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2">
                <div className="flex items-center gap-2 font-semibold text-slate-900">
                  <Info className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Complete los datos explícitos para calcular</span>
                </div>
                <p className="text-[11px] text-slate-600">
                  Campos requeridos pendientes:
                </p>
                <ul className="list-disc pl-5 space-y-0.5 text-[11px] text-slate-600">
                  {pediatricOutcome.missingFields.map((field, idx) => (
                    <li key={idx}>{field}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-teal-900 uppercase tracking-wider">
                    Resultado Aritmético ({pediatricOutcome.result.mode === 'mg_kg_day' ? 'mg/kg/día' : 'mg/kg/toma'})
                  </span>
                  <span className="text-[11px] font-mono text-teal-800">
                    Concentración: {formatExactDecimal(pediatricOutcome.result.concentrationMgPerMl, 3)} mg/mL
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-teal-100 flex flex-col justify-between">
                    <div>
                      <span className="text-slate-500 block">Dosis por Toma:</span>
                      <div className="flex items-baseline gap-1.5 mt-0.5">
                        <span className="text-xl font-bold font-mono text-slate-900 tabular-nums">
                          {pediatricOutcome.result.isMgPerDoseRounded ? '≈ ' : ''}
                          {pediatricOutcome.result.mgPerDose}
                        </span>
                        <span className="text-xs font-mono text-slate-500">mg/toma</span>
                      </div>
                      {pediatricOutcome.result.isMgPerDoseRounded && (
                        <span className="text-[10px] font-mono text-slate-500 block">
                          Exacto: {formatExactDecimal(pediatricOutcome.result.rawMgPerDose, 4)} mg/toma
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-600 block pt-1.5 border-t border-slate-100 mt-2 font-mono tabular-nums">
                      Total diario: {pediatricOutcome.result.isTotalDailyMgRounded ? '≈ ' : ''}
                      {pediatricOutcome.result.totalDailyMg} mg/día
                    </span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-teal-200 ring-1 ring-teal-500/40 flex flex-col justify-between">
                    <div>
                      <span className="text-teal-800 font-semibold block">Volumen por Toma:</span>
                      <div className="flex items-baseline gap-1.5 mt-0.5">
                        <span className="text-xl font-bold font-mono text-teal-800 tabular-nums">
                          {pediatricOutcome.result.isMlPerDoseRounded ? '≈ ' : ''}
                          {pediatricOutcome.result.mlPerDose}
                        </span>
                        <span className="text-xs font-mono text-teal-700">mL/toma</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500 block">
                        Exacto: {formatExactDecimal(pediatricOutcome.result.rawMlPerDose, 4)} mL/toma
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-600 pt-1.5 border-t border-teal-100 mt-2 font-mono tabular-nums">
                      Consumo diario: {pediatricOutcome.result.isDailyTotalMlRounded ? '≈ ' : ''}
                      {pediatricOutcome.result.dailyTotalMl} mL/día
                    </div>
                  </div>
                </div>

                <div className="bg-white/90 px-3 py-2.5 rounded-lg border border-teal-100 text-[11px] text-slate-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                  <span>
                    Frasco declarado: <strong className="font-mono">{pediatricOutcome.result.bottleTotalMl} mL</strong> ({pediatricOutcome.result.dosesPerDay} tomas/día)
                  </span>
                  <span className="font-semibold text-slate-900 font-mono tabular-nums">
                    Duración teórica: {pediatricOutcome.result.isBottleDurationRounded ? '≈ ' : ''}
                    {pediatricOutcome.result.bottleDurationDays} días
                  </span>
                </div>

                <div className="space-y-1.5 pt-1 border-t border-teal-200/40 text-[10px] text-slate-500 leading-relaxed">
                  <p>
                    * <strong>Redondeo visual:</strong> Las cifras principales muestran 1 decimal ({pediatricOutcome.result.isMlPerDoseRounded || pediatricOutcome.result.isMgPerDoseRounded || pediatricOutcome.result.isBottleDurationRounded ? 'valores con ≈ fueron redondeados' : 'resultado exacto a 1 decimal'}). Verificar la graduación del dispositivo dosificador oral disponible (jeringa en mL).
                  </p>
                  <p>
                    * <strong>Duración teórica del frasco:</strong> Proyección matemática basada en el volumen declarado y el consumo diario; no reemplaza la estabilidad tras apertura/reconstitución indicada en la ficha técnica ISP ni valida por sí sola la pauta médica.
                  </p>
                </div>
              </div>
            )}
              </div>
            </div>
          </div>

          {/* Infusion Rate Calculator */}
          <div className="bg-white rounded-3xl border-2 border-[#7cd0db] p-6 shadow-2xs space-y-5">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex items-start gap-2.5">
                <Layers className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-display">
                    Velocidad de Goteo e Infusión Parenteral
                  </h3>
                  <span className="text-xs text-slate-500 block">
                    Cálculo de flujo en mL/h (volumen ÷ horas) y velocidad en gotas/min (mL/h × factor ÷ 60)
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={resetInfusionCalc}
                className="shrink-0 px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-medium text-slate-600 whitespace-nowrap cursor-pointer"
              >
                Limpiar
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1.5 leading-relaxed">
              <div className="flex items-center gap-2 font-bold text-amber-900">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Alcance Educativo — Medicamentos de Alto Riesgo:</span>
              </div>
              <p className="text-[11px] text-amber-900">
                Uso demostrativo para fluidoterapia básica. Electrolitos concentrados (p. ej. KCl), fármacos vasoactivos, estrecho margen terapéutico y protocolos críticos requieren validación clínica independiente y bombas volumétricas según protocolo institucional.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Parámetros */}
              <div className="lg:col-span-7 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
                  Parámetros
                </div>
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="infusionVolumeInput" className="block text-slate-700 font-medium mb-1">
                    Volumen total de solución (mL):
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="infusionVolumeInput"
                      type="number"
                      step="any"
                      value={infusionVolumeMlInput}
                      onChange={(e) => setInfusionVolumeMlInput(e.target.value)}
                      placeholder="Ingrese volumen en mL"
                      className={`w-full pr-12 pl-3 py-2 bg-slate-50 border rounded-lg font-mono text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                        infusionOutcome.fieldErrors.volumeMl
                          ? 'border-rose-400 bg-rose-50/50 ring-1 ring-rose-300'
                          : 'border-slate-200'
                      }`}
                    />
                    <span className="absolute right-3 font-mono text-[11px] font-semibold text-slate-500 pointer-events-none">
                      mL
                    </span>
                  </div>
                  {infusionOutcome.fieldErrors.volumeMl && (
                    <span className="text-[11px] text-rose-700 mt-1 block">
                      {infusionOutcome.fieldErrors.volumeMl}
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="infusionHoursInput" className="block text-slate-700 font-medium mb-1">
                    Tiempo de infusión (horas):
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="infusionHoursInput"
                      type="number"
                      step="any"
                      value={infusionHoursInput}
                      onChange={(e) => setInfusionHoursInput(e.target.value)}
                      placeholder="Ingrese tiempo en horas"
                      className={`w-full pr-16 pl-3 py-2 bg-slate-50 border rounded-lg font-mono text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                        infusionOutcome.fieldErrors.hours
                          ? 'border-rose-400 bg-rose-50/50 ring-1 ring-rose-300'
                          : 'border-slate-200'
                      }`}
                    />
                    <span className="absolute right-3 font-mono text-[11px] font-semibold text-slate-500 pointer-events-none">
                      horas
                    </span>
                  </div>
                  {infusionOutcome.fieldErrors.hours && (
                    <span className="text-[11px] text-rose-700 mt-1 block">
                      {infusionOutcome.fieldErrors.hours}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="dropFactorInput" className="block text-slate-700 font-medium mb-1">
                  Factor del equipo de infusión (gotas/mL):
                </label>
                <div className="relative flex items-center">
                  <input
                    id="dropFactorInput"
                    type="number"
                    step="any"
                    value={dropFactorInput}
                    onChange={(e) => setDropFactorInput(e.target.value)}
                    placeholder="Ej. 20 (macrogotero) o 60 (microgotero)"
                    className={`w-full pr-20 pl-3 py-2 bg-slate-50 border rounded-lg font-mono text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                      infusionOutcome.fieldErrors.dropFactorGttPerMl
                        ? 'border-rose-400 bg-rose-50/50 ring-1 ring-rose-300'
                        : 'border-slate-200'
                    }`}
                  />
                  <span className="absolute right-3 font-mono text-[11px] font-semibold text-slate-500 pointer-events-none">
                    gotas/mL
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2">
                  {[
                    { factor: 10, label: '10 gotas/mL' },
                    { factor: 15, label: '15 gotas/mL' },
                    { factor: 20, label: 'Macro 20' },
                    { factor: 60, label: 'Micro 60' },
                  ].map((item) => (
                    <button
                      key={item.factor}
                      type="button"
                      onClick={() => setDropFactorInput(String(item.factor))}
                      className={`px-2 py-1.5 rounded-lg border text-[11px] font-medium whitespace-nowrap cursor-pointer ${
                        dropFactorInput === String(item.factor)
                          ? 'bg-teal-50 border-teal-500 text-teal-900 font-semibold ring-1 ring-teal-500'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                {infusionOutcome.fieldErrors.dropFactorGttPerMl && (
                  <span className="text-[11px] text-rose-700 mt-1 block">
                    {infusionOutcome.fieldErrors.dropFactorGttPerMl}
                  </span>
                )}
              </div>
              </div>
              </div>

              {/* Right Column: Resultado */}
              <div className="lg:col-span-5 lg:border-l lg:border-[#cde6ea] lg:pl-6 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
                  Resultado
                </div>
            {/* Infusion Output or Incomplete/Validation Box */}
            {infusionOutcome.status === 'invalid' ? (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-300 text-xs text-rose-900 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 font-bold text-rose-950 text-sm">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>Parámetros de Infusión No Válidos</span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-[11px] text-rose-800">
                  {infusionOutcome.invalidMessages.map((err, idx) => (
                    <li key={idx}>{err}</li>
                  ))}
                </ul>
              </div>
            ) : infusionOutcome.status === 'incomplete' || !infusionOutcome.result ? (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2">
                <div className="flex items-center gap-2 font-semibold text-slate-900">
                  <Info className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Complete volumen, horas y factor del equipo para calcular</span>
                </div>
                <ul className="list-disc pl-5 space-y-0.5 text-[11px] text-slate-600">
                  {infusionOutcome.missingFields.map((field, idx) => (
                    <li key={idx}>{field}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <span className="text-xs font-semibold text-slate-900 uppercase tracking-wider block">
                  Velocidad Calculada ({infusionOutcome.result.dropFactorGttPerMl} gotas/mL):
                </span>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-slate-200">
                    <span className="text-slate-500 block">Flujo Volumétrico:</span>
                    <div className="flex items-baseline gap-1.5 mt-0.5">
                      <span className="text-2xl font-bold font-mono text-teal-700 tabular-nums">
                        {infusionOutcome.result.isMlPerHourRounded ? '≈ ' : ''}
                        {infusionOutcome.result.mlPerHour}
                      </span>
                      <span className="text-xs font-mono text-slate-500">mL/h</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 block mt-1">
                      Exacto: {formatExactDecimal(infusionOutcome.result.rawMlPerHour, 4)} mL/h
                    </span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-slate-200">
                    <span className="text-slate-500 block">Velocidad de Goteo:</span>
                    <div className="flex items-baseline gap-1.5 mt-0.5">
                      <span className="text-2xl font-bold font-mono text-slate-900 tabular-nums">
                        {infusionOutcome.result.isDropsPerMinuteRounded ? '≈ ' : ''}
                        {infusionOutcome.result.dropsPerMinute}
                      </span>
                      <span className="text-xs font-mono text-slate-500">gotas/min</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 block mt-1">
                      Exacto: {formatExactDecimal(infusionOutcome.result.rawDropsPerMinute, 3)} gotas/min
                    </span>
                  </div>
                </div>

                <div className="text-[11px] text-slate-600 leading-relaxed pt-2 border-t border-slate-200 space-y-1">
                  <p>
                    <strong>Criterio de redondeo:</strong> {infusionOutcome.result.roundingNote}.
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Fórmulas: mL/h = Volumen (mL) ÷ Tiempo (h) · gotas/min = mL/h × Factor del equipo (gotas/mL) ÷ 60.
                  </p>
                </div>
              </div>
            )}
              </div>
            </div>
          </div>

          {/* Calculadora Renal Cockcroft-Gault */}
          <div className="bg-white rounded-3xl border-2 border-[#7cd0db] p-6 shadow-2xs space-y-5">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex items-start gap-2.5">
                <Scale className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-display">
                    Aclaramiento de Creatinina Estimado (Cockcroft-Gault en Adultos)
                  </h3>
                  <span className="text-xs text-slate-500 block">
                    Ecuación clásica en mL/min con factor explícito · Sin conversión automática a dosis
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={resetCockcroftCalc}
                className="shrink-0 px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-medium text-slate-600 whitespace-nowrap cursor-pointer"
              >
                Limpiar
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Parámetros */}
              <div className="lg:col-span-7 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
                  Parámetros
                </div>
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="crAgeInput" className="block text-slate-700 font-medium mb-1">
                    Edad adulta (años):
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="crAgeInput"
                      type="number"
                      step="any"
                      value={crAgeInput}
                      onChange={(e) => setCrAgeInput(e.target.value)}
                      placeholder="Edad ≥ 18 años"
                      className={`w-full pr-14 pl-3 py-2 bg-slate-50 border rounded-lg font-mono text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                        cockcroftOutcome.fieldErrors.ageYears
                          ? 'border-rose-400 bg-rose-50/50 ring-1 ring-rose-300'
                          : 'border-slate-200'
                      }`}
                    />
                    <span className="absolute right-3 font-mono text-[11px] font-semibold text-slate-500 pointer-events-none">
                      años
                    </span>
                  </div>
                  {cockcroftOutcome.fieldErrors.ageYears ? (
                    <span className="text-[11px] text-rose-700 mt-1 block leading-tight">
                      {cockcroftOutcome.fieldErrors.ageYears}
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-500 mt-0.5 block">
                      Aplicable solo a personas adultas (≥ 18 años)
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="crWeightInput" className="block text-slate-700 font-medium mb-1">
                    Peso corporal (kg):
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="crWeightInput"
                      type="number"
                      step="any"
                      value={crWeightInput}
                      onChange={(e) => setCrWeightInput(e.target.value)}
                      placeholder="Ingrese peso en kg"
                      className={`w-full pr-12 pl-3 py-2 bg-slate-50 border rounded-lg font-mono text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                        cockcroftOutcome.fieldErrors.weightKg
                          ? 'border-rose-400 bg-rose-50/50 ring-1 ring-rose-300'
                          : 'border-slate-200'
                      }`}
                    />
                    <span className="absolute right-3 font-mono text-[11px] font-semibold text-slate-500 pointer-events-none">
                      kg
                    </span>
                  </div>
                  {cockcroftOutcome.fieldErrors.weightKg && (
                    <span className="text-[11px] text-rose-700 mt-1 block leading-tight">
                      {cockcroftOutcome.fieldErrors.weightKg}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="crSerumInput" className="block text-slate-700 font-medium mb-1">
                    Creatinina sérica (mg/dL):
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="crSerumInput"
                      type="number"
                      step="any"
                      value={crSerumInput}
                      onChange={(e) => setCrSerumInput(e.target.value)}
                      placeholder="Ingrese Cr en mg/dL"
                      className={`w-full pr-16 pl-3 py-2 bg-slate-50 border rounded-lg font-mono text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-teal-500 ${
                        cockcroftOutcome.fieldErrors.serumCreatinineMgDl
                          ? 'border-rose-400 bg-rose-50/50 ring-1 ring-rose-300'
                          : 'border-slate-200'
                      }`}
                    />
                    <span className="absolute right-3 font-mono text-[11px] font-semibold text-slate-500 pointer-events-none">
                      mg/dL
                    </span>
                  </div>
                  {cockcroftOutcome.fieldErrors.serumCreatinineMgDl && (
                    <span className="text-[11px] text-rose-700 mt-1 block leading-tight">
                      {cockcroftOutcome.fieldErrors.serumCreatinineMgDl}
                    </span>
                  )}
                </div>

                <div>
                  <span className="block text-slate-700 font-medium mb-1">
                    Factor de ecuación clásica (explícito):
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setCrClassicalFactor(1.0)}
                      aria-pressed={crClassicalFactor === 1.0}
                      className={`p-2 rounded-lg border text-xs font-semibold whitespace-nowrap cursor-pointer ${
                        crClassicalFactor === 1.0
                          ? 'bg-teal-50 border-teal-500 text-teal-900 ring-1 ring-teal-500'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Factor × 1,0 (Hombre)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCrClassicalFactor(0.85)}
                      aria-pressed={crClassicalFactor === 0.85}
                      className={`p-2 rounded-lg border text-xs font-semibold whitespace-nowrap cursor-pointer ${
                        crClassicalFactor === 0.85
                          ? 'bg-teal-50 border-teal-500 text-teal-900 ring-1 ring-teal-500'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Factor × 0,85 (Mujer)
                    </button>
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1 block font-mono">
                    ClCr = ((140 − edad) × peso) ÷ (72 × Cr) × factor
                  </span>
                </div>
              </div>
              </div>
              </div>

              {/* Right Column: Resultado */}
              <div className="lg:col-span-5 lg:border-l lg:border-[#cde6ea] lg:pl-6 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
                  Resultado
                </div>
            {/* Output Cockcroft */}
            {cockcroftOutcome.status === 'invalid' ? (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-300 text-xs text-rose-900 space-y-2">
                <div className="flex items-center gap-2 font-bold text-rose-950 text-sm">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>Parámetros de Cockcroft-Gault No Válidos</span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-[11px] text-rose-800">
                  {cockcroftOutcome.invalidMessages.map((err, idx) => (
                    <li key={idx}>{err}</li>
                  ))}
                </ul>
              </div>
            ) : cockcroftOutcome.status === 'incomplete' || !cockcroftOutcome.result ? (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2">
                <div className="flex items-center gap-2 font-semibold text-slate-900">
                  <Info className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Complete edad, peso, creatinina y factor explícito para estimar</span>
                </div>
                <ul className="list-disc pl-5 space-y-0.5 text-[11px] text-slate-600">
                  {cockcroftOutcome.missingFields.map((field, idx) => (
                    <li key={idx}>{field}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-900 uppercase tracking-wider">
                    Aclaramiento de Creatinina Estimado
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-teal-100 text-teal-900 font-semibold">
                    Factor aplicado: × {cockcroftOutcome.result.classicalFactor}
                  </span>
                </div>

                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold font-mono text-teal-700 tabular-nums">
                      {cockcroftOutcome.result.isRounded ? '≈ ' : ''}
                      {cockcroftOutcome.result.clearanceMlMin}
                    </span>
                    <span className="text-xs font-mono font-semibold text-slate-600">
                      {cockcroftOutcome.result.unit}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 block mt-0.5">
                    Cálculo: ((140 − {cockcroftOutcome.result.ageYears}) × {cockcroftOutcome.result.weightKg}) ÷ (72 × {cockcroftOutcome.result.serumCreatinineMgDl}) × {cockcroftOutcome.result.classicalFactor} = {formatExactDecimal(cockcroftOutcome.result.rawClearanceMlMin, 4)} mL/min
                  </span>
                </div>

                <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-950 font-medium">
                  Resultado educativo en mL/min: esta herramienta <strong>no convierte automáticamente el aclaramiento en una dosis o ajuste posológico</strong>. Cualquier decisión posológica exige validación clínica independiente y consulta de la ficha técnica oficial.
                </div>
              </div>
            )}
              </div>
            </div>

            {/* Limitaciones siempre visibles de Cockcroft-Gault */}
            <div className="pt-2 border-t border-slate-100 grid grid-cols-1 gap-2 text-[11px]">
              {COCKCROFT_GAULT_LIMITATIONS.map((limitation) => (
                <div
                  key={limitation.id}
                  className="p-2.5 rounded-lg bg-amber-50/70 border border-amber-200/80 text-amber-950"
                >
                  <strong className="block text-amber-900 mb-0.5">{limitation.title}</strong>
                  <span className="text-amber-900/90 leading-snug block">
                    {limitation.description}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Procedimiento de Reconstitución con Aforo (ISP Chile) */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <Beaker className="w-5 h-5 text-teal-600" />
              <div>
                <h3 className="text-base font-bold text-slate-900 font-display">
                  Guía Educativa de Reconstitución y Aforo de Suspensiones
                </h3>
                <span className="text-xs text-slate-500">
                  Instrucciones de apoyo formativo para entrega al paciente en farmacias comunitarias
                </span>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-700">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">1. Desprender el polvo seco:</strong>
                <span>Golpear la base del frasco para aflojar el polvo antes de incorporar el solvente.</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">2. Agregar agua potable hervida y fría en 2 tiempos:</strong>
                <span>Llenar hasta la mitad de la marca de aforo, agitar con energía, esperar reposo de espuma y completar exactamente hasta la línea o flecha de aforo.</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">3. Conservación y estabilidad:</strong>
                <span>El periodo de validez después de la reconstitución, la temperatura de almacenamiento y las condiciones de conservación dependen del producto específico. Verificar la ficha técnica y el folleto de información al paciente aprobados por el ISP antes de indicar las condiciones de conservación o la fecha de descarte. No extrapolar plazos entre medicamentos o marcas comerciales.</span>
              </div>
            </div>
          </div>

          {/* Chilean Standards Callout Banner */}
          <div className="lg:col-span-2 bg-gradient-to-r from-teal-500/10 via-teal-50 to-slate-50 rounded-2xl border border-teal-200 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-teal-200 text-teal-900 border border-teal-300">
                  Fuentes Oficiales de Medida en Chile
                </span>
                <span className="text-[10px] font-mono text-teal-800">
                  Ley de Pesos y Medidas · D.S. 466 Art. 34-41
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-900">
                ¿Necesitas consultar la normativa chilena completa de pesos, medidas y rotulación?
              </h4>
              <p className="text-xs text-slate-600 max-w-2xl">
                Accede al compendio con la jerarquía jurídica sanitaria, tablas oficiales del ISP, equivalencias de medidas caseras vs. jeringa graduada y farmacopeas reconocidas en Chile.
              </p>
            </div>

            {onOpenChileanStandards && (
              <button
                type="button"
                onClick={onOpenChileanStandards}
                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Abrir Compendio Legal de Medidas</span>
              </button>
            )}
          </div>
        </div>
        </div>
      )}

      {/* Tab 2: Vademécum & Verificador de Interacciones */}
      {activeTab === 'vademecum' && (
        <div className="space-y-8">
          {/* Interaction Checker Bar */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 font-display mb-1 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-600" />
              <span>Verificador Rápido de Interacciones Farmacológicas de Mostrador</span>
            </h3>
            <p className="text-xs text-slate-600 mb-4">
              Selecciona dos medicamentos para analizar su compatibilidad y riesgo de evento adverso (PRM).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Fármaco A:</label>
                <select
                  value={interactDrugA}
                  onChange={(e) => setInteractDrugA(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800"
                >
                  {VADEMECUM_DRUGS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}{d.regulatoryVerified ? ` (${d.commercialName})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Fármaco B:</label>
                <select
                  value={interactDrugB}
                  onChange={(e) => setInteractDrugB(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800"
                >
                  {VADEMECUM_DRUGS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}{d.regulatoryVerified ? ` (${d.commercialName})` : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Interaction Result Display */}
            <div
              className={`p-4 rounded-xl border text-xs leading-relaxed ${
                interactionAlert.severity === 'alta'
                  ? 'bg-rose-50 border-rose-300 text-rose-900'
                  : interactionAlert.severity === 'leve'
                  ? 'bg-amber-50 border-amber-200 text-amber-900'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-900'
              }`}
            >
              <div className="flex items-center gap-2 font-bold mb-1">
                {interactionAlert.severity === 'alta' ? (
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                )}
                <span className="uppercase tracking-wider">
                  Severidad: {interactionAlert.severity}
                </span>
              </div>
              <p>{interactionAlert.text}</p>
              <div className="mt-3 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                <span className="text-[11px] text-slate-500">¿Deseas verificar con el modelo farmacológico avanzado y ver la estructura molecular?</span>
                <button
                  onClick={() => (onOpenInteractions ? onOpenInteractions() : setIsLocalInteractionsOpen(true))}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Profundizar con IA & PubChem</span>
                </button>
              </div>
            </div>
          </div>

          {/* Vademecum Drug Explorer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Search list (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar principio activo, código ATC o familia..."
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div className="space-y-1.5 max-h-96 overflow-y-auto pr-1">
                {filteredDrugs.map((d) => {
                  const isSelected = selectedDrug.id === d.id;
                  return (
                    <button
                      key={d.id}
                      onClick={() => setSelectedDrug(d)}
                      className={`w-full text-left p-2.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-teal-50 border-teal-500 text-teal-950 font-semibold ring-1 ring-teal-500'
                          : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="font-bold">{d.name}</div>
                      <div className="text-[11px] text-slate-500">
                        {d.regulatoryVerified ? `${d.commercialName} · ` : ''}
                        {d.family}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Drug Details (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
              <div className="pb-3 border-b border-slate-100">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-teal-700 uppercase tracking-wide">
                    {selectedDrug.family} · {selectedDrug.therapeuticClass}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                    Material educativo independiente · No oficial
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-display mt-0.5">
                  {selectedDrug.name}
                </h3>
                <span className="text-xs text-slate-500">
                  Marcas comerciales: {selectedDrug.regulatoryVerified ? selectedDrug.commercialName : 'Por verificar'}
                </span>
              </div>

              {vademecumNotice && (
                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-950 text-xs flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>{vademecumNotice}</span>
                </div>
              )}

              <div className="space-y-3 text-xs leading-relaxed">
                <div>
                  <span className="font-semibold text-slate-800 block mb-0.5">Posología y Vía Habitual (Referencial):</span>
                  <p className="text-slate-600 bg-slate-50 p-2.5 rounded-md border border-slate-100">
                    {selectedDrug.standardDose} ({selectedDrug.route})
                  </p>
                </div>

                <div>
                  <span className="font-semibold text-slate-800 block mb-0.5">Consejo Farmacéutico de Mostrador:</span>
                  <p className="text-slate-600 bg-teal-50/50 p-2.5 rounded-md border border-teal-100">
                    {selectedDrug.dispensingAdvice}
                  </p>
                </div>

                {/* Chilean Regulatory Card */}
                <div className="p-3 rounded-lg bg-amber-50/70 border border-amber-200/90 text-xs space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-amber-200/60">
                    <span className="font-bold text-amber-950 uppercase tracking-wide">
                      Trazabilidad Regulatoria ({selectedDrug.regulatoryVerified ? 'Verificado' : 'Por verificar'})
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-amber-900">
                      Reg. ISP:{' '}
                      {selectedDrug.regulatoryVerified && selectedDrug.registroIsp
                        ? selectedDrug.registroIsp
                        : 'Por verificar'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div>
                      <span className="text-slate-600 block text-[11px]">Condición de Venta:</span>
                      <span className="font-bold text-slate-900">
                        {selectedDrug.regulatoryVerified ? selectedDrug.condicionVentaChile : 'Por verificar'}
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-600 block text-[11px]">Cobertura GES:</span>
                      <span className="font-bold text-slate-900">
                        {selectedDrug.regulatoryVerified ? (selectedDrug.gesStatus ?? 'Por verificar') : 'Por verificar'}
                      </span>
                    </div>

                    <div className="ml-auto flex items-center gap-1.5 bg-white border border-amber-300 px-2.5 py-1 rounded-md text-slate-800 font-semibold text-[11px]">
                      <span>
                        Bioequivalencia:{' '}
                        <strong>
                          {selectedDrug.regulatoryVerified
                            ? selectedDrug.bioequivalenteIsp
                              ? 'Verificada'
                              : 'Sin bioequivalencia verificada'
                            : 'Por verificar'}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-700 pt-1 border-t border-amber-200/50">
                    <span className="font-semibold">Fuente oficial y fecha de consulta: </span>
                    {selectedDrug.regulatoryVerified &&
                    selectedDrug.regulatorySourceUrl &&
                    selectedDrug.regulatoryVerifiedAt
                      ? `${selectedDrug.regulatorySourceName ? `${selectedDrug.regulatorySourceName} (${selectedDrug.regulatorySourceUrl})` : selectedDrug.regulatorySourceUrl} · ${selectedDrug.regulatoryVerifiedAt}`
                      : 'Por verificar (consultar ispch.cl / minsal.cl / bcn.cl)'}
                  </div>
                </div>

                <div>
                  <span className="font-semibold text-slate-800 block mb-0.5">Almacenamiento:</span>
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <ThermometerSnowflake className="w-3.5 h-3.5 text-teal-600" />
                    <span>{selectedDrug.storage}</span>
                  </div>
                </div>

                {selectedDrug.blackBoxWarning && (
                  <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-900">
                    <span className="font-bold block mb-0.5">Advertencia Crítica:</span>
                    <p>{selectedDrug.blackBoxWarning}</p>
                  </div>
                )}

                <div>
                  <span className="font-semibold text-slate-800 block mb-1">Interacciones de Mayor Alerta:</span>
                  <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                    {selectedDrug.majorInteractionsWith.map((inter, idx) => (
                      <li key={idx}>{inter}</li>
                    ))}
                  </ul>
                </div>

                {/* PDF & Ficha Técnica Actions */}
                <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2.5 bg-slate-50/80 -mx-6 -mb-6 p-4 rounded-b-xl">
                  <div className="text-2xs text-slate-500 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-teal-600" />
                    <span>Ficha educativa independiente (no oficial · verificar en fuente ISP)</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => handleDownloadVademecumPdf(selectedDrug)}
                      disabled={isGeneratingVademecumPdf}
                      className="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer disabled:opacity-50"
                      title={`Generar y descargar ficha educativa en PDF de ${selectedDrug.name}`}
                    >
                      <FileDown className="w-3.5 h-3.5 text-teal-200" />
                      <span>{isGeneratingVademecumPdf ? 'Generando PDF...' : 'Ficha Educativa PDF'}</span>
                    </button>

                    <button
                      onClick={() => handlePrintVademecumDrug(selectedDrug)}
                      className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-semibold text-xs flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                      title={`Imprimir ficha educativa A4 de ${selectedDrug.name}`}
                    >
                      <Printer className="w-3.5 h-3.5 text-slate-600" />
                      <span>Imprimir A4</span>
                    </button>

                    <button
                      onClick={() => handleOpenVademecumIspSheet(selectedDrug)}
                      className="px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                      title={`Ver ficha educativa completa de ${selectedDrug.name}`}
                    >
                      <BookOpen className="w-3.5 h-3.5 text-teal-600" />
                      <span>Ver Ficha</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Entrenador de Ojo Clínico LASA */}
      {activeTab === 'lasa' && (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-semibold text-teal-700 uppercase tracking-wide">
                  Reto de Discriminación Visual
                </span>
                <h3 className="text-lg font-bold text-slate-900 font-display">
                  Técnica Tall Man Lettering contra Medicamentos LASA
                </h3>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-500">Puntaje Acumulado</span>
                <div className="text-2xl font-bold font-mono text-teal-700 tabular-nums">
                  {lasaScore} pts
                </div>
              </div>
            </div>

            {/* Scenario Prompt */}
            <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800">
              <span className="font-bold text-slate-900 block mb-1">Situación Clínica:</span>
              <p className="leading-relaxed mb-2">
                Se requiere un medicamento para: <strong className="text-teal-900">{currentLasa.indicationA}</strong>.
              </p>
              <p className="text-slate-500">
                ¿Cuál de los dos medicamentos debes seleccionar evitando la confusión por apariencia o sonido similar?
              </p>
            </div>

            {/* Two Choices with Tall Man Lettering */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <button
                onClick={() => handleLasaChoice('A')}
                disabled={lasaSelectedChoice !== null}
                className={`p-5 rounded-xl border text-center transition-all cursor-pointer ${
                  lasaSelectedChoice === 'A'
                    ? 'border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500'
                    : 'border-slate-200 bg-white hover:border-teal-500 hover:bg-teal-50/30'
                }`}
              >
                <span className="text-xs text-slate-500 block mb-1">Opción 1</span>
                <span className="text-lg font-mono font-bold text-slate-900 block tracking-wide">
                  {currentLasa.tallManA}
                </span>
                <span className="text-xs text-slate-600 mt-2 block">{currentLasa.indicationA}</span>
              </button>

              <button
                onClick={() => handleLasaChoice('B')}
                disabled={lasaSelectedChoice !== null}
                className={`p-5 rounded-xl border text-center transition-all cursor-pointer ${
                  lasaSelectedChoice === 'B'
                    ? 'border-rose-400 bg-rose-50'
                    : 'border-slate-200 bg-white hover:border-teal-500 hover:bg-teal-50/30'
                }`}
              >
                <span className="text-xs text-slate-500 block mb-1">Opción 2</span>
                <span className="text-lg font-mono font-bold text-slate-900 block tracking-wide">
                  {currentLasa.tallManB}
                </span>
                <span className="text-xs text-slate-600 mt-2 block">{currentLasa.indicationB}</span>
              </button>
            </div>

            {/* Feedback and prevention tip */}
            {lasaSelectedChoice && (
              <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 text-xs mb-5">
                <div className="flex items-center gap-1.5 font-bold text-teal-900 mb-1">
                  {lasaSelectedChoice === 'A' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>¡Excelente discriminación visual! (+10 pts)</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-rose-600" />
                      <span>Confusión evitada en simulación. Riesgo: {currentLasa.riskB}</span>
                    </>
                  )}
                </div>
                <p className="text-slate-700 leading-relaxed mb-2">
                  <strong>Mecanismo de Confusión:</strong> {currentLasa.confusionMechanism}
                </p>
                <p className="text-teal-900 font-medium">
                  <strong>Estrategia de Prevención:</strong> {currentLasa.preventionTip}
                </p>
              </div>
            )}

            {/* Next challenge button */}
            {lasaSelectedChoice && (
              <div className="flex justify-end pt-2">
                <button
                  onClick={handleNextLasa}
                  className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
                >
                  Siguiente Desafío LASA
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 4: Validador Normativo de Recetas y Legislación Chilena */}
      {activeTab === 'normativa-chile' && (
        <div className="space-y-8">
          {/* Header Banner */}
          <div className="p-5 rounded-xl bg-gradient-to-r from-slate-900 via-slate-800 to-teal-950 text-white shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-teal-500/20 text-teal-300 border border-teal-500/30">
                    Marco Regulatorio Sanitario Chileno
                  </span>
                  <span className="text-xs text-slate-400">MINSAL · ISP · SEREMI</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold font-display text-white">
                  Validador de Recetas y Fiscalización en Mostrador (D.S. 466, 404, 405 y Ley 20.724)
                </h3>
                <p className="text-xs text-slate-300 max-w-2xl">
                  Herramienta interactiva para que el Técnico de Nivel Superior (TENS) en Farmacia verifique en tiempo real las condiciones legales de venta, plazos de validez temporal y requisitos obligatorios antes de dispensar.
                </p>
              </div>
              <div className="p-3 bg-white/10 rounded-xl backdrop-blur-xs border border-white/10 shrink-0 text-center">
                <span className="block text-[11px] text-teal-200 uppercase font-semibold">Vigencia D.S. 404 / 405</span>
                <span className="block text-2xl font-mono font-bold text-white">30 Días</span>
                <span className="block text-[10px] text-slate-300">Recetas Cheque y Controladas</span>
              </div>
            </div>
          </div>

          {/* Sub-tab navigation within Normativa Chile */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-100 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setNormativaSubTab('flashcards')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                normativaSubTab === 'flashcards'
                  ? 'bg-teal-700 text-white shadow-sm ring-1 ring-teal-600'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Flashcards de Repaso (D.S. 466 & Ley de Fármacos)</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-teal-500/20 text-teal-200 border border-teal-400/30">
                14 Fichas 3D
              </span>
            </button>

            <button
              type="button"
              onClick={() => setNormativaSubTab('validador')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                normativaSubTab === 'validador'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Simulador Validador de Recetas</span>
            </button>

            <button
              type="button"
              onClick={() => setNormativaSubTab('faq')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                normativaSubTab === 'faq'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Preguntas Frecuentes (FAQ Normativa)</span>
            </button>
          </div>

          {normativaSubTab === 'flashcards' && (
            <FlashcardsRepaso />
          )}

          {normativaSubTab === 'faq' && (
            <FAQToolkit />
          )}

          {normativaSubTab === 'validador' && (
            /* Interactive Recipe Verification Sandbox */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Form & Conditions (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-teal-600" />
                  <h4 className="text-base font-bold text-slate-900 font-display">
                    Simulador de Verificación de Receta Médica
                  </h4>
                </div>
                <span className="text-xs font-mono text-slate-500">Formulario Auditor</span>
              </div>

              {/* 1. Condition of sale selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">
                  1. Condición de Venta del Producto (Catálogo ISP)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => setRxType('VD')}
                    className={`p-3 rounded-lg border text-left cursor-pointer transition-all ${
                      rxType === 'VD'
                        ? 'border-teal-600 bg-teal-50/50 text-teal-950 font-semibold'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <span className="block font-bold">Venta Directa (VD)</span>
                    <span className="text-[11px] text-slate-500 font-normal">Sin receta (Paracetamol, Povidona, etc.)</span>
                  </button>

                  <button
                    onClick={() => setRxType('R')}
                    className={`p-3 rounded-lg border text-left cursor-pointer transition-all ${
                      rxType === 'R'
                        ? 'border-teal-600 bg-teal-50/50 text-teal-950 font-semibold'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <span className="block font-bold">Receta Simple (R)</span>
                    <span className="text-[11px] text-slate-500 font-normal">Antihipertensivos, AINEs, Hipoglicemiantes</span>
                  </button>

                  <button
                    onClick={() => setRxType('RR_AB')}
                    className={`p-3 rounded-lg border text-left cursor-pointer transition-all ${
                      rxType === 'RR_AB'
                        ? 'border-teal-600 bg-teal-50/50 text-teal-950 font-semibold'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <span className="block font-bold">Receta Retenida Antibióticos (RR)</span>
                    <span className="text-[11px] text-slate-500 font-normal">Sin control de stock. Archivo cronológico 1 año</span>
                  </button>

                  <button
                    onClick={() => setRxType('RR_PSI')}
                    className={`p-3 rounded-lg border text-left cursor-pointer transition-all ${
                      rxType === 'RR_PSI'
                        ? 'border-amber-600 bg-amber-50/60 text-amber-950 font-semibold'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <span className="block font-bold">Receta Retenida Psicotrópicos (RR)</span>
                    <span className="text-[11px] text-slate-500 font-normal">D.S. 405 Lista IV (Clonazepam, Diazepam, Tramadol)</span>
                  </button>

                  <button
                    onClick={() => setRxType('RCH')}
                    className={`p-3 rounded-lg border text-left cursor-pointer transition-all sm:col-span-2 ${
                      rxType === 'RCH'
                        ? 'border-rose-600 bg-rose-50/60 text-rose-950 font-semibold'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <span className="block font-bold">Receta Cheque Oficial (RCh)</span>
                    <span className="text-[11px] text-slate-500 font-normal">D.S. 404 Estupefacientes (Morfina, Fentanilo) y D.S. 405 Lista II (Metilfenidato). Talonario MINSAL</span>
                  </button>
                </div>
              </div>

              {/* 2. Recipe Date / Days elapsed */}
              {rxType !== 'VD' && (() => {
                const hasStatutory30DayLimit = rxType === 'RR_PSI' || rxType === 'RCH';
                return (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-teal-600" />
                      2. Antigüedad de la Prescripción (Días desde Emisión)
                    </label>
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                      rxDaysAgo <= 30
                        ? 'bg-emerald-100 text-emerald-800'
                        : hasStatutory30DayLimit
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {rxDaysAgo} días {rxDaysAgo > 30 ? (hasStatutory30DayLimit ? '(VENCIDA · D.S. 404/405)' : '(> 30 DÍAS · EVALUAR CON QF)') : '(VIGENTE)'}
                    </span>
                  </div>

                  <input
                    type="range"
                    min="1"
                    max="45"
                    value={rxDaysAgo}
                    onChange={(e) => setRxDaysAgo(parseInt(e.target.value, 10))}
                    className="w-full accent-teal-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                    <span>1 día (Recién emitida)</span>
                    <span className="font-bold text-slate-800">
                      {hasStatutory30DayLimit ? 'Límite D.S. 404/405: 30 Días' : 'Referencia 30 días (No caduca automático)'}
                    </span>
                    <span>45 días</span>
                  </div>
                </div>
                );
              })()}

              {/* 3. Checklist of Legal Requirements */}
              {rxType !== 'VD' && (
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                    3. Cotejo de Requisitos Obligatorios en el Documento
                  </label>

                  <div className="space-y-2 text-xs">
                    <label className="flex items-start gap-2.5 p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={hasDoctorRUT}
                        onChange={(e) => setHasDoctorRUT(e.target.checked)}
                        className="mt-0.5 accent-teal-600 rounded"
                      />
                      <div>
                        <span className="font-semibold text-slate-800 block">Identificación del Prescriptor con RUT y Registro SIS</span>
                        <span className="text-[11px] text-slate-500">Médico Cirujano, Cirujano Dentista o Matrona habilitado en la Superintendencia de Salud.</span>
                      </div>
                    </label>

                    <label className="flex items-start gap-2.5 p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={hasDCI}
                        onChange={(e) => setHasDCI(e.target.checked)}
                        className="mt-0.5 accent-teal-600 rounded"
                      />
                      <div>
                        <span className="font-semibold text-slate-800 block">Prescripción por Denominación Común Internacional (DCI)</span>
                        <span className="text-[11px] text-slate-500">Exigencia obligatoria según la Ley N° 20.724 (Ley de Fármacos).</span>
                      </div>
                    </label>

                    <label className="flex items-start gap-2.5 p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={hasPosologyDuration}
                        onChange={(e) => setHasPosologyDuration(e.target.checked)}
                        className="mt-0.5 accent-teal-600 rounded"
                      />
                      <div>
                        <span className="font-semibold text-slate-800 block">Posología y Duración Clara del Tratamiento</span>
                        <span className="text-[11px] text-slate-500">Dosis por toma, intervalo horario y días de tratamiento (máx 30 días en psicotrópicos D.S. 405).</span>
                      </div>
                    </label>

                    <label className="flex items-start gap-2.5 p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={hasStampSignature}
                        onChange={(e) => setHasStampSignature(e.target.checked)}
                        className="mt-0.5 accent-teal-600 rounded"
                      />
                      <div>
                        <span className="font-semibold text-slate-800 block">Firma y Timbre del Profesional (o Firma Electrónica Avanzada)</span>
                        <span className="text-[11px] text-slate-500">Autenticidad formal del prescriptor exigida por el D.S. 466.</span>
                      </div>
                    </label>

                    {(rxType === 'RR_PSI' || rxType === 'RCH') && (
                      <label className="flex items-start gap-2.5 p-2.5 rounded-lg border border-amber-200 bg-amber-50/40 hover:bg-amber-50 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={hasBuyerRUT}
                          onChange={(e) => setHasBuyerRUT(e.target.checked)}
                          className="mt-0.5 accent-amber-600 rounded"
                        />
                        <div>
                          <span className="font-semibold text-amber-950 block">Registro Obligatorio del RUT y Firma del Adquirente (D.S. 404/405)</span>
                          <span className="text-[11px] text-amber-800">Cédula de identidad chilena para descarga en Libro Oficial de Control.</span>
                        </div>
                      </label>
                    )}

                    <label className="flex items-start gap-2.5 p-2.5 rounded-lg border border-teal-200 bg-teal-50/30 hover:bg-teal-50/60 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={informedBioequivalent}
                        onChange={(e) => setInformedBioequivalent(e.target.checked)}
                        className="mt-0.5 accent-teal-600 rounded"
                      />
                      <div>
                        <span className="font-semibold text-teal-950 block">Deber de Información de Alternativa Bioequivalente (Ley de Fármacos)</span>
                        <span className="text-[11px] text-teal-800">Informar al usuario cuando exista alternativa bioequivalente certificada por el ISP vigente.</span>
                      </div>
                    </label>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Dynamic Verdict & Action Guide (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              {/* Verdict Card */}
              {(() => {
                const hasStatutory30DayLimit = rxType === 'RR_PSI' || rxType === 'RCH';
                const isExpired = hasStatutory30DayLimit && rxDaysAgo > 30;
                const needsClinicalReview = (rxType === 'R' || rxType === 'RR_AB') && rxDaysAgo > 30;
                const isMissingBasics = rxType !== 'VD' && (!hasDoctorRUT || !hasDCI || !hasPosologyDuration || !hasStampSignature);
                const isMissingBuyer = (rxType === 'RR_PSI' || rxType === 'RCH') && !hasBuyerRUT;

                let status: 'APROBADO' | 'VENCIDA' | 'REVISION_QF' | 'INCOMPLETA' = 'APROBADO';
                if (isExpired) {
                  status = 'VENCIDA';
                } else if (isMissingBasics || isMissingBuyer) {
                  status = 'INCOMPLETA';
                } else if (needsClinicalReview) {
                  status = 'REVISION_QF';
                }

                return (
                  <div className={`rounded-xl border p-5 shadow-xs ${
                    status === 'APROBADO'
                      ? 'bg-emerald-50/80 border-emerald-300'
                      : status === 'VENCIDA'
                      ? 'bg-rose-50/80 border-rose-300'
                      : 'bg-amber-50/80 border-amber-300'
                  }`}>
                    <div className="flex items-start gap-3 mb-3">
                      {status === 'APROBADO' && <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />}
                      {status === 'VENCIDA' && <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />}
                      {(status === 'INCOMPLETA' || status === 'REVISION_QF') && <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />}

                      <div>
                        <span className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
                          status === 'APROBADO' ? 'text-emerald-800' : status === 'VENCIDA' ? 'text-rose-800' : 'text-amber-800'
                        }`}>
                          Dictamen de Dispensación
                        </span>
                        <h4 className={`text-base font-bold font-display ${
                          status === 'APROBADO' ? 'text-emerald-950' : status === 'VENCIDA' ? 'text-rose-950' : 'text-amber-950'
                        }`}>
                          {status === 'APROBADO' && 'Receta Conforme para Dispensación'}
                          {status === 'VENCIDA' && 'Receta Caducada (D.S. 404 / D.S. 405)'}
                          {status === 'REVISION_QF' && 'Antigüedad > 30 Días: Evaluación Clínica y Consulta al QF'}
                          {status === 'INCOMPLETA' && 'Observación Sanitaria: Requisitos Faltantes'}
                        </h4>
                      </div>
                    </div>

                    <p className="text-xs text-slate-700 leading-relaxed mb-4">
                      {status === 'APROBADO' && (
                        rxType === 'VD'
                          ? 'Producto de Venta Directa autorizado por el ISP. Procede a brindar consejo farmacéutico sobre dosis máxima y precauciones.'
                          : rxType === 'RR_PSI'
                          ? 'Receta vigente y completa. Procede a retener el documento original, timbrar, anotar el RUT del adquirente y descargar del stock en el Libro de Psicotrópicos.'
                          : rxType === 'RCH'
                          ? 'Receta Cheque formal vigente. Exige exhibición de Cédula de Identidad chilena, verifica folio correlativo del talonario y archiva para fiscalización de la SEREMI.'
                          : 'Receta simple o retenida de antibióticos conforme en los antecedentes ingresados. Si corresponde a receta retenida, archivar por al menos 1 año según D.S. 466 Art. 21.'
                      )}
                      {status === 'VENCIDA' && (
                        `La receta tiene ${rxDaysAgo} días desde su emisión. El plazo legal de 30 días rige expresamente para recetas cheque (D.S. 404 Art. 26) y recetas retenidas de psicotrópicos (D.S. 405 Art. 23). No debe dispensarse; derive al Químico Farmacéutico y oriente nueva prescripción médica.`
                      )}
                      {status === 'REVISION_QF' && (
                        `La receta tiene ${rxDaysAgo} días desde su emisión. El plazo legal de 30 días de los D.S. 404 y 405 no aplica automáticamente a toda receta simple o de antibiótico; sin embargo, por la antigüedad de la prescripción, se recomienda evaluación clínica vigente y consultar al Químico Farmacéutico sobre los requisitos de dispensación.`
                      )}
                      {status === 'INCOMPLETA' && (
                        'Faltan datos regulatorios esenciales (RUT del prescriptor, DCI, posología o RUT del adquirente). No se puede dispensar hasta que el prescriptor o paciente regularice los antecedentes exigidos por la normativa.'
                      )}
                    </p>

                    <div className="p-3 rounded-lg bg-white/70 border border-slate-200/60 text-[11px] space-y-1">
                      <div className="flex justify-between font-mono">
                        <span className="text-slate-500">Base Regulatoria:</span>
                        <span className="font-bold text-slate-800">
                          {rxType === 'RR_PSI' ? 'D.S. N° 405 / D.S. 466' : rxType === 'RCH' ? 'D.S. N° 404 / D.S. 405' : rxType === 'RR_AB' ? 'D.S. N° 466 / Condición ISP' : 'Código Sanitario / D.S. 466'}
                        </span>
                      </div>
                      <div className="flex justify-between font-mono">
                        <span className="text-slate-500">Supervisión:</span>
                        <span className="font-bold text-teal-800">Químico Farmacéutico (DT)</span>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Regulatory Quick Reference Guide */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4 text-xs">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                  <Building2 className="w-4 h-4 text-teal-600" />
                  <h4 className="font-bold text-slate-900 font-display">
                    Guía Rápida de Legislación Sanitaria Chilena
                  </h4>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="font-bold text-slate-800 block mb-0.5">Decreto Supremo N° 466 (Farmacias)</span>
                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      Reglamento que rige a farmacias como centros de salud. Exige Director Técnico Químico Farmacéutico permanente, Petitorio Mínimo obligatorio y Libro de Recetas.
                    </p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="font-bold text-slate-800 block mb-0.5">Decretos Supremos N° 404 & 405 (Estupefacientes y Psicotrópicos)</span>
                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      Control estricto de Psicotrópicos (Lista IV: benzodiazepinas) bajo Receta Retenida con libro oficial, y Estupefacientes (Lista I) bajo Receta Cheque oficial MINSAL. Custodia bajo llave.
                    </p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="font-bold text-slate-800 block mb-0.5">Ley N° 20.724 (Ley de Fármacos)</span>
                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      Obliga la prescripción por DCI, certificación de Bioequivalencia ISP (franja amarilla) y prohíbe terminantemente la &quot;canela&quot; o comisiones comerciales por inducir marcas (Art. 100 Código Sanitario).
                    </p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="font-bold text-slate-800 block mb-0.5">RED-RAM del Instituto de Salud Pública (ISP)</span>
                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      Centro Nacional de Farmacovigilancia de Chile. Plataforma digital para reportar toda sospecha de reacción adversa a medicamentos (SRAM) y fallas de calidad.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          )}
        </div>
      )}

      {/* Tab: Glosario de Términos ISP, D.S. 466 y Ley de Fármacos */}
      {activeTab === 'glosario' && (
        <ClinicalGlossary onAskPreceptor={onAskPreceptor} />
      )}

      {/* AI Clinical Tool Modals */}
      <AIInteractionsModal
        isOpen={isLocalInteractionsOpen}
        onClose={() => setIsLocalInteractionsOpen(false)}
      />
      <AIPrescriptionAuditorModal
        isOpen={isLocalAuditorOpen}
        onClose={() => setIsLocalAuditorOpen(false)}
      />

      {/* Bottom Legal & Educational Strip (computador-3.png) */}
      <div className="rounded-2xl bg-[#f1f6f8] border border-[#cde6ea] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#355070]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-semibold text-[#08203e]">Marco sanitario: DFL 725 y D.S. 466</span>
          <span aria-hidden="true">·</span>
          {onOpenAIPrecautions ? (
            <button
              type="button"
              onClick={onOpenAIPrecautions}
              className="text-[#0e9aa7] hover:text-[#08203e] font-semibold underline underline-offset-2 cursor-pointer"
            >
              Precauciones de uso de IA
            </button>
          ) : (
            <span>Precauciones de uso de IA</span>
          )}
        </div>
        <span>Cálculos educativos, sin prescripción · Usa datos ficticios en los casos.</span>
      </div>

      {/* Vademecum ISP Drug Sheet Modal */}
      <ISPDrugDetailModal
        sheet={selectedVademecumIspSheet}
        isOpen={isVademecumIspModalOpen}
        onClose={() => {
          setIsVademecumIspModalOpen(false);
          setSelectedVademecumIspSheet(null);
        }}
        onAskPreceptor={onAskPreceptor}
      />
    </div>
  );
};
