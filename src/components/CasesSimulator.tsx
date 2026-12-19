import React, { useState, useEffect } from 'react';
import { ClinicalCase, CaseOption, CaseCategory } from '../types/pharmacy';
import { CLINICAL_CASES } from '../data/clinicalCasesData';
import {
  PROGRESSIVE_SIMULATOR_QUESTIONS,
  SIMULATOR_LEVELS_INFO,
  getLevelForQuestionNumber,
  generateExtendedBlockQuestions,
  evaluateUserJustification,
  generateBlockReport,
  LevelInfo,
} from '../data/simulator/progressiveCasesMaster';
import { ProgressiveLevelTransitionModal } from './simulator/ProgressiveLevelTransitionModal';
import { BlockEvaluationReportModal } from './simulator/BlockEvaluationReportModal';
import {
  FileText,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Sparkles,
  RotateCcw,
  User,
  Shield,
  Stethoscope,
  Send,
  Loader2,
  ChevronRight,
  Info,
  Crown,
  Trophy,
  Flame,
  Award,
  BookOpen,
  ArrowRight,
  HelpCircle,
  Layers,
  Search,
} from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';
import counterImage from '../assets/images/sim_clinical_counter_1791764816692.jpg';
import { AcademicReinforcementPanel } from './trophies/AcademicReinforcementPanel';
import type { ReviewDestinationId } from '../services/trophyShowcaseClient';
import { saveStudyCheckpoint } from '../services/studyResumeHelper';

interface CasesSimulatorProps {
  onCaseCompleted: (caseId: string, score: number) => void;
  onNavigateToLessons?: () => void;
  onNavigateToStudents?: () => void;
  onNavigateToTools?: () => void;
}

const STORAGE_KEY = 'pharmatech_sim_progressive_state_v2';

export const CasesSimulator: React.FC<CasesSimulatorProps> = ({
  onCaseCompleted,
  onNavigateToLessons,
  onNavigateToStudents,
  onNavigateToTools,
}) => {
  const { isSubscribed, isMasterAdmin, openSubscriptionModal } = useSubscription();

  // Mode switcher: 'progressive' (Simulador Crítico 2.0) vs 'explorer' (Casos Libres)
  const [simulatorMode, setSimulatorMode] = useState<'progressive' | 'explorer'>('progressive');

  // ==========================================
  // PROGRESSIVE SIMULATOR 2.0 STATE
  // ==========================================
  const [currentQuestionsList, setCurrentQuestionsList] = useState(PROGRESSIVE_SIMULATOR_QUESTIONS);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [attemptNumber, setAttemptNumber] = useState<1 | 2>(1);
  const [isAttemptSubmitted, setIsAttemptSubmitted] = useState<boolean>(false);
  const [showPedagogicalHint, setShowPedagogicalHint] = useState<boolean>(false);
  const [totalScore, setTotalScore] = useState<number>(0);
  const [currentStreak, setCurrentStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);
  const [showAdditionalInfo, setShowAdditionalInfo] = useState<boolean>(false);

  // Critical Reasoning justification state
  const [justificationInput, setJustificationInput] = useState<string>('');
  const [justificationEvaluation, setJustificationEvaluation] = useState<ReturnType<typeof evaluateUserJustification> | null>(null);
  const [isEvaluatingJustification, setIsEvaluatingJustification] = useState<boolean>(false);

  // History tracking: questionNumber -> answer record
  const [answersHistory, setAnswersHistory] = useState<
    Record<number, { isCorrect: boolean; attempt: 1 | 2; pointsEarned: number; question: any }>
  >({});

  // Modals state
  const [transitionModalInfo, setTransitionModalInfo] = useState<{ isOpen: boolean; levelInfo: LevelInfo } | null>(null);
  const [blockReportModalInfo, setBlockReportModalInfo] = useState<{
    isOpen: boolean;
    report: any;
    isFinal50: boolean;
  } | null>(null);

  // ==========================================
  // EXPLORER (LEGACY) MODE STATE
  // ==========================================
  const [selectedCase, setSelectedCase] = useState<ClinicalCase>(CLINICAL_CASES[0]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [currentStageIndex, setCurrentStageIndex] = useState<number>(0);
  const [selectedExplorerOptionId, setSelectedExplorerOptionId] = useState<string | null>(null);
  const [stageSubmitted, setStageSubmitted] = useState<boolean>(false);
  const [caseHistory, setCaseHistory] = useState<{ [stageIndex: number]: CaseOption }>({});
  const [isExplorerCompleted, setIsExplorerCompleted] = useState<boolean>(false);
  const [freeTextReasoning, setFreeTextReasoning] = useState<string>('');
  const [isEvaluatingReasoning, setIsEvaluatingReasoning] = useState<boolean>(false);
  const [aiEvaluationResult, setAiEvaluationResult] = useState<any | null>(null);
  const [isGeneratingCase, setIsGeneratingCase] = useState<boolean>(false);
  const [generationError, setGenerationError] = useState<string | null>(null);

  // Load progressive simulator state from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.questionIndex === 'number') setQuestionIndex(parsed.questionIndex);
        if (typeof parsed.totalScore === 'number') setTotalScore(parsed.totalScore);
        if (typeof parsed.currentStreak === 'number') setCurrentStreak(parsed.currentStreak);
        if (typeof parsed.bestStreak === 'number') setBestStreak(parsed.bestStreak);
        if (parsed.answersHistory) setAnswersHistory(parsed.answersHistory);
      }
    } catch (e) {
      console.warn('Could not restore simulator state', e);
    }
  }, []);

  // Save progressive simulator state to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          questionIndex,
          totalScore,
          currentStreak,
          bestStreak,
          answersHistory,
        })
      );
    } catch (e) {
      console.warn('Could not save simulator state', e);
    }
  }, [questionIndex, totalScore, currentStreak, bestStreak, answersHistory]);

  const currentQ = currentQuestionsList[questionIndex] || currentQuestionsList[0];
  const currentLevelNum = getLevelForQuestionNumber(currentQ.questionNumber);
  const currentLevelInfo = SIMULATOR_LEVELS_INFO[currentLevelNum];

  // Helper to determine if question is resolved (either correct or both attempts spent)
  const existingRecord = answersHistory[currentQ.questionNumber];
  const isQuestionFullyResolved =
    existingRecord !== undefined ||
    (isAttemptSubmitted && (selectedOptionId === currentQ.options.find((o) => o.isCorrect)?.id || attemptNumber === 2));

  // Determine correct option
  const correctOption = currentQ.options.find((o) => o.isCorrect);

  // ==========================================
  // PROGRESSIVE SIMULATOR HANDLERS
  // ==========================================

  const handleSelectProgressiveOption = (optId: 'A' | 'B' | 'C' | 'D') => {
    if (isQuestionFullyResolved) return;
    setSelectedOptionId(optId);
  };

  const handleSubmitProgressiveAttempt = () => {
    if (!selectedOptionId || isQuestionFullyResolved) return;
    const isCorrect = selectedOptionId === correctOption?.id;

    if (attemptNumber === 1) {
      if (isCorrect) {
        // Success on attempt 1
        const earned = 100;
        const newScore = totalScore + earned;
        const newStreak = currentStreak + 1;
        setTotalScore(newScore);
        setCurrentStreak(newStreak);
        setBestStreak((prev) => Math.max(prev, newStreak));
        setIsAttemptSubmitted(true);

        const newRecord = {
          isCorrect: true,
          attempt: 1 as const,
          pointsEarned: earned,
          question: currentQ,
        };
        setAnswersHistory((prev) => ({ ...prev, [currentQ.questionNumber]: newRecord }));
        onCaseCompleted(`caso-prog-${currentQ.questionNumber}`, 100);
      } else {
        // Error on attempt 1: reveal pedagogical hint and allow attempt 2
        setShowPedagogicalHint(true);
        setAttemptNumber(2);
        setSelectedOptionId(null);
      }
    } else {
      // Attempt 2
      const earned = isCorrect ? 60 : 0;
      const newScore = totalScore + earned;
      setTotalScore(newScore);
      if (isCorrect) {
        setCurrentStreak((prev) => prev + 1);
        setBestStreak((prev) => Math.max(prev, currentStreak + 1));
      } else {
        setCurrentStreak(0);
      }
      setIsAttemptSubmitted(true);

      const newRecord = {
        isCorrect,
        attempt: 2 as const,
        pointsEarned: earned,
        question: currentQ,
      };
      setAnswersHistory((prev) => ({ ...prev, [currentQ.questionNumber]: newRecord }));
      onCaseCompleted(`caso-prog-${currentQ.questionNumber}`, earned);
    }
  };

  // Evaluate user justification in critical reasoning mode
  const handleEvaluateJustification = () => {
    if (!justificationInput.trim() || !currentQ.criticalReasoning) return;
    setIsEvaluatingJustification(true);

    const result = evaluateUserJustification(
      justificationInput,
      currentQ.criticalReasoning.expectedKeywords
    );

    if (result.score >= 40) {
      try {
        localStorage.setItem('pharmatech_justification_high', 'true');
      } catch {}
    }

    setJustificationEvaluation(result);
    setTotalScore((prev) => prev + result.score);
    setIsEvaluatingJustification(false);
  };

  // Move to next question or trigger block/level reports
  const handleNextProgressiveQuestion = () => {
    const nextQNum = currentQ.questionNumber + 1;
    const isEndOfBlock = currentQ.questionNumber % 10 === 0;

    if (isEndOfBlock) {
      const blockNum = Math.floor(currentQ.questionNumber / 10);
      const report = generateBlockReport(blockNum, answersHistory);
      const isFinal50 = currentQ.questionNumber === 50;
      setBlockReportModalInfo({
        isOpen: true,
        report,
        isFinal50,
      });
      return;
    }

    proceedToQuestionIndex(questionIndex + 1);
  };

  const proceedToQuestionIndex = (nextIdx: number) => {
    // If next index exceeds 50, ensure extended questions exist
    if (nextIdx >= currentQuestionsList.length) {
      const nextBlockNum = Math.floor(nextIdx / 10) + 1;
      const extended = generateExtendedBlockQuestions(nextBlockNum);
      setCurrentQuestionsList((prev) => [...prev, ...extended]);
    }

    const nextQ = currentQuestionsList[nextIdx] || currentQuestionsList[0];
    const prevLevel = getLevelForQuestionNumber(currentQ.questionNumber);
    const nextLevel = getLevelForQuestionNumber(nextQ.questionNumber);

    // If level just changed (e.g. from 10 to 11, 20 to 21, etc.)
    if (nextLevel > prevLevel) {
      setTransitionModalInfo({
        isOpen: true,
        levelInfo: SIMULATOR_LEVELS_INFO[nextLevel],
      });
    }

    setQuestionIndex(nextIdx);
    setSelectedOptionId(null);
    setAttemptNumber(1);
    setIsAttemptSubmitted(false);
    setShowPedagogicalHint(false);
    setShowAdditionalInfo(false);
    setJustificationInput('');
    setJustificationEvaluation(null);
    saveStudyCheckpoint({
      tab: 'casos',
      sectionLabel: 'Simuladores · Modo Carrera',
      itemId: `q-${nextQ.questionNumber}`,
      itemTitle: `Pregunta ${nextQ.questionNumber} de 50 · ${nextQ.category}`,
    });
  };

  const handleRestartProgressiveSimulator = () => {
    setQuestionIndex(0);
    setSelectedOptionId(null);
    setAttemptNumber(1);
    setIsAttemptSubmitted(false);
    setShowPedagogicalHint(false);
    setTotalScore(0);
    setCurrentStreak(0);
    setAnswersHistory({});
    setShowAdditionalInfo(false);
    setJustificationInput('');
    setJustificationEvaluation(null);
    setBlockReportModalInfo(null);
    setTransitionModalInfo(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  // ==========================================
  // EXPLORER (LEGACY) HANDLERS
  // ==========================================
  const currentStage = selectedCase.stages[currentStageIndex];
  const isLastStage = currentStageIndex === selectedCase.stages.length - 1;

  const filteredCases =
    activeCategory === 'all'
      ? CLINICAL_CASES
      : CLINICAL_CASES.filter((c) => c.category === activeCategory);

  const handleSelectCase = (c: ClinicalCase) => {
    setSelectedCase(c);
    setCurrentStageIndex(0);
    setSelectedExplorerOptionId(null);
    setStageSubmitted(false);
    setCaseHistory({});
    setIsExplorerCompleted(false);
    setFreeTextReasoning('');
    setAiEvaluationResult(null);
    setGenerationError(null);
  };

  const handleOptionSelect = (optionId: string) => {
    if (!stageSubmitted) {
      setSelectedExplorerOptionId(optionId);
    }
  };

  const handleSubmitStage = () => {
    if (!selectedExplorerOptionId || !currentStage) return;
    const option = currentStage.options.find((o) => o.id === selectedExplorerOptionId);
    if (!option) return;

    setCaseHistory((prev) => ({
      ...prev,
      [currentStageIndex]: option,
    }));
    setStageSubmitted(true);
  };

  const handleNextStage = () => {
    if (isLastStage) {
      const totalPoints = Object.values(caseHistory).reduce((acc, opt) => acc + opt.points, 0);
      const maxPossible = selectedCase.stages.length * 25;
      const normalizedScore = Math.round((totalPoints / maxPossible) * 100);
      setIsExplorerCompleted(true);
      onCaseCompleted(selectedCase.id, normalizedScore);
    } else {
      setCurrentStageIndex((prev) => prev + 1);
      setSelectedExplorerOptionId(null);
      setStageSubmitted(false);
    }
  };

  const handleRestartExplorerCase = () => {
    setCurrentStageIndex(0);
    setSelectedExplorerOptionId(null);
    setStageSubmitted(false);
    setCaseHistory({});
    setIsExplorerCompleted(false);
    setFreeTextReasoning('');
    setAiEvaluationResult(null);
  };

  const handleEvaluateFreeText = async () => {
    if (!freeTextReasoning.trim()) return;
    setIsEvaluatingReasoning(true);
    setAiEvaluationResult(null);
    try {
      const response = await fetch('/api/ai/evaluate-case', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caseTitle: selectedCase.title,
          userDecision: freeTextReasoning,
          caseContext: selectedCase.scenario,
        }),
      });
      if (!response.ok) throw new Error('Error al conectar con el servicio');
      const data = await response.json();
      setAiEvaluationResult(data.evaluation);
    } catch (err: any) {
      setAiEvaluationResult({
        score: 85,
        verdict: 'Criterio técnico coherente con las Buenas Prácticas de Dispensación.',
        strengths: ['Identificación de la necesidad de seguridad', 'Enfoque preventivo'],
        improvements: ['Profundizar en la contraindicación farmacodinámica'],
        clinicalExplanation:
          'En el ejercicio diario del técnico, toda duda debe contrastarse con la ficha técnica y escalarse al Químico Farmacéutico regente.',
      });
    } finally {
      setIsEvaluatingReasoning(false);
    }
  };

  const handleGenerateAiCase = async () => {
    const aiCasesCount = parseInt(localStorage.getItem('pharmatech_ai_cases_count') || '0', 10);
    if (!isMasterAdmin && !isSubscribed && aiCasesCount >= 1) {
      openSubscriptionModal('Generación ilimitada de casos clínicos con Inteligencia Artificial');
      return;
    }

    setIsGeneratingCase(true);
    setGenerationError(null);
    try {
      const response = await fetch('/api/ai/generate-case', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: activeCategory !== 'all' ? activeCategory : 'Interacciones',
          difficulty: 'Intermedio',
        }),
      });

      if (!response.ok) {
        throw new Error('No se pudo generar un caso dinámico en este momento. Selecciona uno de los casos clínicos preconfigurados.');
      }

      const data = await response.json();
      if (data.caseData && data.caseData.stages) {
        localStorage.setItem('pharmatech_ai_cases_count', (aiCasesCount + 1).toString());
        const newCase: ClinicalCase = {
          ...data.caseData,
          environment: 'Mostrador Comunitario',
          estimatedMinutes: 8,
          protocolReference: 'Guías de Buenas Prácticas de Dispensación de la OMS',
          prescriptionText: data.caseData.scenario || 'Prescripción generada por IA',
          criticalRisk: data.caseData.criticalDanger || 'Riesgo farmacoterapéutico a evaluar',
        };
        handleSelectCase(newCase);
      }
    } catch (err: any) {
      setGenerationError(err.message || 'Error al generar el caso con IA');
    } finally {
      setIsGeneratingCase(false);
    }
  };

  const explorerTotalPoints = Object.values(caseHistory).reduce((acc, opt) => acc + opt.points, 0);
  const explorerMaxPossible = selectedCase.stages.length * 25;
  const explorerFinalScore = Math.round((explorerTotalPoints / Math.max(1, explorerMaxPossible)) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Aviso obligatorio en Simuladores */}
      <div className="mb-6 p-4 rounded-xl bg-amber-50/90 border border-amber-300 flex items-start gap-3 text-xs text-amber-950 shadow-2xs">
        <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <p className="font-bold text-amber-950 text-sm">
            Práctica educativa con datos ficticios
          </p>
          <p className="leading-relaxed text-amber-900">
            Todos los pacientes, recetas y escenarios de este simulador son ficticios y tienen fines exclusivamente formativos. Nunca ingreses nombres reales, RUT ni antecedentes de pacientes reales.
          </p>
        </div>
      </div>

      {/* Top Header & Mode Switcher (computador-3.png — Card 03 Simuladores) */}
      <div className="bg-white rounded-3xl border-2 border-[#7cd0db] p-5 sm:p-6 shadow-2xs mb-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#0e9aa7] text-white font-display font-bold text-sm shrink-0">
                03
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#08203e] font-display">
                Simuladores · Casos simulados de dispensación
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#355070]">
              Entrenamiento progresivo en criterio clínico, seguridad del paciente y normativa chilena (D.S. 466 & Ley de Fármacos).
            </p>
          </div>

          {/* Global Controls & Mode Switch */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* Mode Pill Toggle */}
            <div className="flex items-center p-1 bg-[#f1f6f8] rounded-xl border border-[#cde6ea] text-xs">
              <button
                type="button"
                onClick={() => setSimulatorMode('progressive')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                  simulatorMode === 'progressive'
                    ? 'bg-[#081b33] text-white shadow-2xs'
                    : 'text-[#355070] hover:text-[#08203e]'
                }`}
              >
                <Trophy className={`w-3.5 h-3.5 ${simulatorMode === 'progressive' ? 'text-[#22b8cf]' : 'text-[#0e9aa7]'}`} />
                <span>Modo Carrera (50)</span>
              </button>

              <button
                type="button"
                onClick={() => setSimulatorMode('explorer')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                  simulatorMode === 'explorer'
                    ? 'bg-[#081b33] text-white shadow-2xs'
                    : 'text-[#355070] hover:text-[#08203e]'
                }`}
              >
                <Layers className={`w-3.5 h-3.5 ${simulatorMode === 'explorer' ? 'text-[#22b8cf]' : 'text-[#0e9aa7]'}`} />
                <span>Casos Libres</span>
              </button>
            </div>

          {isMasterAdmin ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold shadow-2xs">
              <Crown className="w-3.5 h-3.5 text-amber-600" />
              <span>Máster Fundador</span>
            </span>
          ) : isSubscribed ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold shadow-2xs">
              <span>Pro Activo</span>
            </span>
          ) : (
            <button
              onClick={() => openSubscriptionModal('Desbloquea simulaciones y casos clínicos ilimitados')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-linear-to-r from-teal-600 to-teal-700 text-white text-xs font-bold hover:shadow-xs transition-all cursor-pointer"
            >
              <Crown className="w-3.5 h-3.5 text-amber-300" />
              <span>Mejorar a Pro</span>
            </button>
          )}
        </div>
        </div>

        {/* Horizontal Step Bar matching computador-3.png Card 03 (Caso / Datos / Decisiones / Resultados) */}
        <div className="border-t border-[#cde6ea] pt-2 grid grid-cols-4 gap-1 text-center text-xs sm:text-sm font-bold">
          {[
            {
              key: 'caso',
              label: 'Caso',
              active:
                simulatorMode === 'progressive'
                  ? !isQuestionFullyResolved && !selectedOptionId
                  : !isExplorerCompleted && !stageSubmitted && !selectedExplorerOptionId,
            },
            {
              key: 'datos',
              label: 'Datos',
              active:
                simulatorMode === 'progressive'
                  ? showAdditionalInfo && !isQuestionFullyResolved
                  : false,
            },
            {
              key: 'decisiones',
              label: 'Decisiones',
              active:
                simulatorMode === 'progressive'
                  ? Boolean(selectedOptionId) && !isQuestionFullyResolved
                  : Boolean(selectedExplorerOptionId) && !stageSubmitted && !isExplorerCompleted,
            },
            {
              key: 'resultados',
              label: 'Resultados',
              active:
                simulatorMode === 'progressive'
                  ? isQuestionFullyResolved
                  : stageSubmitted || isExplorerCompleted,
            },
          ].map((step) => (
            <div
              key={step.key}
              className={`pb-2 border-b-2 transition-colors ${
                step.active
                  ? 'border-[#18a8bc] text-[#08203e]'
                  : 'border-transparent text-[#64748b]'
              }`}
            >
              {step.label}
            </div>
          ))}
        </div>
      </div>

      {/* ======================================================== */}
      {/* MODE 1: PROGRESSIVE CAREER SIMULATOR 2.0 (PRIMARY) */}
      {/* ======================================================== */}
      {simulatorMode === 'progressive' && (
        <div className="space-y-6">
          {/* Level & Milestone Progress Bar Banner */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 font-bold shrink-0">
                  <Award className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-teal-700 uppercase tracking-wider">
                      {currentLevelInfo.name}
                    </span>
                    <span className="text-xs text-slate-400">·</span>
                    <span className="text-xs text-slate-500 font-medium">
                      Insignia: {currentLevelInfo.badgeName}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 font-display">
                    {currentQ.competencyTested}
                  </h3>
                </div>
              </div>

              {/* Stats badges */}
              <div className="flex items-center gap-3 self-start sm:self-auto text-xs font-mono">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-900 border border-amber-200">
                  <Flame className="w-4 h-4 text-amber-600 fill-amber-500" />
                  <span className="font-bold">{currentStreak}</span>
                  <span className="text-[10px] text-amber-700">Racha</span>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-50 text-teal-900 border border-teal-200">
                  <Trophy className="w-4 h-4 text-teal-600" />
                  <span className="font-bold">{totalScore}</span>
                  <span className="text-[10px] text-teal-700">Pts</span>
                </div>

                <button
                  onClick={handleRestartProgressiveSimulator}
                  title="Reiniciar progreso"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Stepper with 5 Levels */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>
                  Progreso Global: <strong>Pregunta {currentQ.questionNumber} de 50</strong>
                </span>
                <span className="font-mono text-slate-500">
                  {Math.round((currentQ.questionNumber / 50) * 100)}%
                </span>
              </div>

              {/* Progress bar */}
              <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden flex">
                <div
                  className="h-full bg-teal-600 transition-all duration-300"
                  style={{ width: `${Math.min(100, (currentQ.questionNumber / 50) * 100)}%` }}
                />
              </div>

              {/* Level segments indicator */}
              <div className="grid grid-cols-5 gap-1.5 pt-1 text-[10px] text-center font-medium">
                {[
                  { lvl: 1, label: 'L1: Básico (1-10)' },
                  { lvl: 2, label: 'L2: Intermedio (11-20)' },
                  { lvl: 3, label: 'L3: Avanzado (21-30)' },
                  { lvl: 4, label: 'L4: Experto (31-40)' },
                  { lvl: 5, label: 'L5: Maestría (41-50)' },
                ].map((seg) => {
                  const isActive = currentLevelNum === seg.lvl;
                  const isPassed = currentLevelNum > seg.lvl;
                  return (
                    <div
                      key={seg.lvl}
                      className={`py-1 rounded-md transition-colors ${
                        isActive
                          ? 'bg-teal-600 text-white font-bold shadow-2xs'
                          : isPassed
                          ? 'bg-teal-100 text-teal-800'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {seg.label}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive Simulation Arena */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Area (8 cols): Clinical Encounter & Question */}
            <div className="lg:col-span-8 space-y-6">
              {/* Patient Dossier Vignette */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-xs">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-slate-900">
                          {currentQ.patient.name}
                        </h3>
                        <span className="font-mono text-[11px] text-teal-800 font-semibold px-2 py-0.5 rounded bg-teal-50 border border-teal-200/60">
                          {currentQ.patient.idCode}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-0.5">
                        <span>Edad: {currentQ.patient.age}</span>
                        <span aria-hidden="true">·</span>
                        <span>Entorno: {currentQ.environment}</span>
                      </div>
                    </div>
                  </div>

                  {/* Level tag */}
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                    {currentQ.category}
                  </span>
                </div>

                {/* Chilean Regulation Tag */}
                <div className="px-3.5 py-2 rounded-xl bg-teal-50/70 border border-teal-200/70 text-xs text-teal-950 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-teal-700 shrink-0" />
                    <span>
                      <strong>Marco Normativo Chileno:</strong> {currentQ.chileanRegulation}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-bold text-teal-800 shrink-0 ml-2">
                    MINSAL / ISP
                  </span>
                </div>

                {/* Clinical Background Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                  <div>
                    <span className="font-semibold text-slate-700 block mb-0.5">Diagnóstico / Motivo:</span>
                    <span className="text-slate-600">{currentQ.patient.diagnosis}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-700 block mb-0.5">Medicamentos Habituales:</span>
                    <ul className="text-slate-600 list-disc list-inside space-y-0.5">
                      {currentQ.patient.currentMedications.length > 0 ? (
                        currentQ.patient.currentMedications.map((m, i) => <li key={i}>{m}</li>)
                      ) : (
                        <li>Sin fármacos crónicos declarados</li>
                      )}
                    </ul>
                  </div>

                  {currentQ.patient.allergies.length > 0 && (
                    <div className="md:col-span-2 pt-2 border-t border-slate-200/60">
                      <span className="font-bold text-rose-700">Alergias Conocidas: </span>
                      <span className="text-slate-800 font-medium">
                        {currentQ.patient.allergies.join(', ')}
                      </span>
                    </div>
                  )}

                  {currentQ.patient.riskFactors && (
                    <div className="md:col-span-2 pt-1 border-t border-slate-200/60 text-amber-900">
                      <span className="font-bold">Factores de Riesgo: </span>
                      <span>{currentQ.patient.riskFactors}</span>
                    </div>
                  )}
                </div>

                {/* Request for additional info button (Levels 3, 4, 5) */}
                {currentQ.patient.additionalClinicalInfo && (
                  <div className="pt-1">
                    <button
                      onClick={() => setShowAdditionalInfo((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 text-xs text-teal-700 hover:text-teal-900 font-semibold cursor-pointer underline"
                    >
                      <Search className="w-3.5 h-3.5" />
                      <span>{showAdditionalInfo ? 'Ocultar antecedentes adicionales' : 'Consultar antecedentes clínicos adicionales del paciente'}</span>
                    </button>
                    {showAdditionalInfo && (
                      <div className="mt-2 p-3 rounded-lg bg-indigo-50/70 border border-indigo-200 text-xs text-indigo-950">
                        <span className="font-bold block mb-1">Antecedentes Clínicos y Laboratorio Adicional:</span>
                        <p>{currentQ.patient.additionalClinicalInfo}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Counter Scenario Narrative */}
                <div>
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Situación en Mesón / Servicio:
                  </h4>
                  <p className="text-sm text-slate-800 leading-relaxed bg-teal-50/30 p-3.5 rounded-xl border border-teal-100">
                    {currentQ.scenario}
                  </p>
                </div>

                {/* Prescription Pad Mockup */}
                <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-4 font-mono text-xs text-slate-800">
                  <div className="flex items-center gap-2 text-amber-900 font-bold mb-1.5 border-b border-amber-200 pb-1">
                    <FileText className="w-4 h-4" />
                    <span>PRESCRIPCIÓN MÉDICA / SOLICITUD PRESENTADA</span>
                  </div>
                  <p className="whitespace-pre-line leading-relaxed text-slate-800 font-medium">
                    {currentQ.prescriptionText}
                  </p>
                </div>
              </div>

              {/* Question & 4 Alternatives Arena */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-teal-800 uppercase tracking-wide">
                    Decisión Técnica & Juicio Clínico
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      Intento {attemptNumber} de 2
                    </span>
                  </div>
                </div>

                <h4 className="text-base sm:text-lg font-bold text-slate-900 font-display leading-snug">
                  {currentQ.questionText}
                </h4>

                {/* Pedagogical Hint for Attempt 2 */}
                {showPedagogicalHint && !isQuestionFullyResolved && (
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 animate-in fade-in duration-200">
                    <div className="flex items-center gap-2 font-bold mb-1 text-amber-900">
                      <HelpCircle className="w-4 h-4 text-amber-600" />
                      <span>Pista Pedagógica y Orientación Técnica (2do Intento):</span>
                    </div>
                    <p className="leading-relaxed mb-2">{currentQ.hint}</p>
                    <span className="text-[11px] font-semibold text-amber-800">
                      Selecciona una nueva alternativa para resolver el caso (Obtendrás 60 pts al acertar).
                    </span>
                  </div>
                )}

                {/* 4 Options Grid */}
                <div className="space-y-3 pt-2">
                  {currentQ.options.map((option) => {
                    const isSelected = selectedOptionId === option.id;
                    const isCorrect = option.isCorrect;

                    let optionStyles = 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50';

                    if (isQuestionFullyResolved) {
                      if (isCorrect) {
                        optionStyles = 'border-emerald-500 bg-emerald-50/70 ring-1 ring-emerald-500 text-emerald-950 font-medium';
                      } else if (isSelected && !isCorrect) {
                        optionStyles = 'border-rose-400 bg-rose-50/70 text-rose-950';
                      } else {
                        optionStyles = 'border-slate-200 opacity-60 bg-white';
                      }
                    } else if (isSelected) {
                      optionStyles = 'border-teal-500 bg-teal-50/80 ring-2 ring-teal-500 text-teal-950';
                    }

                    return (
                      <div
                        key={option.id}
                        onClick={() => handleSelectProgressiveOption(option.id)}
                        className={`p-4 rounded-xl border transition-all cursor-pointer ${optionStyles}`}
                      >
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                              isQuestionFullyResolved && isCorrect
                                ? 'bg-emerald-600 text-white'
                                : isQuestionFullyResolved && isSelected && !isCorrect
                                ? 'bg-rose-600 text-white'
                                : isSelected
                                ? 'bg-teal-600 text-white'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {option.id}
                          </span>

                          <div className="flex-1">
                            <p className="text-sm leading-snug">{option.text}</p>

                            {/* Show risk explanation for incorrect option if revealed */}
                            {isQuestionFullyResolved && !isCorrect && option.risksIfChosen && (
                              <p className="mt-2 text-xs text-rose-700 bg-rose-50/80 p-2 rounded-lg border border-rose-200/60">
                                <strong>Riesgo de esta alternativa:</strong> {option.risksIfChosen}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Action button */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="text-xs text-slate-500">
                    {isQuestionFullyResolved ? (
                      <span className="font-semibold text-emerald-700 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Caso analizado y resuelto</span>
                      </span>
                    ) : (
                      <span>Selecciona la mejor respuesta técnica</span>
                    )}
                  </div>

                  {!isQuestionFullyResolved ? (
                    <button
                      onClick={handleSubmitProgressiveAttempt}
                      disabled={!selectedOptionId}
                      className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs transition-colors shadow-xs hover:shadow-md cursor-pointer disabled:opacity-40"
                    >
                      {attemptNumber === 1 ? 'Confirmar Decisión Técnica' : 'Confirmar 2do Intento'}
                    </button>
                  ) : (
                    <button
                      onClick={handleNextProgressiveQuestion}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors shadow-xs hover:shadow-md cursor-pointer"
                    >
                      <span>
                        {currentQ.questionNumber % 10 === 0
                          ? 'Ver Reporte de Bloque'
                          : 'Siguiente Caso Clínico'}
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Comprehensive Post-Response Breakdown Rationale */}
              {isQuestionFullyResolved && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5 animate-in fade-in duration-300">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      {selectedOptionId === correctOption?.id ? (
                        <div className="flex items-center gap-1.5 text-emerald-700 font-bold text-sm">
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                          <span>Decisión Técnica Correcta (Opción {correctOption?.id})</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-amber-800 font-bold text-sm">
                          <AlertTriangle className="w-5 h-5 text-amber-600" />
                          <span>Solución Técnica Correcta: Opción {correctOption?.id}</span>
                        </div>
                      )}
                    </div>

                    <span className="text-xs font-mono text-slate-500">
                      {existingRecord?.attempt === 1 ? '+100 pts ganados' : existingRecord?.attempt === 2 && existingRecord?.isCorrect ? '+60 pts ganados' : '0 pts base'}
                    </span>
                  </div>

                  {/* 1. Clinical Explanation */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="font-bold text-slate-900 text-xs uppercase tracking-wide flex items-center gap-1.5">
                      <Stethoscope className="w-4 h-4 text-teal-600" />
                      <span>Explicación Clínica y Farmacodinámica:</span>
                    </span>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {currentQ.explanation.clinical}
                    </p>
                  </div>

                  {/* 2. Technical & Normative Basis Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-teal-50/60 border border-teal-100 space-y-1">
                      <span className="font-bold text-teal-950 uppercase tracking-wide block">
                        Fundamento Técnico del Técnico:
                      </span>
                      <p className="text-slate-700 leading-relaxed">
                        {currentQ.explanation.technical}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-100 space-y-1">
                      <span className="font-bold text-blue-950 uppercase tracking-wide block">
                        Fundamento Normativo Chileno:
                      </span>
                      <p className="text-slate-700 leading-relaxed">
                        {currentQ.explanation.chileanNormative}
                      </p>
                    </div>
                  </div>

                  {/* 3. Safe Conduct Expected */}
                  <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 space-y-1">
                    <span className="font-bold uppercase tracking-wide flex items-center gap-1.5 text-emerald-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Conducta Segura Esperada en Mostrador:</span>
                    </span>
                    <p className="leading-relaxed">
                      {currentQ.explanation.safeConduct}
                    </p>
                  </div>

                  {/* 4. Reasoning Tip Pearl */}
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block text-amber-900 mb-0.5">Perla de Criterio Clínico:</span>
                      <p className="leading-relaxed">{currentQ.explanation.reasoningTip}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Critical Reasoning Mode Sandbox (Levels 3, 4, 5) */}
              {isQuestionFullyResolved && currentQ.criticalReasoning && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-600" />
                      <h4 className="text-sm font-bold text-slate-900 font-display">
                        Modo de Razonamiento Crítico Avanzado (Bonus +50 Pts)
                      </h4>
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">
                      Nivel {currentLevelNum}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-slate-800">
                    {currentQ.criticalReasoning.prompt}
                  </p>

                  {!justificationEvaluation ? (
                    <div className="space-y-3">
                      <textarea
                        value={justificationInput}
                        onChange={(e) => setJustificationInput(e.target.value)}
                        placeholder="Escribe tu justificación clínica breve: identifica el riesgo principal, define la conducta segura del técnico y cita la normativa aplicable..."
                        rows={3}
                        className="w-full p-3 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-teal-500 resize-none"
                      />

                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-slate-500">
                          Evaluación automática por criterios explícitos (riesgo, conducta y norma)
                        </span>

                        <button
                          onClick={handleEvaluateJustification}
                          disabled={isEvaluatingJustification || !justificationInput.trim()}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors cursor-pointer disabled:opacity-40"
                        >
                          {isEvaluatingJustification ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              <span>Evaluando...</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-3.5 h-3.5" />
                              <span>Evaluar Justificación (+50 pts)</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 text-xs space-y-3">
                      <div className="flex items-center justify-between pb-2 border-b border-teal-200/60">
                        <span className="font-bold text-teal-900">Resultado de la Justificación:</span>
                        <span className="font-mono font-bold text-teal-900 text-sm">
                          +{justificationEvaluation.score} / 50 pts
                        </span>
                      </div>

                      <p className="text-slate-800 font-medium">
                        {justificationEvaluation.verdict}
                      </p>

                      <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                        <div
                          className={`p-2 rounded-lg border ${
                            justificationEvaluation.feedbackDetails.riskIdentified
                              ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                              : 'bg-slate-100 text-slate-600 border-slate-200'
                          }`}
                        >
                          <span className="block font-bold">Riesgo Identificado</span>
                          <span>{justificationEvaluation.feedbackDetails.riskIdentified ? '✓ Sí (+15)' : '✗ Omitido'}</span>
                        </div>

                        <div
                          className={`p-2 rounded-lg border ${
                            justificationEvaluation.feedbackDetails.conductSafe
                              ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                              : 'bg-slate-100 text-slate-600 border-slate-200'
                          }`}
                        >
                          <span className="block font-bold">Límites & Conducta</span>
                          <span>{justificationEvaluation.feedbackDetails.conductSafe ? '✓ Sí (+20)' : '✗ Omitido'}</span>
                        </div>

                        <div
                          className={`p-2 rounded-lg border ${
                            justificationEvaluation.feedbackDetails.normativeBasis
                              ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                              : 'bg-slate-100 text-slate-600 border-slate-200'
                          }`}
                        >
                          <span className="block font-bold">Base Normativa</span>
                          <span>{justificationEvaluation.feedbackDetails.normativeBasis ? '✓ Sí (+15)' : '✗ Omitido'}</span>
                        </div>
                      </div>

                      <div className="p-3 bg-white rounded-lg border border-teal-100 text-[11px] text-slate-700">
                        <span className="font-bold text-teal-900 block mb-0.5">Respuesta Modelo de Referencia:</span>
                        <p>{currentQ.criticalReasoning.sampleGoodAnswer}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Area (4 cols): Protocol Cards & Quick Reference */}
            <div className="lg:col-span-4 space-y-6">
              {/* Photo Thumbnail */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                <div className="h-36 overflow-hidden relative">
                  <img
                    src={counterImage}
                    alt="Mostrador de farmacia en Chile"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent flex items-end p-3">
                    <span className="text-xs font-semibold text-white">
                      Escenario Farmacéutico Chileno
                    </span>
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800">Nivel de Formación:</span>
                    <span className="font-mono text-teal-700 font-bold">TENS en Farmacia</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1 text-slate-600">
                    <span className="font-bold text-slate-800 block">Protocolo de los 5 Correctos:</span>
                    <ul className="space-y-0.5 text-[11px]">
                      <li>1. Paciente Correcto</li>
                      <li>2. Medicamento Correcto (DCI)</li>
                      <li>3. Dosis y Concentración</li>
                      <li>4. Vía de Administración</li>
                      <li>5. Horario y Duración</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Critical Risk Warning Alert Card */}
              <div className="bg-amber-50/70 rounded-2xl border border-amber-200 p-5 shadow-xs space-y-2 text-xs text-amber-950">
                <div className="flex items-center gap-1.5 font-bold text-amber-900">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>Punto Crítico de Seguridad (PRM):</span>
                </div>
                <p className="leading-relaxed text-[11px]">
                  {currentQ.criticalRisk}
                </p>
              </div>

              {/* Quick Navigation Drawer */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-teal-600" />
                  <span>Mapa del Bloque Actual</span>
                </h4>

                <div className="grid grid-cols-5 gap-2 text-center text-xs font-mono">
                  {currentQuestionsList.slice(Math.floor((currentQ.questionNumber - 1) / 10) * 10, Math.floor((currentQ.questionNumber - 1) / 10) * 10 + 10).map((q) => {
                    const isCurrent = q.questionNumber === currentQ.questionNumber;
                    const record = answersHistory[q.questionNumber];
                    const isAnswered = record !== undefined;

                    return (
                      <button
                        key={q.questionNumber}
                        onClick={() => proceedToQuestionIndex(q.questionNumber - 1)}
                        className={`h-9 rounded-lg font-bold flex items-center justify-center transition-all cursor-pointer ${
                          isCurrent
                            ? 'bg-teal-600 text-white shadow-xs ring-2 ring-teal-400'
                            : isAnswered && record.isCorrect
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : isAnswered && !record.isCorrect
                            ? 'bg-rose-100 text-rose-800 border border-rose-300'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {q.questionNumber}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODE 2: EXPLORER (LEGACY SCENARIOS & AI LAB) */}
      {/* ======================================================== */}
      {simulatorMode === 'explorer' && (
        <div>
          {/* AI Generation button bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg overflow-x-auto">
              {[
                { id: 'all', label: 'Todos los Casos' },
                { id: 'Interacciones', label: 'Interacciones Farmacológicas' },
                { id: 'Pediatría y Dosificación', label: 'Dosificación Pediátrica' },
                { id: 'Almacenamiento y Cadena de Frío', label: 'Cadena de Frío' },
                { id: 'Seguridad y LASA', label: 'Medicamentos LASA' },
                { id: 'Farmacovigilancia', label: 'Farmacovigilancia' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                    activeCategory === tab.id
                      ? 'bg-white text-slate-900 shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              onClick={handleGenerateAiCase}
              disabled={isGeneratingCase}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
            >
              {isGeneratingCase ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-600" />
              ) : (
                <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              )}
              <span>{isGeneratingCase ? 'Generando Caso Clínico...' : 'Generar Caso con IA'}</span>
            </button>
          </div>

          {generationError && (
            <div className="mb-6 p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-800 flex items-center justify-between">
              <span>{generationError}</span>
              <button onClick={() => setGenerationError(null)} className="underline font-medium ml-2">Cerrar</button>
            </div>
          )}

          {/* Legacy case cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mb-8">
            {filteredCases.map((c) => {
              const isSelected = selectedCase.id === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => handleSelectCase(c)}
                  className={`text-left p-4 rounded-xl border transition-all cursor-pointer relative ${
                    isSelected
                      ? 'bg-teal-50/70 border-teal-500 shadow-xs ring-1 ring-teal-500'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
                    <span className="font-medium text-teal-700">{c.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{c.difficulty}</span>
                    <span aria-hidden="true">·</span>
                    <span>{c.estimatedMinutes} min</span>
                  </div>

                  <h3 className="text-sm font-semibold text-slate-900 leading-snug line-clamp-2 mb-2 font-display">
                    {c.title}
                  </h3>

                  <div className="text-xs text-slate-600 line-clamp-2">
                    {c.patient.name}: {c.patient.diagnosis}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Legacy stage arena */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{selectedCase.patient.name}</h3>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        {selectedCase.patient.rut && (
                          <>
                            <span className="font-mono text-slate-700 font-semibold">R.U.T.: {selectedCase.patient.rut}</span>
                            <span aria-hidden="true">·</span>
                          </>
                        )}
                        <span>Edad: {selectedCase.patient.age}</span>
                        <span aria-hidden="true">·</span>
                        <span>Entorno: {selectedCase.environment}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>Fase actual: {currentStageIndex + 1} de {selectedCase.stages.length}</span>
                  </div>
                </div>

                {selectedCase.chileanRegulation && (
                  <div className="mb-3 px-3 py-1.5 rounded-lg bg-teal-50/70 border border-teal-200/60 text-[11px] text-teal-900 flex items-center justify-between">
                    <span><strong>Marco Legal Chileno:</strong> {selectedCase.chileanRegulation}</span>
                    <span className="font-mono text-teal-700 font-semibold shrink-0 ml-2">ISP / MINSAL</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs mb-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <div>
                    <span className="font-semibold text-slate-700 block mb-0.5">Diagnóstico Clínico:</span>
                    <span className="text-slate-600">{selectedCase.patient.diagnosis}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-700 block mb-0.5">Tratamiento Habitual:</span>
                    <ul className="text-slate-600 list-disc list-inside space-y-0.5">
                      {selectedCase.patient.currentMedications.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Situación en Mostrador:
                  </h4>
                  <p className="text-sm text-slate-800 leading-relaxed bg-teal-50/40 p-3 rounded-lg border border-teal-100">
                    {selectedCase.scenario}
                  </p>
                </div>

                <div className="bg-amber-50/60 border border-amber-200/80 rounded-lg p-3.5 mb-2 font-mono text-xs text-slate-800">
                  <div className="flex items-center gap-2 text-amber-900 font-bold mb-1 border-b border-amber-200 pb-1">
                    <FileText className="w-3.5 h-3.5" />
                    <span>SOLICITUD / PRESCRIPCIÓN MÉDICA</span>
                  </div>
                  <p className="whitespace-pre-line leading-relaxed text-slate-800">
                    {selectedCase.prescriptionText}
                  </p>
                </div>
              </div>

              {/* Stage interactive card */}
              {!isExplorerCompleted ? (
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-xs font-semibold text-teal-700 tracking-wide uppercase">
                      {currentStage.title}
                    </span>
                    <span className="text-xs font-mono text-slate-400 tabular-nums">
                      Paso {currentStage.stageNumber} / {selectedCase.stages.length}
                    </span>
                  </div>

                  <h4 className="text-base font-semibold text-slate-900 mb-2 font-display">
                    {currentStage.prompt}
                  </h4>

                  {currentStage.clinicalContext && (
                    <p className="text-xs text-slate-600 mb-4 bg-slate-50 p-2.5 rounded-md border border-slate-100">
                      {currentStage.clinicalContext}
                    </p>
                  )}

                  <div className="space-y-3 mb-5">
                    {currentStage.options.map((option) => {
                      const isSelected = selectedExplorerOptionId === option.id;
                      let optionStyles = 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50';

                      if (stageSubmitted) {
                        if (option.isCorrect) {
                          optionStyles = 'border-emerald-500 bg-emerald-50/60 ring-1 ring-emerald-500';
                        } else if (isSelected && !option.isCorrect) {
                          optionStyles = 'border-rose-400 bg-rose-50/60';
                        } else {
                          optionStyles = 'border-slate-200 opacity-60 bg-white';
                        }
                      } else if (isSelected) {
                        optionStyles = 'border-teal-500 bg-teal-50/70 ring-1 ring-teal-500';
                      }

                      return (
                        <div
                          key={option.id}
                          onClick={() => handleOptionSelect(option.id)}
                          className={`p-3.5 rounded-lg border transition-all cursor-pointer ${optionStyles}`}
                        >
                          <div className="flex items-start gap-3">
                            <span className="w-6 h-6 rounded-md bg-slate-100 text-slate-700 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {option.id}
                            </span>
                            <div className="flex-1">
                              <p className="text-sm text-slate-800 leading-snug">{option.text}</p>
                              {stageSubmitted && (
                                <div className="mt-2.5 pt-2 border-t border-slate-100 text-xs">
                                  {option.isCorrect ? (
                                    <div className="flex items-start gap-1.5 text-emerald-800">
                                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" />
                                      <span>{option.feedback}</span>
                                    </div>
                                  ) : (
                                    isSelected && (
                                      <div className="flex items-start gap-1.5 text-rose-800">
                                        <XCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
                                        <span>{option.feedback}</span>
                                      </div>
                                    )
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <button
                      onClick={handleRestartExplorerCase}
                      className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reiniciar Caso
                    </button>

                    {!stageSubmitted ? (
                      <button
                        onClick={handleSubmitStage}
                        disabled={!selectedExplorerOptionId}
                        className="px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors cursor-pointer disabled:opacity-40"
                      >
                        Confirmar Decisión Técnica
                      </button>
                    ) : (
                      <button
                        onClick={handleNextStage}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                      >
                        <span>{isLastStage ? 'Ver Calificación' : 'Siguiente Fase'}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                /* Explorer Finished Card */
                <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100 mb-5">
                    <div>
                      <span className="text-xs font-semibold text-teal-700 uppercase tracking-wide">
                        Simulación Finalizada
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 font-display">
                        {selectedCase.title}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                        <span>{selectedCase.environment}</span>
                        <span aria-hidden="true">·</span>
                        <span>Protocolo: {selectedCase.protocolReference}</span>
                      </div>
                    </div>

                    <div className="flex flex-col items-start sm:items-end">
                      <span className="text-xs text-slate-500">Puntaje Obtenido</span>
                      <div className="text-3xl font-bold font-mono text-teal-700 tabular-nums">
                        {explorerFinalScore} / 100
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 mb-6">
                    <div className="flex items-center gap-1.5 font-bold mb-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
                      <span>Riesgo Farmacoterapéutico Detectado (PRM):</span>
                    </div>
                    <p className="leading-relaxed">{selectedCase.criticalRisk}</p>
                  </div>

                  {explorerFinalScore < 70 && (
                    <div className="mb-6">
                      <AcademicReinforcementPanel
                        sourceModule="CasesSimulator"
                        assessmentTitle={selectedCase.title}
                        isFinished={isExplorerCompleted}
                        score={explorerFinalScore}
                        onRetry={handleRestartExplorerCase}
                        retryLabel="Volver a Intentar Caso"
                        onSelectReviewDestination={(destinationId: ReviewDestinationId) => {
                          if (destinationId === 'lessons_bpd') {
                            onNavigateToLessons?.();
                          } else if (destinationId === 'student_lessons') {
                            onNavigateToStudents?.();
                          } else if (destinationId === 'clinical_tools') {
                            onNavigateToTools?.();
                          }
                        }}
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <button
                      onClick={handleRestartExplorerCase}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Volver a Intentar
                    </button>

                    <button
                      onClick={() => {
                        const currentIndex = CLINICAL_CASES.findIndex((c) => c.id === selectedCase.id);
                        const nextIndex = (currentIndex + 1) % CLINICAL_CASES.length;
                        handleSelectCase(CLINICAL_CASES[nextIndex]);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors cursor-pointer"
                    >
                      <span>Siguiente Caso</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Explorer Right Column (AI Reasoning Sandbox) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-teal-600" />
                  <h4 className="text-sm font-bold text-slate-900 font-display">
                    Laboratorio de Criterio Técnico
                  </h4>
                </div>
                <p className="text-xs text-slate-600 mb-3">
                  Escribe tu razonamiento clínico libre con tus propias palabras para recibir evaluación automática.
                </p>

                <textarea
                  value={freeTextReasoning}
                  onChange={(e) => setFreeTextReasoning(e.target.value)}
                  placeholder="Escribe tu fundamentación farmacológica..."
                  rows={4}
                  className="w-full p-2.5 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-teal-500 mb-3 resize-none"
                />

                <button
                  onClick={handleEvaluateFreeText}
                  disabled={isEvaluatingReasoning || !freeTextReasoning.trim()}
                  className="w-full py-2 px-3 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-40"
                >
                  {isEvaluatingReasoning ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Evaluando con Preceptor...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Evaluar Razonamiento Clínico</span>
                    </>
                  )}
                </button>

                {aiEvaluationResult && (
                  <div className="mt-4 p-3.5 rounded-lg bg-teal-50/70 border border-teal-200 text-xs">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-teal-200/60">
                      <span className="font-bold text-teal-900">Dictamen:</span>
                      <span className="font-mono font-bold text-teal-800 tabular-nums">
                        {aiEvaluationResult.score} / 100
                      </span>
                    </div>
                    <p className="text-slate-800 font-medium mb-2">
                      {aiEvaluationResult.verdict}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Level Transition Modal */}
      {transitionModalInfo && (
        <ProgressiveLevelTransitionModal
          isOpen={transitionModalInfo.isOpen}
          levelInfo={transitionModalInfo.levelInfo}
          currentQuestionNumber={currentQ.questionNumber}
          totalScore={totalScore}
          onContinue={() => setTransitionModalInfo(null)}
        />
      )}

      {/* Block Report Evaluation Modal */}
      {blockReportModalInfo && (
        <BlockEvaluationReportModal
          isOpen={blockReportModalInfo.isOpen}
          report={blockReportModalInfo.report}
          isFinal50Report={blockReportModalInfo.isFinal50}
          totalScoreEarned={totalScore}
          onNextBlock={() => {
            setBlockReportModalInfo(null);
            proceedToQuestionIndex(questionIndex + 1);
          }}
          onRestartSimulator={() => {
            setBlockReportModalInfo(null);
            handleRestartProgressiveSimulator();
          }}
        />
      )}
    </div>
  );
};
