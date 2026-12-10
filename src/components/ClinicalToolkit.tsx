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

interface ClinicalToolkitProps {
  onOpenInteractions?: () => void;
  onOpenPrescriptionAuditor?: () => void;
  onAskPreceptor?: (drugName: string) => void;
  onOpenAIPrecautions?: () => void;
  onOpenChileanStandards?: () => void;
}

export const ClinicalToolkit: React.FC<ClinicalToolkitProps> = ({
  onOpenInteractions,
  onOpenPrescriptionAuditor,
  onAskPreceptor,
  onOpenAIPrecautions,
  onOpenChileanStandards,
}) => {
  const [activeTab, setActiveTab] = useState<'fichas-isp' | 'calc' | 'vademecum' | 'glosario' | 'lasa' | 'normativa-chile'>('fichas-isp');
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

  // Pediatric Calc State
  const [dosingMode, setDosingMode] = useState<'mg_kg_day' | 'mg_kg_dose'>('mg_kg_day');
  const [weightKg, setWeightKg] = useState<number | ''>(14);
  const [doseMgPerKgDay, setDoseMgPerKgDay] = useState<number | ''>(50);
  const [doseMgPerKgDose, setDoseMgPerKgDose] = useState<number | ''>(15);
  const [dosesPerDay, setDosesPerDay] = useState<number>(3); // every 8 hours
  const [syrupMgPer5ml, setSyrupMgPer5ml] = useState<number>(250);
  const [bottleTotalMl, setBottleTotalMl] = useState<number>(120);

  // Infusion Calc State
  const [infusionVolumeMl, setInfusionVolumeMl] = useState<number | ''>(500);
  const [infusionHours, setInfusionHours] = useState<number | ''>(6);
  const [dropFactor, setDropFactor] = useState<number>(20); // 20 = macro, 60 = micro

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

  // Pediatric Calculations con validación estricta de entradas finitas y positivas
  const safeDosesPerDay = Math.max(1, dosesPerDay || 1);
  const concentrationPerMl = (syrupMgPer5ml || 0) / 5; // e.g. 250 / 5 = 50 mg/ml
  const safeConcentrationPerMl = Math.max(0.001, concentrationPerMl);

  const activeDoseValue = dosingMode === 'mg_kg_day' ? doseMgPerKgDay : doseMgPerKgDose;

  // Validación granular de campos
  const validationErrors: string[] = [];

  const isWeightValid =
    typeof weightKg === 'number' && Number.isFinite(weightKg) && weightKg > 0;
  if (weightKg === '' || weightKg === undefined || weightKg === null) {
    validationErrors.push('Peso del paciente: este campo es requerido (ingrese un valor en kg).');
  } else if (!isWeightValid) {
    validationErrors.push('Peso del paciente: debe ser un número finito mayor a 0 kg.');
  }

  // Detección y bloqueo estricto de peso fuera de intervalo operativo provisional (3 a 50 kg)
  // 3 kg y 50 kg constituyen límites operativos provisionales de esta herramienta pedagógica, no límites clínicos universales.
  const isWeightOperative =
    isWeightValid && (weightKg as number) >= 3 && (weightKg as number) <= 50;

  if (isWeightValid && !isWeightOperative) {
    validationErrors.push(
      (weightKg as number) < 3
        ? `Límite operativo inferior (3 kg): El peso ingresado (${weightKg} kg) es inferior al límite operativo de 3 kg de esta herramienta. En neonatos o lactantes menores de 3 kg se requiere evaluación y protocolo clínico especializado de neonatología. Cálculo bloqueado por seguridad.`
        : `Límite operativo superior (50 kg): El peso ingresado (${weightKg} kg) es superior al límite operativo de 50 kg de esta herramienta. En pacientes cercanos o superiores al peso adulto no deben extrapolarse dosis pediátricas de jarabes; evalúe la presentación oral para adultos. Cálculo bloqueado por seguridad.`
    );
  }

  const isDoseValid =
    typeof activeDoseValue === 'number' && Number.isFinite(activeDoseValue) && activeDoseValue > 0;
  if (activeDoseValue === '' || activeDoseValue === undefined || activeDoseValue === null) {
    validationErrors.push(
      dosingMode === 'mg_kg_day'
        ? 'Dosis diaria total: este campo es requerido (mg/kg/día).'
        : 'Dosis por toma: este campo es requerido (mg/kg/dosis).'
    );
  } else if (!isDoseValid) {
    validationErrors.push(
      dosingMode === 'mg_kg_day'
        ? 'Dosis diaria total: debe ser un número finito mayor a 0 mg/kg/día.'
        : 'Dosis por toma: debe ser un número finito mayor a 0 mg/kg/dosis.'
    );
  }

  const isDosesPerDayValid =
    typeof dosesPerDay === 'number' && Number.isFinite(dosesPerDay) && dosesPerDay > 0;
  if (!isDosesPerDayValid) {
    validationErrors.push('Frecuencia de tomas: seleccione una frecuencia válida mayor a 0 tomas/día.');
  }

  const isSyrupMgValid =
    typeof syrupMgPer5ml === 'number' && Number.isFinite(syrupMgPer5ml) && syrupMgPer5ml > 0;
  if (!isSyrupMgValid) {
    validationErrors.push('Concentración del jarabe: seleccione una concentración válida mayor a 0 mg/5 mL.');
  }

  const isBottleTotalMlValid =
    typeof bottleTotalMl === 'number' && Number.isFinite(bottleTotalMl) && bottleTotalMl > 0;
  if (!isBottleTotalMlValid) {
    validationErrors.push('Volumen comercial del frasco: seleccione un volumen válido mayor a 0 mL.');
  }

  const isInputValid =
    isWeightValid &&
    isWeightOperative &&
    isDoseValid &&
    isDosesPerDayValid &&
    isSyrupMgValid &&
    isBottleTotalMlValid;

  let rawTotalDailyMg = 0;
  let rawMgPerDose = 0;
  let rawMlPerDose = 0;
  let rawDailyTotalMl = 0;
  let rawBottleDurationDays = 0;

  if (isInputValid) {
    const validDose = activeDoseValue as number;
    const validWeight = weightKg as number;
    if (dosingMode === 'mg_kg_day') {
      // Modalidad 1: Dosis Diaria Total (mg/kg/día) -> Se fracciona equitativamente entre las tomas
      rawTotalDailyMg = validWeight * validDose;
      rawMgPerDose = rawTotalDailyMg / safeDosesPerDay;
      rawMlPerDose = rawMgPerDose / safeConcentrationPerMl;
      rawDailyTotalMl = rawTotalDailyMg / safeConcentrationPerMl;
    } else {
      // Modalidad 2: Dosis por Toma (mg/kg/dosis) -> Cantidad completa por toma, NO se divide por tomas
      rawMgPerDose = validWeight * validDose;
      rawTotalDailyMg = rawMgPerDose * safeDosesPerDay; // Consumo acumulado proyectado en 24h
      rawMlPerDose = rawMgPerDose / safeConcentrationPerMl;
      rawDailyTotalMl = rawMlPerDose * safeDosesPerDay;
    }
    const safeDailyTotalMl = Math.max(0.001, rawDailyTotalMl);
    rawBottleDurationDays = bottleTotalMl / safeDailyTotalMl;
  }

  // Valores formateados para presentación clínica (redondeo exclusivo en capa visual)
  const totalDailyMg = Number.isInteger(rawTotalDailyMg)
    ? rawTotalDailyMg
    : Number(rawTotalDailyMg.toFixed(1));
  const mgPerDose = Number(rawMgPerDose.toFixed(1));
  const mlPerDose = Number(rawMlPerDose.toFixed(1));
  const dailyTotalMl = Number(rawDailyTotalMl.toFixed(1));
  const bottleDurationDays = Number(rawBottleDurationDays.toFixed(1));

  // Banderas para identificar visualmente resultados aproximados con símbolo ≈
  const isMgPerDoseApprox = Math.abs(rawMgPerDose - mgPerDose) > 1e-4;
  const isMlPerDoseApprox = Math.abs(rawMlPerDose - mlPerDose) > 1e-4;
  const isDailyTotalMlApprox = Math.abs(rawDailyTotalMl - dailyTotalMl) > 1e-4;
  const isBottleDurationApprox =
    Math.abs(rawBottleDurationDays - bottleDurationDays) > 1e-4 ||
    !Number.isInteger(rawBottleDurationDays);

  // Formato del volumen matemático calculado sin truncar (hasta 4 decimales)
  const rawMlPerDoseFormatted = Number(rawMlPerDose.toFixed(4)).toString();

  // Infusion Calculations & Validaciones Estrictas (Sin sustituciones silenciosas)
  const infusionValidationErrors: string[] = [];

  let isInfusionVolumeValid = false;
  if (infusionVolumeMl === '' || infusionVolumeMl === undefined || infusionVolumeMl === null) {
    infusionValidationErrors.push('Volumen de solución: este campo es requerido (ingrese un valor en mL).');
  } else if (typeof infusionVolumeMl !== 'number' || !Number.isFinite(infusionVolumeMl) || Number.isNaN(infusionVolumeMl)) {
    infusionValidationErrors.push('Volumen de solución: debe ser un número finito válido.');
  } else if (infusionVolumeMl <= 0) {
    infusionValidationErrors.push('Volumen de solución: debe ser mayor a 0 mL (no se admiten valores nulos ni negativos).');
  } else {
    isInfusionVolumeValid = true;
  }

  let isInfusionHoursValid = false;
  if (infusionHours === '' || infusionHours === undefined || infusionHours === null) {
    infusionValidationErrors.push('Tiempo de infusión: este campo es requerido (ingrese un valor en horas).');
  } else if (typeof infusionHours !== 'number' || !Number.isFinite(infusionHours) || Number.isNaN(infusionHours)) {
    infusionValidationErrors.push('Tiempo de infusión: debe ser un número finito válido.');
  } else if (infusionHours <= 0) {
    infusionValidationErrors.push('Tiempo de infusión: debe ser mayor a 0 horas (no se admiten valores nulos ni negativos).');
  } else {
    isInfusionHoursValid = true;
  }

  const isDropFactorValid = dropFactor === 20 || dropFactor === 60;
  if (!isDropFactorValid) {
    infusionValidationErrors.push('Factor de goteo: seleccione macrogotero (20 gtt/mL) o microgotero (60 gtt/mL).');
  }

  const isInfusionInputValid = isInfusionVolumeValid && isInfusionHoursValid && isDropFactorValid;

  const mlPerHour: number | null = isInfusionInputValid
    ? Number(((infusionVolumeMl as number) / (infusionHours as number)).toFixed(1))
    : null;

  const dropsPerMinute: number | null = isInfusionInputValid
    ? Math.round(
        ((infusionVolumeMl as number) * dropFactor) / ((infusionHours as number) * 60)
      )
    : null;

  // Cockcroft-Gault Renal Calc State (Adultos)
  const [crAge, setCrAge] = useState<number | ''>(65);
  const [crWeight, setCrWeight] = useState<number | ''>(68);
  const [crSerum, setCrSerum] = useState<number | ''>(1.2);
  const [crGender, setCrGender] = useState<'M' | 'F'>('M');

  // Validaciones de seguridad para datos de entrada Cockcroft-Gault (adultos)
  let crAgeError: string | null = null;
  if (crAge === '' || crAge === undefined || crAge === null) {
    crAgeError = 'Edad requerida: Ingrese la edad del paciente en años (≥ 18 años).';
  } else if (typeof crAge !== 'number' || !Number.isFinite(crAge) || Number.isNaN(crAge)) {
    crAgeError = 'Edad no válida: Ingrese un valor numérico finito.';
  } else if (crAge <= 0) {
    crAgeError = 'Edad no válida: La edad debe ser mayor a 0 años.';
  } else if (crAge < 18) {
    crAgeError = 'Edad fuera de rango: Cockcroft-Gault aplica exclusivamente a pacientes adultos (≥ 18 años). Para pediatría use Schwartz.';
  } else if (crAge > 120) {
    crAgeError = 'Edad fuera de rango: Ingrese una edad fisiológicamente plausible (≤ 120 años).';
  }

  let crWeightError: string | null = null;
  if (crWeight === '' || crWeight === undefined || crWeight === null) {
    crWeightError = 'Peso corporal requerido: Ingrese el peso del paciente en kg.';
  } else if (typeof crWeight !== 'number' || !Number.isFinite(crWeight) || Number.isNaN(crWeight)) {
    crWeightError = 'Peso no válido: Ingrese un valor numérico finito.';
  } else if (crWeight <= 0) {
    crWeightError = 'Peso no válido: El peso corporal debe ser un número positivo mayor a 0 kg.';
  } else if (crWeight > 350) {
    crWeightError = 'Peso fuera de rango: Ingrese un peso corporal clínicamente plausible (≤ 350 kg).';
  }

  let crSerumError: string | null = null;
  if (crSerum === '' || crSerum === undefined || crSerum === null) {
    crSerumError = 'Creatinina sérica requerida: Ingrese el valor plasmático en mg/dL.';
  } else if (typeof crSerum !== 'number' || !Number.isFinite(crSerum) || Number.isNaN(crSerum)) {
    crSerumError = 'Creatinina no válida: Ingrese un valor numérico finito.';
  } else if (crSerum <= 0) {
    crSerumError = 'Creatinina no válida: La creatinina sérica debe ser mayor a 0 mg/dL (evita división por cero y valores no fisiológicos).';
  } else if (crSerum > 25) {
    crSerumError = 'Creatinina fuera de rango: Ingrese un valor de creatinina sérica clínicamente plausible (≤ 25 mg/dL).';
  }

  const adultValidationErrors: string[] = [];
  if (crAgeError) adultValidationErrors.push(crAgeError);
  if (crWeightError) adultValidationErrors.push(crWeightError);
  if (crSerumError) adultValidationErrors.push(crSerumError);

  const isAdultCalcValid =
    crAgeError === null && crWeightError === null && crSerumError === null;

  const creatinineClearance: number | null = isAdultCalcValid
    ? Number(
        (
          (((140 - (crAge as number)) * (crWeight as number)) / (72 * (crSerum as number))) *
          (crGender === 'F' ? 0.85 : 1.0)
        ).toFixed(1)
      )
    : null;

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
            Herramientas Clínicas de Mostrador y Hospital
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Calculadora farmacéutica de dosimetría, vademécum rápido, entrenador LASA y validador de normativa chilena (ISP / D.S. 466).
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg">
          <button
            onClick={() => setActiveTab('fichas-isp')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'fichas-isp'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'text-teal-900 bg-teal-50/70 hover:bg-teal-100 border border-teal-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-300" />
            <span>Fichas Educativas (PDF)</span>
          </button>
          <button
            onClick={() => setActiveTab('calc')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              activeTab === 'calc'
                ? 'bg-white text-slate-900 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Calculadora Farmacéutica
          </button>
          <button
            onClick={() => setActiveTab('vademecum')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              activeTab === 'vademecum'
                ? 'bg-white text-slate-900 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Vademécum & Interacciones
          </button>
          <button
            onClick={() => setActiveTab('lasa')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              activeTab === 'lasa'
                ? 'bg-white text-slate-900 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Entrenador LASA
          </button>
          <button
            onClick={() => setActiveTab('glosario')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'glosario'
                ? 'bg-white text-slate-900 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookMarked className="w-3.5 h-3.5 text-teal-700" />
            <span>Glosario ISP / D.S. 466</span>
          </button>
          <button
            onClick={() => setActiveTab('normativa-chile')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'normativa-chile'
                ? 'bg-white text-slate-900 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Scale className="w-3.5 h-3.5 text-teal-700" />
            <span>D.S. 466 & Ley de Fármacos</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-teal-100 text-teal-800 font-bold">
              Flashcards
            </span>
          </button>

          <div className="h-4 w-px bg-slate-300 mx-1 hidden sm:block"></div>

          <button
            onClick={() => (onOpenInteractions ? onOpenInteractions() : setIsLocalInteractionsOpen(true))}
            className="px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 flex items-center gap-1.5 shadow-2xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>IA Interacciones & PubChem</span>
          </button>

          <button
            onClick={() => (onOpenPrescriptionAuditor ? onOpenPrescriptionAuditor() : setIsLocalAuditorOpen(true))}
            className="px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 flex items-center gap-1.5 shadow-2xs"
          >
            <FileText className="w-3.5 h-3.5 text-blue-600" />
            <span>IA Auditor Recetas D.S. 466</span>
          </button>

          {onOpenAIPrecautions && (
            <button
              onClick={onOpenAIPrecautions}
              className="px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1.5 shadow-2xs"
              title="Aviso de Precaución Sanitaria y Responsabilidad Legal IA"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
              <span>Aviso Legal IA (D.S. 466)</span>
            </button>
          )}

          {onOpenChileanStandards && (
            <button
              onClick={onOpenChileanStandards}
              className="px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-300 flex items-center gap-1.5 shadow-2xs"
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
                Aviso Formativo y de Seguridad Clínica (Buenas Prácticas de Dispensación):
              </span>
              <span>
                Estas herramientas son calculadoras pedagógicas de apoyo técnico y doble chequeo para estudiantes de Técnico en Farmacia/TENS y profesionales en formación.
                <strong> No constituyen prescripción médica ni emiten recomendaciones clínicas definitivas.</strong> Todo cálculo posológico en pacientes pediátricos, adultos mayores o pacientes con compromiso de la función renal debe ser validado formalmente por el médico prescriptor o el Químico Farmacéutico según la ficha técnica oficial del medicamento aprobada por el ISP.
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Pediatric Dosing Sandbox */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <Calculator className="w-5 h-5 text-teal-600" />
              <div>
                <h3 className="text-base font-bold text-slate-900 font-display">
                  Calculadora Pediátrica de Jarabes y Suspensiones
                </h3>
                <span className="text-xs text-slate-500 block">
                  {dosingMode === 'mg_kg_day'
                    ? 'Cálculo aritmético por peso corporal (mg/kg/día) a mililitros por toma'
                    : 'Cálculo aritmético por peso corporal en dosis por toma (mg/kg/dosis) a mililitros'}
                </span>
                <p className="text-[11px] text-amber-800 bg-amber-50/80 border border-amber-200/80 rounded-lg px-2.5 py-1.5 mt-2 leading-snug">
                  Esta herramienta <strong>no selecciona tratamientos ni define pautas terapéuticas</strong>. Ingresa únicamente la dosis, frecuencia y concentración indicadas en una receta médica validada o en el folleto aprobado por el ISP del producto específico (la duración del tratamiento depende de la prescripción y la indicación clínica).
                </p>
              </div>
            </div>

            {/* Selector Explícito de Modalidad Posológica */}
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
              <label className="block text-slate-800 font-bold text-xs">
                Modalidad de Prescripción:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDosingMode('mg_kg_day')}
                  className={`p-2.5 rounded-lg border text-xs font-semibold text-left transition-all cursor-pointer flex flex-col gap-0.5 ${
                    dosingMode === 'mg_kg_day'
                      ? 'bg-teal-50 border-teal-500 text-teal-950 ring-1 ring-teal-500 shadow-2xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/70'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${dosingMode === 'mg_kg_day' ? 'bg-teal-600' : 'bg-slate-300'}`} />
                    Dosis diaria total
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 pl-3.5">
                    (mg/kg/día)
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setDosingMode('mg_kg_dose')}
                  className={`p-2.5 rounded-lg border text-xs font-semibold text-left transition-all cursor-pointer flex flex-col gap-0.5 ${
                    dosingMode === 'mg_kg_dose'
                      ? 'bg-teal-50 border-teal-500 text-teal-950 ring-1 ring-teal-500 shadow-2xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/70'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${dosingMode === 'mg_kg_dose' ? 'bg-teal-600' : 'bg-slate-300'}`} />
                    Dosis por toma
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 pl-3.5">
                    (mg/kg/dosis)
                  </span>
                </button>
              </div>
              <p className="text-[10px] text-slate-500 leading-relaxed pt-0.5">
                {dosingMode === 'mg_kg_day'
                  ? 'La cantidad indicada corresponde al total de 24 horas y se fracciona equitativamente entre las tomas programadas.'
                  : 'La cantidad indicada corresponde a la dosis completa de cada evento/toma (no se subdivide entre tomas).'}
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <div className="flex items-center justify-between text-slate-700 font-medium mb-1.5">
                  <label htmlFor="weightKgInput" className="cursor-pointer">
                    Peso del Paciente:
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      id="weightKgInput"
                      type="number"
                      step="any"
                      min={0.1}
                      value={weightKg}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === '') {
                          setWeightKg('');
                        } else {
                          const parsed = parseFloat(val);
                          setWeightKg(Number.isFinite(parsed) ? parsed : '');
                        }
                      }}
                      placeholder="Ej: 14"
                      className="w-20 px-2 py-1 bg-white border border-slate-300 rounded-md font-mono font-bold text-teal-700 text-xs text-right focus:outline-none focus:ring-1 focus:ring-teal-500 shadow-2xs"
                    />
                    <span className="font-mono font-bold text-teal-700 text-xs">kg</span>
                  </div>
                </div>
                <input
                  type="range"
                  min={3}
                  max={50}
                  step={0.5}
                  value={
                    typeof weightKg === 'number' && Number.isFinite(weightKg)
                      ? Math.min(50, Math.max(3, weightKg))
                      : 14
                  }
                  onChange={(e) => setWeightKg(parseFloat(e.target.value))}
                  className="w-full accent-teal-600 cursor-pointer"
                  aria-label="Deslizador auxiliar de peso"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                  <span>3 kg</span>
                  <span className="text-slate-500">Escala de apoyo: 3 a 50 kg</span>
                  <span>50 kg</span>
                </div>
              </div>

              {dosingMode === 'mg_kg_day' ? (
                <div>
                  <div className="flex items-center justify-between text-slate-700 font-medium mb-1.5">
                    <label htmlFor="doseMgDayInput" className="cursor-pointer">
                      Dosis Diaria Total Indicada (mg/kg/día):
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        id="doseMgDayInput"
                        type="number"
                        step="any"
                        min={0.1}
                        value={doseMgPerKgDay}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val === '') {
                            setDoseMgPerKgDay('');
                          } else {
                            const parsed = parseFloat(val);
                            setDoseMgPerKgDay(Number.isFinite(parsed) ? parsed : '');
                          }
                        }}
                        placeholder="Ej: 50"
                        className="w-20 px-2 py-1 bg-white border border-slate-300 rounded-md font-mono font-bold text-teal-700 text-xs text-right focus:outline-none focus:ring-1 focus:ring-teal-500 shadow-2xs"
                      />
                      <span className="font-mono font-bold text-teal-700 text-xs">mg/kg/d</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={90}
                    step={1}
                    value={
                      typeof doseMgPerKgDay === 'number' && Number.isFinite(doseMgPerKgDay)
                        ? Math.min(90, Math.max(10, doseMgPerKgDay))
                        : 50
                    }
                    onChange={(e) => setDoseMgPerKgDay(parseFloat(e.target.value))}
                    className="w-full accent-teal-600 cursor-pointer"
                    aria-label="Deslizador auxiliar de dosis diaria"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                    <span>10 mg/kg/d</span>
                    <span className="text-slate-500">Escala numérica auxiliar: 10 a 90 mg/kg/d (no sugiere pauta clínica)</span>
                    <span>90 mg/kg/d</span>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between text-slate-700 font-medium mb-1.5">
                    <label htmlFor="doseMgDoseInput" className="cursor-pointer">
                      Dosis por Toma Indicada (mg/kg/dosis):
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        id="doseMgDoseInput"
                        type="number"
                        step="any"
                        min={0.1}
                        value={doseMgPerKgDose}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val === '') {
                            setDoseMgPerKgDose('');
                          } else {
                            const parsed = parseFloat(val);
                            setDoseMgPerKgDose(Number.isFinite(parsed) ? parsed : '');
                          }
                        }}
                        placeholder="Ej: 15"
                        className="w-20 px-2 py-1 bg-white border border-slate-300 rounded-md font-mono font-bold text-teal-700 text-xs text-right focus:outline-none focus:ring-1 focus:ring-teal-500 shadow-2xs"
                      />
                      <span className="font-mono font-bold text-teal-700 text-xs">mg/kg/toma</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={35}
                    step={0.5}
                    value={
                      typeof doseMgPerKgDose === 'number' && Number.isFinite(doseMgPerKgDose)
                        ? Math.min(35, Math.max(2, doseMgPerKgDose))
                        : 15
                    }
                    onChange={(e) => setDoseMgPerKgDose(parseFloat(e.target.value))}
                    className="w-full accent-teal-600 cursor-pointer"
                    aria-label="Deslizador auxiliar de dosis por toma"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                    <span>2 mg/kg/toma</span>
                    <span className="text-slate-500">Escala de apoyo: 2 a 35 mg/kg/toma</span>
                    <span>35 mg/kg/toma</span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">
                    {dosingMode === 'mg_kg_day' ? 'Frecuencia de tomas en 24h:' : 'Tomas previstas en 24h:'}
                  </label>
                  <select
                    value={dosesPerDay}
                    onChange={(e) => setDosesPerDay(parseInt(e.target.value))}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800"
                  >
                    <option value={4}>Cada 6 horas (4 tomas/día)</option>
                    <option value={3}>Cada 8 horas (3 tomas/día)</option>
                    <option value={2}>Cada 12 horas (2 tomas/día)</option>
                    <option value={1}>Cada 24 horas (1 toma/día)</option>
                  </select>
                  {dosingMode === 'mg_kg_dose' && (
                    <p className="text-[10px] text-slate-500 italic mt-1 leading-tight">
                      * La frecuencia prevista sirve para proyectar el consumo en 24 horas y el rendimiento del frasco; no modifica la cantidad calculada por toma ni valida la pauta médica.
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">Concentración Jarabe:</label>
                  <select
                    value={syrupMgPer5ml}
                    onChange={(e) => setSyrupMgPer5ml(parseInt(e.target.value))}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800"
                  >
                    <option value={100}>100 mg / 5 mL (20 mg/mL)</option>
                    <option value={120}>120 mg / 5 mL (24 mg/mL)</option>
                    <option value={125}>125 mg / 5 mL (25 mg/mL)</option>
                    <option value={250}>250 mg / 5 mL (50 mg/mL)</option>
                    <option value={500}>500 mg / 5 mL (100 mg/mL)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Volumen total del frasco comercial (mL):</label>
                <select
                  value={bottleTotalMl}
                  onChange={(e) => setBottleTotalMl(parseInt(e.target.value))}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800"
                >
                  <option value={60}>Frasco de 60 mL</option>
                  <option value={100}>Frasco de 100 mL</option>
                  <option value={120}>Frasco de 120 mL</option>
                  <option value={150}>Frasco de 150 mL</option>
                </select>
              </div>
            </div>

            {/* Calculations Output Box */}
            {!isInputValid ? (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-300 text-xs text-rose-900 space-y-3 shadow-xs">
                <div className="flex items-center gap-2 font-bold text-rose-950 text-sm">
                  <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
                  <span>Cálculo Bloqueado por Seguridad Clínica</span>
                </div>
                <p className="text-[11px] text-rose-800 leading-relaxed">
                  Los resultados de dosificación (mg/toma, mL/toma, consumo diario y rendimiento) han sido bloqueados preventivamente para evitar riesgos de administración.
                </p>
                <div className="p-3 bg-white/80 rounded-lg border border-rose-200 space-y-1">
                  <span className="font-semibold text-rose-900 text-xs block">Motivos de bloqueo detectados:</span>
                  <ul className="list-disc pl-5 space-y-1 text-[11px] text-rose-800">
                    {validationErrors.map((err, idx) => (
                      <li key={idx}>{err}</li>
                    ))}
                  </ul>
                </div>
                <p className="text-[10px] text-rose-700 italic leading-relaxed">
                  * Nota: Los límites de 3 kg y 50 kg son cotas operativas provisionales de esta herramienta pedagógica, no límites clínicos universales.
                </p>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-teal-50/80 border border-teal-200 space-y-3">
                <span className="text-xs font-semibold text-teal-900 uppercase tracking-wider block">
                  Resultado de Dispensación:
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-teal-100 flex flex-col justify-between">
                    <div>
                      <span className="text-slate-500 block">Dosis por Toma:</span>
                      <span className="text-lg font-bold font-mono text-slate-900 tabular-nums">
                        {isMgPerDoseApprox ? '≈ ' : ''}{mgPerDose} mg
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-500 block pt-1 border-t border-slate-100 mt-2">
                      {dosingMode === 'mg_kg_day'
                        ? `Total diario prescrito: ${totalDailyMg} mg`
                        : `Consumo proyectado 24h: ≈ ${totalDailyMg} mg`}
                    </span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-teal-100 ring-1 ring-teal-500 flex flex-col justify-between">
                    <div>
                      <span className="text-teal-800 font-semibold block">Volumen por Toma:</span>
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-xl font-bold font-mono text-teal-700 tabular-nums">
                          {isMlPerDoseApprox ? '≈ ' : ''}{mlPerDose} mL
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium">
                          (cifra visual con 1 decimal)
                        </span>
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-500 pt-1.5 border-t border-teal-100 mt-2 space-y-0.5">
                      <div>Cálculo matemático: <span className="font-mono font-medium text-slate-700">{rawMlPerDoseFormatted} mL</span></div>
                      <div className="text-[9px] text-slate-400 leading-tight">Formato de visualización a 1 decimal. Verificar la graduación del instrumento dosificador disponible</div>
                    </div>
                  </div>
                </div>

                <div className="text-[11px] text-slate-700 pt-2 border-t border-teal-200/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                  <span>Consumo diario: {isDailyTotalMlApprox ? '≈ ' : ''}{dailyTotalMl} mL/día</span>
                  <span className="font-semibold text-slate-900">
                    Duración teórica estimada: {isBottleDurationApprox ? '≈ ' : ''}{bottleDurationDays} días
                  </span>
                </div>

                <div className="space-y-1.5 pt-1 border-t border-teal-200/40 text-[10px] text-slate-500 leading-relaxed">
                  <p>
                    * <strong>Duración teórica estimada:</strong> Es una proyección matemática calculada a partir del volumen declarado y puede variar según el volumen efectivamente medido en cada toma, las pérdidas operativas (adherencia a paredes o espacio muerto del dispositivo dosificador) y las condiciones de conservación/estabilidad indicadas en la ficha técnica del producto aprobada por el ISP. La duración matemática del frasco no determina por sí sola la fecha de descarte ni la estabilidad del producto específico tras su apertura o reconstitución.
                  </p>
                  <p>
                    * <strong>Dispositivo dosificador:</strong> La aproximación visual a 0.1 mL no constituye garantía de que cualquier dispositivo permita medir fracciones menores. Verificar siempre la graduación real del instrumento disponible (jeringa dosificadora oral con escala de 0.1 mL o vaso calibrado).
                  </p>
                  <p>
                    * <strong>Seguridad posológica:</strong> Un cálculo aritmético matemáticamente correcto no confirma que una dosis o pauta sea clínicamente apropiada para un paciente específico. Toda dosificación debe validarse contra la ficha técnica oficial aprobada por el ISP y la prescripción médica.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Infusion Rate Calculator */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <Layers className="w-5 h-5 text-teal-600" />
              <div>
                <h3 className="text-base font-bold text-slate-900 font-display">
                  Velocidad de Goteo e Infusión Parenteral
                </h3>
                <span className="text-xs text-slate-500">
                  Cálculo de gotas/minuto (macrogotero) y mL/hora para bomba de infusión
                </span>
              </div>
            </div>

            {/* Advertencia de Seguridad Clínica y Medicamentos de Alto Riesgo */}
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1.5 leading-relaxed">
              <div className="flex items-center gap-2 font-bold text-amber-900">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Advertencia de Seguridad Clínica — Medicamentos de Alto Riesgo:</span>
              </div>
              <p className="text-[11px] text-amber-900">
                Este calculador genérico de infusión y goteo está destinado exclusivamente a fluidoterapia básica de hidratación o mantenimiento. <strong>NO está validado para la administración de:</strong>
              </p>
              <ul className="list-disc pl-5 text-[10px] text-amber-900 space-y-0.5">
                <li>Cloruro de potasio (KCl) concentrado u otros electrolitos concentrados.</li>
                <li>Medicamentos vasoactivos (noradrenalina, adrenalina, dopamina, etc.).</li>
                <li>Medicamentos de estrecho margen terapéutico o citotóxicos/vesicantes.</li>
                <li>Infusiones que requieran protocolos institucionales específicos.</li>
              </ul>
              <p className="text-[10px] text-amber-800 pt-0.5">
                Estos tratamientos requieren evaluación profesional médica/farmacéutica, cálculo especializado y procedimientos de administración apropiados (bomba de infusión continua, jeringa infusora y monitoreo hemodinámico) según medicamento y protocolo.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-medium mb-1">Volumen de Solución (mL):</label>
                <input
                  type="number"
                  step="any"
                  value={infusionVolumeMl}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === '') {
                      setInfusionVolumeMl('');
                    } else {
                      const parsed = parseFloat(val);
                      setInfusionVolumeMl(Number.isFinite(parsed) ? parsed : '');
                    }
                  }}
                  placeholder="Ej: 500"
                  className={`w-full p-2 bg-slate-50 border rounded-lg text-xs text-slate-800 transition-colors ${
                    !isInfusionVolumeValid && infusionVolumeMl !== '' && infusionVolumeMl !== 500
                      ? 'border-rose-400 bg-rose-50/40 ring-1 ring-rose-300'
                      : 'border-slate-200'
                  }`}
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Tiempo de infusión (Horas):</label>
                <input
                  type="number"
                  step="any"
                  value={infusionHours}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === '') {
                      setInfusionHours('');
                    } else {
                      const parsed = parseFloat(val);
                      setInfusionHours(Number.isFinite(parsed) ? parsed : '');
                    }
                  }}
                  placeholder="Ej: 6"
                  className={`w-full p-2 bg-slate-50 border rounded-lg text-xs text-slate-800 transition-colors ${
                    !isInfusionHoursValid && infusionHours !== '' && infusionHours !== 6
                      ? 'border-rose-400 bg-rose-50/40 ring-1 ring-rose-300'
                      : 'border-slate-200'
                  }`}
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Tipo de Equipo de Goteo:</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDropFactor(20)}
                    className={`p-2 rounded-lg border text-xs font-medium cursor-pointer ${
                      dropFactor === 20
                        ? 'bg-teal-50 border-teal-500 text-teal-900 font-semibold ring-1 ring-teal-500'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Macrogotero (20 gtt/mL)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDropFactor(60)}
                    className={`p-2 rounded-lg border text-xs font-medium cursor-pointer ${
                      dropFactor === 60
                        ? 'bg-teal-50 border-teal-500 text-teal-900 font-semibold ring-1 ring-teal-500'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Microgotero (60 gtt/mL)
                  </button>
                </div>
              </div>
            </div>

            {/* Infusion Output or Validation Error Box */}
            {!isInfusionInputValid || dropsPerMinute === null || mlPerHour === null ? (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-300 text-xs text-rose-900 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 font-bold text-rose-950 text-sm">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>Cálculo de Infusión Bloqueado</span>
                </div>
                <p className="text-[11px] text-rose-800">
                  La velocidad de goteo y flujo en bomba no se calculan mientras existan parámetros inválidos. Corrija los siguientes datos:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-[11px] text-rose-800">
                  {infusionValidationErrors.map((err, idx) => (
                    <li key={idx}>{err}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <span className="text-xs font-semibold text-slate-900 uppercase tracking-wider block">
                  Velocidad Calibrada:
                </span>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-slate-200">
                    <span className="text-slate-500 block">Velocidad de Goteo:</span>
                    <span className="text-2xl font-bold font-mono text-slate-900 tabular-nums">
                      {dropsPerMinute}
                    </span>
                    <span className="text-[11px] text-slate-500 block">gotas por minuto</span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-slate-200">
                    <span className="text-slate-500 block">Bomba Volumétrica:</span>
                    <span className="text-2xl font-bold font-mono text-teal-700 tabular-nums">
                      {mlPerHour}
                    </span>
                    <span className="text-[11px] text-slate-500 block">mL por hora</span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 leading-relaxed pt-2 border-t border-slate-200">
                  Fórmula aplicada: Gotas/min = (Volumen mL × Factor) ÷ (Horas × 60). Macrogotero = 20 gtt/mL · Microgotero = 60 ugtt/mL (Norma MINSAL).
                </p>
              </div>
            )}
          </div>

          {/* Calculadora Renal Cockcroft-Gault */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <Scale className="w-5 h-5 text-teal-600" />
              <div>
                <h3 className="text-base font-bold text-slate-900 font-display">
                  Aclaramiento de Creatinina Estimado (Cockcroft-Gault)
                </h3>
                <span className="text-xs text-slate-500">
                  Estimación farmacocinética de depuración de creatinina para orientación en ajuste posológico de medicamentos
                </span>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Edad (Años):</label>
                  <input
                    type="number"
                    step="any"
                    value={crAge}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '') {
                        setCrAge('');
                      } else {
                        const parsed = parseFloat(val);
                        setCrAge(Number.isFinite(parsed) ? parsed : (val as unknown as number));
                      }
                    }}
                    placeholder="Ej: 65"
                    className={`w-full p-2 bg-slate-50 border rounded-lg text-xs text-slate-800 transition-colors ${
                      crAgeError ? 'border-rose-400 bg-rose-50/40 ring-1 ring-rose-300' : 'border-slate-200'
                    }`}
                  />
                  {crAgeError ? (
                    <span className="text-[10px] text-rose-600 font-medium mt-1 block leading-tight">
                      {crAgeError}
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-400 mt-0.5 block">Adultos (rango referencial 18 a 120 años)</span>
                  )}
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Peso Ingresado (kg):</label>
                  <input
                    type="number"
                    step="any"
                    value={crWeight}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '') {
                        setCrWeight('');
                      } else {
                        const parsed = parseFloat(val);
                        setCrWeight(Number.isFinite(parsed) ? parsed : (val as unknown as number));
                      }
                    }}
                    placeholder="Ej: 68"
                    className={`w-full p-2 bg-slate-50 border rounded-lg text-xs text-slate-800 transition-colors ${
                      crWeightError ? 'border-rose-400 bg-rose-50/40 ring-1 ring-rose-300' : 'border-slate-200'
                    }`}
                  />
                  {crWeightError ? (
                    <span className="text-[10px] text-rose-600 font-medium mt-1 block leading-tight">
                      {crWeightError}
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-400 mt-0.5 block">Ver precaución sobre peso y obesidad abajo</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Creatinina Sérica (mg/dL):</label>
                  <input
                    type="number"
                    step="any"
                    value={crSerum}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '') {
                        setCrSerum('');
                      } else {
                        const parsed = parseFloat(val);
                        setCrSerum(Number.isFinite(parsed) ? parsed : (val as unknown as number));
                      }
                    }}
                    placeholder="Ej: 1.2"
                    className={`w-full p-2 bg-slate-50 border rounded-lg text-xs text-slate-800 transition-colors ${
                      crSerumError ? 'border-rose-400 bg-rose-50/40 ring-1 ring-rose-300' : 'border-slate-200'
                    }`}
                  />
                  {crSerumError ? (
                    <span className="text-[10px] text-rose-600 font-medium mt-1 block leading-tight">
                      {crSerumError}
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-400 mt-0.5 block">Rango de laboratorio (0.1 a 25 mg/dL)</span>
                  )}
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Sexo Biológico:</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setCrGender('M')}
                      className={`p-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                        crGender === 'M'
                          ? 'bg-teal-50 border-teal-500 text-teal-900 ring-1 ring-teal-500'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      Hombre (×1.0)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCrGender('F')}
                      className={`p-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                        crGender === 'F'
                          ? 'bg-teal-50 border-teal-500 text-teal-900 ring-1 ring-teal-500'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      Mujer (×0.85)
                    </button>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-0.5 block">Factor por menor masa muscular media</span>
                </div>
              </div>
            </div>

            {/* Output Cockcroft */}
            {!isAdultCalcValid || creatinineClearance === null ? (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 space-y-2">
                <div className="flex items-center gap-2 font-bold text-rose-900">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>Parámetros incompletos o no válidos para el cálculo de Cockcroft-Gault</span>
                </div>
                <p className="text-[11px] text-rose-700">
                  Para obtener la estimación farmacocinética de aclaramiento de creatinina, corrija o complete los siguientes campos obligatorios:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-[11px] text-rose-800">
                  {adultValidationErrors.map((err, idx) => (
                    <li key={idx}>{err}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-900 uppercase tracking-wider block">
                    Aclaramiento de Creatinina Estimado:
                  </span>
                  <span className="text-[10px] font-mono px-2 py-1 rounded bg-teal-100 text-teal-800 font-bold">
                    Cockcroft-Gault (mL/min)
                  </span>
                </div>

                <div>
                  <span className="text-2xl font-bold font-mono text-teal-700 tabular-nums">
                    {creatinineClearance} mL/min
                  </span>
                  <span className="text-[11px] text-slate-600 block mt-1 font-medium">
                    {creatinineClearance >= 90 && 'Aclaramiento estimado conservado (≥ 90 mL/min) · Evaluar dosis habitual según monografía o ficha técnica del medicamento.'}
                    {creatinineClearance >= 60 && creatinineClearance < 90 && 'Disminución leve del aclaramiento estimado (60–89 mL/min) · Monitorear fármacos con estrecho margen terapéutico.'}
                    {creatinineClearance >= 30 && creatinineClearance < 60 && 'Disminución moderada del aclaramiento estimado (30–59 mL/min) · Rango habitual de ajuste de dosis o intervalo para fármacos de excreción renal.'}
                    {creatinineClearance >= 15 && creatinineClearance < 30 && 'Disminución severa del aclaramiento estimado (15–29 mL/min) · Requiere ajuste posológico individualizado y evaluación rigurosa de riesgo/beneficio.'}
                    {creatinineClearance < 15 && 'Aclaramiento estimado muy bajo (< 15 mL/min) · Alto riesgo de acumulación tóxica; evaluar contraindicaciones y soporte dialítico.'}
                  </span>
                </div>

                <div className="pt-2.5 border-t border-slate-200 text-[11px] text-slate-600 space-y-2 leading-relaxed">
                  <div className="p-2.5 rounded-lg bg-white border border-slate-200 text-slate-700">
                    <p className="font-semibold text-slate-800 mb-0.5">
                      Alcance formativo y diferenciación diagnóstica:
                    </p>
                    <p>
                      El valor calculado corresponde a una estimación farmacocinética en mL/min útil para guiar el ajuste de dosis de medicamentos según su monografía. No equivale a la Tasa de Filtración Glomerular estimada estandarizada (TFGe en mL/min/1,73 m² según CKD-EPI o KDIGO 2024), ni permite por sí solo establecer un diagnóstico de Enfermedad Renal Crónica.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[10px]">
                    <div className="p-2 rounded bg-amber-50/70 border border-amber-200/70 text-amber-950">
                      <strong className="block text-amber-900 mb-0.5">Creatinina cambiante o sospecha de LRA:</strong>
                      La fórmula asume una concentración de creatinina en estado estacionario. En pacientes con lesión renal aguda (LRA / AKI), sepsis o inestabilidad clínica, la creatinina plasmática varía con retraso y el cálculo no es fiable. La calculadora no puede verificar la estabilidad de la creatinina.
                    </div>

                    <div className="p-2 rounded bg-amber-50/70 border border-amber-200/70 text-amber-950">
                      <strong className="block text-amber-900 mb-0.5">Masa muscular reducida y geriatría:</strong>
                      En personas mayores, frágiles, caquécticas o con sarcopenia severa, la creatinina sérica puede ser atípicamente baja, sobreestimando de forma relevante la función renal real. No debe asumirse un aclaramiento conservado sin correlación clínica integral.
                    </div>

                    <div className="p-2 rounded bg-blue-50/70 border border-blue-200/70 text-blue-950">
                      <strong className="block text-blue-900 mb-0.5">Peso corporal y obesidad:</strong>
                      El cálculo utiliza el peso ingresado. En pacientes con sobrepeso u obesidad (IMC ≥ 30 kg/m²), el peso total tiende a sobreestimar el aclaramiento. La elección entre peso real, ideal o ajustado depende del fármaco y debe consultar la ficha técnica o literatura farmacoterapéutica pertinente.
                    </div>

                    <div className="p-2 rounded bg-blue-50/70 border border-blue-200/70 text-blue-950">
                      <strong className="block text-blue-900 mb-0.5">Precaución con AINEs y nefrotóxicos:</strong>
                      Los AINEs pueden precipitar o agravar el daño renal, especialmente ante compromiso previo o fármacos concomitantes. No existe una regla binaria fija por rango: la indicación o contraindicación debe evaluarse individualmente según el perfil del paciente y la ficha técnica oficial aprobada por el ISP.
                    </div>
                  </div>

                  <p className="text-[11px] text-teal-900 bg-teal-50/80 p-2.5 rounded-lg border border-teal-200/80">
                    <strong>Revisión farmacéutica para ajustes de dosis:</strong> Ante cualquier disminución del aclaramiento de creatinina, consultar con el Químico Farmacéutico para la adecuación de dosis o intervalos posológicos. Los umbrales de ajuste o contraindicación varían ampliamente entre fármacos (antimicrobianos, anticoagulantes, hipoglicemiantes, etc.) y deben verificarse siempre en la ficha técnica oficial o fuente farmacoterapéutica autorizada.
                  </p>
                </div>
              </div>
            )}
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
