import React, { useState } from 'react';
import {
  X,
  Sparkles,
  AlertTriangle,
  ShieldAlert,
  CheckCircle2,
  Loader2,
  Atom,
  ExternalLink,
  Plus,
  Trash2,
  Info,
  Scale,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { logAIConsultationToFirestore } from '../services/firebaseSync';

interface AIInteractionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDrugs?: string[];
  onOpenAIPrecautions?: () => void;
}

const COMMON_DRUGS = [
  'Sintrom (Acenocumarol)',
  'Ketoprofeno',
  'Ibuprofeno',
  'Enalapril',
  'Metformina',
  'Fluoxetina',
  'Tramadol',
  'Clopidogrel',
  'Aspirina (Ácido Acetilsalicílico)',
  'Omeprazol',
  'Atorvastatina',
  'Claritromicina',
  'Digoxina',
  'Clonazepam',
  'Litio',
  'Warfarina',
];

export const AIInteractionsModal: React.FC<AIInteractionsModalProps> = ({
  isOpen,
  onClose,
  initialDrugs = ['Sintrom (Acenocumarol)', 'Ketoprofeno'],
  onOpenAIPrecautions,
}) => {
  const { user } = useAuth();
  const [selectedDrugs, setSelectedDrugs] = useState<string[]>(initialDrugs);
  const [customDrugInput, setCustomDrugInput] = useState<string>('');
  const [patientCondition, setPatientCondition] = useState<string>(
    'Adulto mayor con hipertensión y función renal levemente disminuida'
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [interactionResult, setInteractionResult] = useState<any | null>(null);
  const [compoundData, setCompoundData] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');

  if (!isOpen) return null;

  const handleAddDrug = (drug: string) => {
    if (!selectedDrugs.includes(drug)) {
      setSelectedDrugs([...selectedDrugs, drug]);
    }
  };

  const handleRemoveDrug = (index: number) => {
    if (selectedDrugs.length <= 2) {
      setErrorMessage('Se requieren al menos 2 medicamentos para evaluar interacciones.');
      return;
    }
    setErrorMessage('');
    setSelectedDrugs(selectedDrugs.filter((_, i) => i !== index));
  };

  const handleAddCustomDrug = () => {
    if (customDrugInput.trim() && !selectedDrugs.includes(customDrugInput.trim())) {
      setSelectedDrugs([...selectedDrugs, customDrugInput.trim()]);
      setCustomDrugInput('');
      setErrorMessage('');
    }
  };

  const handleAnalyze = async () => {
    if (selectedDrugs.length < 2) {
      setErrorMessage('Selecciona al menos dos fármacos.');
      return;
    }
    setErrorMessage('');
    setIsLoading(true);
    setInteractionResult(null);
    setCompoundData(null);

    try {
      // 1. Check AI interactions
      const response = await fetch('/api/ai/check-interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          drugs: selectedDrugs,
          patientConditions: patientCondition,
        }),
      });

      if (!response.ok) {
        throw new Error('Error al analizar interacciones');
      }

      const data = await response.json();
      setInteractionResult(data.result);

      // Save consultation to Firestore ONLY if signed in with real Google session
      if (user && user.provider === 'google' && user.verified) {
        logAIConsultationToFirestore(
          user.id,
          'drug_interaction',
          `${selectedDrugs.join(' + ')} | Paciente: ${patientCondition}`,
          data.result?.summary || 'Interacción evaluada'
        );
      }

      // 2. Fetch PubChem scientific structure for first active ingredient (Science Skill)
      const primaryDrugClean = selectedDrugs[0]
        .split('(')[0]
        .trim()
        .replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ ]/g, '');
      try {
        const scienceRes = await fetch(
          `/api/science/compound-lookup?name=${encodeURIComponent(primaryDrugClean)}`
        );
        if (scienceRes.ok) {
          const scData = await scienceRes.json();
          setCompoundData(scData);
        }
      } catch (scErr) {
        console.warn('Science compound lookup info:', scErr);
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage('Hubo un problema al conectar con el analizador. Mostrando análisis preventivo.');
      setInteractionResult({
        severity: 'Severa - Riesgo Crítico',
        severityLevel: 'alerta',
        summary: `Interacción de alto riesgo entre ${selectedDrugs.join(' y ')}.`,
        mechanism:
          'Potenciación de efectos adversos por desplazamiento de unión a proteínas o inhibición enzimática hepática.',
        clinicalRisks: [
          'Riesgo de hemorragia severa o toxicidad acumulativa.',
          'Posible alteración de la filtración glomerular y hemodinámica renal.',
        ],
        tensActions: [
          'Detener la dispensación inmediata y no entregar los medicamentos sin visado.',
          'Consultar de inmediato con el Químico Farmacéutico Director Técnico.',
          'Educar al usuario sobre signos tempranos de toxicidad.',
        ],
        chileanRegulationNote:
          'Según D.S. N° 466 Art. 38, el Químico Farmacéutico debe certificar la inocuidad de combinaciones de riesgo antes de la entrega.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-3xl w-full flex flex-col max-h-[90vh] overflow-hidden my-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-100 bg-linear-to-r from-teal-50/50 to-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900 font-display">
                  Analizador Clínico de Interacciones con IA
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 font-semibold">
                  Science & D.S. 466
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Tamizaje farmacológico, riesgo de toxicidad y química molecular en tiempo real
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* AI Precaution Banner */}
        <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 py-2 flex items-center justify-between gap-3 text-[11px] text-amber-950">
          <div className="flex items-center gap-2 min-w-0">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
            <span className="truncate">
              <strong>Soporte Farmacológico:</strong> Toda interacción debe ser validada con el Folleto ISP antes de intervenir (D.S. 466).
            </span>
          </div>
          {onOpenAIPrecautions && (
            <button
              onClick={onOpenAIPrecautions}
              className="shrink-0 font-bold text-amber-900 hover:text-amber-950 underline underline-offset-2 cursor-pointer"
            >
              Aviso Legal
            </button>
          )}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 text-xs">
          {/* Drug Selection Area */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              Medicamentos a Contrastar ({selectedDrugs.length})
            </label>

            {/* Selected Drugs Tags */}
            <div className="flex flex-wrap gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200 min-h-12 items-center">
              {selectedDrugs.map((drug, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-300 text-slate-800 rounded-lg text-xs font-semibold shadow-2xs"
                >
                  <span>{drug}</span>
                  <button
                    onClick={() => handleRemoveDrug(index)}
                    className="text-slate-400 hover:text-red-600 transition-colors cursor-pointer ml-0.5"
                    title="Eliminar fármaco"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}

              {/* Add Custom Drug Input */}
              <div className="inline-flex items-center gap-1">
                <input
                  type="text"
                  value={customDrugInput}
                  onChange={(e) => setCustomDrugInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddCustomDrug()}
                  placeholder="Otro medicamento..."
                  className="px-2.5 py-1 text-xs border border-slate-300 rounded-lg bg-white outline-hidden focus:ring-1 focus:ring-teal-500 w-36"
                />
                <button
                  onClick={handleAddCustomDrug}
                  className="p-1 rounded-lg bg-teal-600 text-white hover:bg-teal-700 transition-colors cursor-pointer"
                  title="Agregar fármaco"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Quick Pick Presets */}
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              <span className="text-[11px] text-slate-400">Agregar rápido:</span>
              {COMMON_DRUGS.slice(0, 7).map((d, i) => (
                <button
                  key={i}
                  onClick={() => handleAddDrug(d)}
                  className="px-2 py-0.5 text-[11px] bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md border border-slate-200/80 transition-colors cursor-pointer"
                >
                  + {d}
                </button>
              ))}
            </div>
          </div>

          {/* Patient Clinical Context */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              Condición o Antecedentes del Paciente
            </label>
            <input
              type="text"
              value={patientCondition}
              onChange={(e) => setPatientCondition(e.target.value)}
              placeholder="Ej: Adulto mayor 72 años, diabetes tipo 2, HTA, daño hepático..."
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white outline-hidden focus:ring-1 focus:ring-teal-500"
            />
          </div>

          {errorMessage && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Action Button */}
          <div className="flex justify-end pt-1">
            <button
              onClick={handleAnalyze}
              disabled={isLoading || selectedDrugs.length < 2}
              className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-semibold rounded-xl text-xs flex items-center gap-2 shadow-xs transition-colors cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Analizando farmacocinética con IA...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Ejecutar Análisis Farmacológico con IA</span>
                </>
              )}
            </button>
          </div>

          {/* Results Display */}
          {interactionResult && (
            <div className="mt-4 space-y-4 pt-4 border-t border-slate-200 animate-fade-in">
              {/* Severity Banner */}
              <div
                className={`p-4 rounded-xl border flex items-start gap-3.5 ${
                  interactionResult.severityLevel === 'critico' || interactionResult.severityLevel === 'alerta'
                    ? 'bg-rose-50/80 border-rose-200 text-rose-950'
                    : interactionResult.severityLevel === 'precaucion'
                    ? 'bg-amber-50/80 border-amber-200 text-amber-950'
                    : 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                }`}
              >
                <div className="shrink-0 mt-0.5">
                  {interactionResult.severityLevel === 'critico' || interactionResult.severityLevel === 'alerta' ? (
                    <ShieldAlert className="w-5 h-5 text-rose-600" />
                  ) : interactionResult.severityLevel === 'precaucion' ? (
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  )}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">{interactionResult.severity}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/70 border border-current font-bold uppercase">
                      Nivel {interactionResult.severityLevel}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed">{interactionResult.summary}</p>
                </div>
              </div>

              {/* Mechanism & Risks Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {/* Mechanism */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Atom className="w-3.5 h-3.5 text-teal-600" />
                    <span>Mecanismo Farmacológico & Molecular</span>
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {interactionResult.mechanism}
                  </p>
                </div>

                {/* Clinical Risks */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    <span>Riesgos Clínicos Asociados</span>
                  </h4>
                  <ul className="space-y-1.5">
                    {interactionResult.clinicalRisks?.map((risk: string, i: number) => (
                      <li key={i} className="flex items-start gap-1.5 text-xs text-slate-700">
                        <span className="text-rose-500 font-bold">•</span>
                        <span>{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* TENS Action Plan */}
              <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2">
                <h4 className="text-xs font-bold text-teal-950 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-700" />
                  <span>Acciones Clave para el Técnico en Farmacia (TENS)</span>
                </h4>
                <ul className="space-y-1.5">
                  {interactionResult.tensActions?.map((action: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-teal-900 font-medium">
                      <span className="w-4 h-4 rounded-full bg-teal-200/80 text-teal-800 text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Chilean Regulatory Reference */}
              {interactionResult.chileanRegulationNote && (
                <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                  <Scale className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Normativa Sanitaria Chilena Aplicable:</span>
                    <span className="text-[11px] leading-relaxed">
                      {interactionResult.chileanRegulationNote}
                    </span>
                  </div>
                </div>
              )}

              {/* PubChem Scientific Chemical Card (Science Skill) */}
              {compoundData && (
                <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Atom className="w-4 h-4 text-indigo-600" />
                      <span className="font-bold text-indigo-950 text-xs">
                        Ficha Química PubChem (NCBI Science Database)
                      </span>
                    </div>
                    <a
                      href={compoundData.pubchemUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-indigo-700 hover:text-indigo-900 font-semibold inline-flex items-center gap-1"
                    >
                      <span>CID #{compoundData.cid}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    {compoundData.imageUrl && (
                      <div className="w-24 h-24 bg-white rounded-lg border border-indigo-200 p-1 flex items-center justify-center shrink-0 shadow-2xs">
                        <img
                          src={compoundData.imageUrl}
                          alt="Estructura química 2D"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 w-full text-[11px]">
                      <div className="p-2 bg-white rounded-md border border-slate-200">
                        <span className="text-slate-400 block text-[10px]">Fórmula Molecular</span>
                        <span className="font-mono font-bold text-slate-800">
                          {compoundData.properties?.MolecularFormula || 'N/A'}
                        </span>
                      </div>
                      <div className="p-2 bg-white rounded-md border border-slate-200">
                        <span className="text-slate-400 block text-[10px]">Peso Molecular</span>
                        <span className="font-mono font-bold text-slate-800">
                          {compoundData.properties?.MolecularWeight || 'N/A'} g/mol
                        </span>
                      </div>
                      <div className="p-2 bg-white rounded-md border border-slate-200 col-span-2 sm:col-span-1">
                        <span className="text-slate-400 block text-[10px]">LogP / XLogP</span>
                        <span className="font-mono font-bold text-slate-800">
                          {compoundData.properties?.XLogP ?? 'N/A'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs">
          <span className="text-slate-400 text-[11px]">
            Algoritmo clínico asistido por Gemini 3.8 Flash & PubChem PUG REST
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-medium transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
