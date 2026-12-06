import React, { useState, useEffect } from 'react';
import {
  X,
  Sparkles,
  Atom,
  GraduationCap,
  Lightbulb,
  AlertTriangle,
  ShieldCheck,
  Loader2,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { logAIConsultationToFirestore } from '../services/firebaseSync';

interface AIConceptExplainerModalProps {
  isOpen: boolean;
  onClose: () => void;
  term: string;
  category?: string;
}

export const AIConceptExplainerModal: React.FC<AIConceptExplainerModalProps> = ({
  isOpen,
  onClose,
  term,
  category = 'Farmacología Clínica & Normativa',
}) => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [explanation, setExplanation] = useState<any | null>(null);
  const [compoundData, setCompoundData] = useState<any | null>(null);

  useEffect(() => {
    if (isOpen && term) {
      loadConceptExplanation();
    }
  }, [isOpen, term]);

  if (!isOpen) return null;

  const loadConceptExplanation = async () => {
    setIsLoading(true);
    setExplanation(null);
    setCompoundData(null);

    try {
      // 1. Fetch AI concept explanation
      const res = await fetch('/api/ai/explain-concept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          term,
          category,
          context: 'Técnico de Nivel Superior (TENS) en Farmacia Chile',
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setExplanation(data.explanation);

        if (user && user.provider === 'google' && user.verified) {
          logAIConsultationToFirestore(
            user.id,
            'scientific_deepdive',
            term,
            data.explanation?.definition || 'Concepto profundizado'
          );
        }
      }

      // 2. Try looking up in PubChem (Science Skill)
      const cleanTerm = term
        .split('(')[0]
        .trim()
        .replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ ]/g, '');
      try {
        const chemRes = await fetch(
          `/api/science/compound-lookup?name=${encodeURIComponent(cleanTerm)}`
        );
        if (chemRes.ok) {
          const chData = await chemRes.json();
          setCompoundData(chData);
        }
      } catch (cErr) {
        // Not a single chemical compound (e.g. concept like "Cadena de Frío"), safe to ignore
      }
    } catch (err: any) {
      console.error(err);
      setExplanation({
        concept: term,
        definition: `${term}: Pilar fundamental en la práctica técnica y asistencial farmacéutica chilena.`,
        mechanism: 'Acción sobre dianas moleculares, transportadores o protocolos reglamentarios del D.S. 466.',
        clinicalPearl: 'Verificar siempre la prescripción antes de la dispensación y orientar al usuario en el uso correcto.',
        tensRole: 'Dispensar bajo los 5 correctos, custodiar el almacenamiento reglamentario y reportar sospechas de RAM.',
        redFlags: ['Incumplimiento de receta retenida', 'Ruptura de cadena de frío'],
        examTip: 'Dominar la diferencia entre recetas simples, retenidas y cheques es pregunta segura en la evaluación de grado.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full flex flex-col max-h-[85vh] overflow-hidden my-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-100 bg-linear-to-r from-teal-50/70 to-blue-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900 font-display">{term}</h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 font-semibold">
                  IA Científica
                </span>
              </div>
              <p className="text-xs text-slate-500">{category}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-xs">
          {isLoading ? (
            <div className="py-12 flex flex-col items-center justify-center text-slate-500 space-y-3">
              <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
              <p className="text-xs font-medium">
                Generando fundamentación farmacológica y pedagógica con IA...
              </p>
            </div>
          ) : explanation ? (
            <div className="space-y-4 animate-fade-in">
              {/* Definition */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <span className="font-bold text-slate-800 uppercase tracking-wider text-[11px] block">
                  Definición Clínica Esencial
                </span>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {explanation.definition}
                </p>
              </div>

              {/* Molecular Mechanism */}
              {explanation.mechanism && (
                <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-200 space-y-2">
                  <div className="flex items-center gap-2 text-indigo-900 font-bold">
                    <Atom className="w-4 h-4 text-indigo-600" />
                    <span>Mecanismo Molecular & Farmacodinámico</span>
                  </div>
                  <p className="text-xs text-indigo-950 leading-relaxed">
                    {explanation.mechanism}
                  </p>
                </div>
              )}

              {/* PubChem Chemical Card if molecule found */}
              {compoundData && (
                <div className="p-3.5 rounded-xl border border-teal-200 bg-teal-50/40 flex items-center gap-3.5">
                  {compoundData.imageUrl && (
                    <div className="w-20 h-20 bg-white rounded-lg border border-teal-200 p-1 flex items-center justify-center shrink-0 shadow-2xs">
                      <img
                        src={compoundData.imageUrl}
                        alt="Estructura molecular 2D"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-teal-900 text-xs">Estructura Química PubChem</span>
                      <a
                        href={compoundData.pubchemUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] text-teal-700 hover:text-teal-900 font-semibold inline-flex items-center gap-0.5"
                      >
                        <span>NCBI CID #{compoundData.cid}</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                    <div className="text-[11px] text-slate-600 font-mono">
                      Fórmula: <span className="font-bold text-slate-800">{compoundData.properties?.MolecularFormula || 'N/A'}</span>
                      {' · '}
                      PM: <span className="font-bold text-slate-800">{compoundData.properties?.MolecularWeight || 'N/A'} g/mol</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Practical Clinical Pearl */}
              {explanation.clinicalPearl && (
                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1.5">
                  <div className="flex items-center gap-2 text-amber-900 font-bold">
                    <Lightbulb className="w-4 h-4 text-amber-600" />
                    <span>Perla Clínica para el Mesón de Farmacia</span>
                  </div>
                  <p className="text-xs text-amber-950 leading-relaxed">
                    {explanation.clinicalPearl}
                  </p>
                </div>
              )}

              {/* TENS Role & Legal Responsibility */}
              {explanation.tensRole && (
                <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 space-y-1.5">
                  <div className="flex items-center gap-2 text-teal-900 font-bold">
                    <ShieldCheck className="w-4 h-4 text-teal-700" />
                    <span>Rol y Responsabilidad del TENS (D.S. N° 466)</span>
                  </div>
                  <p className="text-xs text-teal-950 leading-relaxed font-medium">
                    {explanation.tensRole}
                  </p>
                </div>
              )}

              {/* Exam Tip */}
              {explanation.examTip && (
                <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 flex items-start gap-2.5 text-xs text-blue-900">
                  <GraduationCap className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Tip para Simulacro o Práctica:</span>
                    <span className="text-[11px] leading-relaxed">{explanation.examTip}</span>
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs">
          <span className="text-slate-400 text-[11px]">
            Tutoría farmacéutica continua con Gemini 3.8 Flash & NCBI PubChem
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
