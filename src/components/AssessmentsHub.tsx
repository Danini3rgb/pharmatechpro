import React, { useState, useEffect } from 'react';
import { ExamQuestion } from '../types/pharmacy';
import {
  SHIFT_CHECK_QUESTIONS,
  CERTIFICATION_EXAM_QUESTIONS,
  CRITICAL_DRUGS_QUESTIONS,
  LEGAL_REGULATION_QUESTIONS,
  ALL_ASSESSMENTS_METRICS,
} from '../data/assessmentsData';
import {
  ShieldCheck,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Award,
  ChevronRight,
  ChevronLeft,
  Printer,
  Sparkles,
  Clock,
  BookOpen,
  AlertTriangle,
  Scale,
  Activity,
  Layers,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { saveEvaluationToFirestore } from '../services/firebaseSync';
import { AcademicReinforcementPanel } from './trophies/AcademicReinforcementPanel';
import type { ReviewDestinationId } from '../services/trophyShowcaseClient';

type AssessmentModuleId = 'shift' | 'cert' | 'critical' | 'legal';

interface AssessmentsHubProps {
  readonly onNavigateToLessons?: () => void;
  readonly onNavigateToStudents?: () => void;
  readonly onNavigateToCases?: () => void;
}

export const AssessmentsHub: React.FC<AssessmentsHubProps> = ({
  onNavigateToLessons,
  onNavigateToStudents,
  onNavigateToCases,
}) => {
  const { user } = useAuth();
  const [examType, setExamType] = useState<AssessmentModuleId>('shift');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [qIndex: number]: number }>({});
  const [isExamSubmitted, setIsExamSubmitted] = useState<boolean>(false);
  const [studentName, setStudentName] = useState<string>(() => {
    return user?.name || localStorage.getItem('pharmatech_user_name') || 'Estudiante / Participante';
  });
  const [showCertificate, setShowCertificate] = useState<boolean>(false);

  // Sync student name if user changes
  useEffect(() => {
    if (user?.name) {
      setStudentName(user.name);
    }
  }, [user]);

  const getModuleQuestions = (type: AssessmentModuleId): ExamQuestion[] => {
    switch (type) {
      case 'shift':
        return SHIFT_CHECK_QUESTIONS;
      case 'cert':
        return CERTIFICATION_EXAM_QUESTIONS;
      case 'critical':
        return CRITICAL_DRUGS_QUESTIONS;
      case 'legal':
        return LEGAL_REGULATION_QUESTIONS;
      default:
        return SHIFT_CHECK_QUESTIONS;
    }
  };

  const getModuleTitle = (type: AssessmentModuleId): string => {
    switch (type) {
      case 'shift':
        return 'Check Rápido de Turno & BPD';
      case 'cert':
        return 'Simulacro Integral de Práctica en Farmacia';
      case 'critical':
        return 'Simulacro: Fármacos Críticos y Alto Riesgo';
      case 'legal':
        return 'Simulacro: Legislación y Regulación Farmacéutica';
      default:
        return 'Evaluación Formativa de Práctica';
    }
  };

  const activeQuestions: ExamQuestion[] = getModuleQuestions(examType);
  const currentQuestion = activeQuestions[currentQuestionIndex] || activeQuestions[0];
  const isLastQuestion = currentQuestionIndex === activeQuestions.length - 1;
  const answeredCount = Object.keys(selectedAnswers).length;
  const progressPercent = Math.round((answeredCount / activeQuestions.length) * 100);

  const handleSelectAnswer = (ansIndex: number) => {
    if (isExamSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: ansIndex,
    }));
  };

  const handleNextQuestion = () => {
    if (!isLastQuestion) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleJumpToQuestion = (idx: number) => {
    if (idx >= 0 && idx < activeQuestions.length) {
      setCurrentQuestionIndex(idx);
    }
  };

  const handleSubmitExam = async () => {
    setIsExamSubmitted(true);

    // Calculate score
    let calculatedCorrect = 0;
    activeQuestions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswerIndex) {
        calculatedCorrect += 1;
      }
    });
    const calculatedScore = Math.round((calculatedCorrect / activeQuestions.length) * 100);

    // Save to localStorage for profile and badges tracking
    try {
      localStorage.setItem('pharmatech_latest_assessment_score', calculatedScore.toString());
      localStorage.setItem('pharmatech_student_exam_score', calculatedScore.toString());
      const existingHistory = JSON.parse(localStorage.getItem('pharmatech_assessments_history') || '[]');
      existingHistory.unshift({
        moduleId: examType,
        moduleTitle: getModuleTitle(examType),
        score: calculatedScore,
        correctCount: calculatedCorrect,
        totalQuestions: activeQuestions.length,
        date: new Date().toISOString(),
      });
      localStorage.setItem('pharmatech_assessments_history', JSON.stringify(existingHistory.slice(0, 10)));
    } catch (e) {
      console.warn('Storage note:', e);
    }

    // Sync to Firestore ONLY if authenticated with real Google session
    if (user?.id && user.provider === 'google' && user.verified) {
      try {
        await saveEvaluationToFirestore(
          user.id,
          'student_exam',
          getModuleTitle(examType),
          calculatedScore,
          calculatedScore >= 75 ? 'Simulacro Superado' : 'Por Reforzar',
          `Aciertos: ${calculatedCorrect} de ${activeQuestions.length} (${calculatedScore}%). Respondidas: ${answeredCount}.`
        );
      } catch (err) {
        console.warn('Firestore evaluation sync note:', err);
      }
    }
  };

  const handleRestartExam = (type: AssessmentModuleId) => {
    setExamType(type);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsExamSubmitted(false);
    setShowCertificate(false);
  };

  // Calculate score
  let correctCount = 0;
  activeQuestions.forEach((q, idx) => {
    if (selectedAnswers[idx] === q.correctAnswerIndex) {
      correctCount += 1;
    }
  });
  const scorePercent = Math.round((correctCount / activeQuestions.length) * 100);
  const isPassed = scorePercent >= 75;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Info */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pb-5 border-b border-[#cde6ea]">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#eef9fb] text-[#0e9aa7] border border-[#cde6ea] uppercase tracking-wider font-mono">
              Centro de Simulacros Formativos · 80 Preguntas
            </span>
            <span className="text-xs text-[#355070] font-mono">D.S. 466 / D.S. 404 / D.S. 405</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#08203e] font-display">
            Evaluaciones Formativas y Simulacros de Estudio
          </h2>
          <p className="text-xs sm:text-sm text-[#355070] mt-1 max-w-2xl">
            Practica tus conocimientos en farmacología, buenas prácticas de dispensación, fármacos de alto riesgo y normativa farmacéutica mediante simulacros de uso educativo interno.
          </p>
        </div>

        {/* Global summary badge */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="px-3.5 py-2 rounded-xl bg-white border border-[#cde6ea] text-left">
            <div className="text-[10px] uppercase font-bold text-[#355070] font-mono">Banco Activo</div>
            <div className="text-sm font-extrabold text-[#08203e] font-mono">
              {ALL_ASSESSMENTS_METRICS.totalQuestions} Preguntas Técnicas
            </div>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-[#eef9fb] border border-[#7cd0db] text-left">
            <div className="text-[10px] uppercase font-bold text-[#0e9aa7] font-mono">Aprobación</div>
            <div className="text-sm font-extrabold text-[#08203e] font-mono">≥ 75% Exigencia</div>
          </div>
        </div>
      </div>

      {/* Module Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-6">
        {/* Module 1: Check de Turno */}
        <button
          onClick={() => handleRestartExam('shift')}
          className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
            examType === 'shift'
              ? 'bg-[#eef9fb] border-2 border-[#7cd0db] shadow-2xs'
              : 'bg-white border-[#cde6ea] hover:border-[#7cd0db] hover:bg-[#f8fafc]'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-2">
              <div className={`p-1.5 rounded-lg ${examType === 'shift' ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                <Activity className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-900">Check de Turno</span>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-800 font-mono">
              15 Preguntas
            </span>
          </div>
          <p className="text-[11px] text-slate-500 line-clamp-1">
            5 correctos, LASA, cadena de frío y bioseguridad.
          </p>
        </button>

        {/* Module 2: Examen Integral */}
        <button
          onClick={() => handleRestartExam('cert')}
          className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
            examType === 'cert'
              ? 'bg-teal-50 border-teal-400 ring-2 ring-teal-500/20 shadow-xs'
              : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-2">
              <div className={`p-1.5 rounded-lg ${examType === 'cert' ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                <Award className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-900">Examen Integral</span>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 font-mono">
              30 Preguntas
            </span>
          </div>
          <p className="text-[11px] text-slate-500 line-clamp-1">
            Casos clínicos, dosimetría, RAMs e interacciones.
          </p>
        </button>

        {/* Module 3: Fármacos Críticos */}
        <button
          onClick={() => handleRestartExam('critical')}
          className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
            examType === 'critical'
              ? 'bg-teal-50 border-teal-400 ring-2 ring-teal-500/20 shadow-xs'
              : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-2">
              <div className={`p-1.5 rounded-lg ${examType === 'critical' ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                <AlertTriangle className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-900">Fármacos Críticos</span>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 font-mono">
              20 Preguntas
            </span>
          </div>
          <p className="text-[11px] text-slate-500 line-clamp-1">
            Acenocumarol, Digoxina, Litio, Fentanilo, Enoxaparina.
          </p>
        </button>

        {/* Module 4: Legislación Farmacéutica */}
        <button
          onClick={() => handleRestartExam('legal')}
          className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
            examType === 'legal'
              ? 'bg-teal-50 border-teal-400 ring-2 ring-teal-500/20 shadow-xs'
              : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-2">
              <div className={`p-1.5 rounded-lg ${examType === 'legal' ? 'bg-[#0b1b32] text-teal-300' : 'bg-slate-100 text-slate-600'}`}>
                <Scale className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-900">Legislación ISP</span>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#0b1b32]/10 text-[#0b1b32] font-mono">
              15 Preguntas
            </span>
          </div>
          <p className="text-[11px] text-slate-500 line-clamp-1">
            D.S. 466, D.S. 404/405, Ley 20.724 y Ley Cenabast.
          </p>
        </button>
      </div>

      {!isExamSubmitted ? (
        /* Ongoing Question View */
        <div className="max-w-4xl mx-auto space-y-4">
          {/* Question Navigator Grid */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-teal-600" />
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">
                  Navegador del Examen ({answeredCount} de {activeQuestions.length} respondidas)
                </span>
              </div>
              <span className="text-xs font-mono font-bold text-teal-700 tabular-nums">
                {progressPercent}% completado
              </span>
            </div>

            {/* Linear Progress Bar */}
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-3">
              <div
                className="bg-teal-600 h-full transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Quick jump circles */}
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto p-1 bg-slate-50 rounded-lg border border-slate-100">
              {activeQuestions.map((_, qIdx) => {
                const isAnswered = selectedAnswers[qIdx] !== undefined;
                const isCurrent = currentQuestionIndex === qIdx;

                return (
                  <button
                    key={qIdx}
                    onClick={() => handleJumpToQuestion(qIdx)}
                    title={`Pregunta ${qIdx + 1}${isAnswered ? ' (Respondida)' : ' (Pendiente)'}`}
                    className={`w-7 h-7 rounded-md text-[11px] font-bold font-mono transition-all cursor-pointer flex items-center justify-center ${
                      isCurrent
                        ? 'bg-slate-900 text-white ring-2 ring-teal-500 ring-offset-1 shadow-xs'
                        : isAnswered
                        ? 'bg-teal-600 text-white hover:bg-teal-700'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {qIdx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Question Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            {/* Progress Header */}
            <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200/80 font-mono">
                  {currentQuestion.category}
                </span>
              </div>
              <span className="text-xs font-mono font-semibold text-slate-500 tabular-nums">
                Pregunta {currentQuestionIndex + 1} de {activeQuestions.length}
              </span>
            </div>

            {/* Vignette (if exists) */}
            {currentQuestion.vignette && (
              <div className="p-3.5 rounded-xl bg-teal-50/50 border border-teal-100 text-xs sm:text-sm text-slate-800 mb-4 leading-relaxed">
                <div className="flex items-center gap-1.5 font-bold text-teal-900 mb-1">
                  <BookOpen className="w-3.5 h-3.5 text-teal-600" />
                  <span>Caso Clínico / Situación Práctica:</span>
                </div>
                {currentQuestion.vignette}
              </div>
            )}

            {/* Question Stem */}
            <h3 className="text-base sm:text-lg font-semibold text-slate-900 mb-5 font-display leading-snug">
              {currentQuestion.question}
            </h3>

            {/* Options List */}
            <div className="space-y-3 mb-6">
              {currentQuestion.options.map((optText, oIdx) => {
                const isSelected = selectedAnswers[currentQuestionIndex] === oIdx;
                return (
                  <div
                    key={oIdx}
                    onClick={() => handleSelectAnswer(oIdx)}
                    className={`p-4 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer ${
                      isSelected
                        ? 'border-teal-600 bg-teal-50/80 ring-2 ring-teal-500/30 font-medium text-slate-900 shadow-2xs'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70 text-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected
                            ? 'bg-teal-600 text-white'
                            : 'bg-slate-100 text-slate-600 border border-slate-200'
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                      <span className="leading-relaxed flex-1">{optText}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Question Navigation Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={handlePrevQuestion}
                disabled={currentQuestionIndex === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer disabled:opacity-40"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Anterior</span>
              </button>

              <div className="flex items-center gap-2">
                {!isLastQuestion ? (
                  <button
                    onClick={handleNextQuestion}
                    disabled={selectedAnswers[currentQuestionIndex] === undefined}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors cursor-pointer disabled:opacity-40"
                  >
                    <span>Siguiente Pregunta</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmitExam}
                    disabled={selectedAnswers[currentQuestionIndex] === undefined}
                    className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer disabled:opacity-40 shadow-xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Finalizar y Calificar ({answeredCount}/{activeQuestions.length})</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Exam Results Scorecard */
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-100">
              <div>
                <span className="text-xs font-semibold text-teal-700 uppercase tracking-wide font-mono">
                  Resultado del Simulacro Formativo (Uso Interno)
                </span>
                <h3 className="text-2xl font-bold text-slate-900 font-display mt-0.5">
                  {getModuleTitle(examType)}
                </h3>
                <div className="flex items-center gap-2 text-xs text-slate-500 mt-1 font-mono">
                  <span>{correctCount} de {activeQuestions.length} aciertos</span>
                  <span aria-hidden="true">·</span>
                  <span>Referencia formativa: 75%</span>
                </div>
              </div>

              <div className="flex flex-col items-start sm:items-end">
                <span className="text-xs text-slate-500 font-mono">Puntaje de Simulacro</span>
                <div className="text-4xl font-extrabold font-mono text-teal-700 tabular-nums">
                  {scorePercent}%
                </div>
                <span
                  className={`text-xs font-bold mt-1 px-2.5 py-0.5 rounded-full font-mono ${
                    isPassed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {isPassed ? 'SIMULACRO SUPERADO' : 'REFORZAR CONCEPTOS'}
                </span>
              </div>
            </div>

            {/* If passed, input for certificate */}
            {isPassed && (
              <div className="mt-6 p-4 rounded-xl bg-teal-50/60 border border-teal-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Simulacro completado sobre el umbral de referencia.
                    </h4>
                    <p className="text-xs text-slate-600">
                      Puedes generar un registro educativo interno de este simulacro (no habilita para ejercer ni reemplaza certificación oficial).
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Tu nombre completo"
                    className="p-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-teal-500 font-medium"
                  />
                  <button
                    onClick={() => setShowCertificate(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap shadow-2xs"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Ver Constancia</span>
                  </button>
                </div>
              </div>
            )}

            {/* Academic reinforcement for failed assessments (<75%) */}
            {!isPassed && (
              <AcademicReinforcementPanel
                sourceModule="AssessmentsHub"
                assessmentTitle={getModuleTitle(examType)}
                isFinished={isExamSubmitted}
                score={scorePercent}
                onRetry={() => handleRestartExam(examType)}
                retryLabel="Volver a intentar simulacro"
                onSelectReviewDestination={(destinationId: ReviewDestinationId) => {
                  if (destinationId === 'lessons_bpd') {
                    onNavigateToLessons?.();
                  } else if (destinationId === 'student_lessons') {
                    onNavigateToStudents?.();
                  } else if (destinationId === 'clinical_cases') {
                    onNavigateToCases?.();
                  }
                }}
              />
            )}

            {/* Restart action */}
            <div className="flex justify-between items-center pt-4 mt-4 border-t border-slate-100 text-xs">
              <span className="text-slate-500 font-mono">
                Módulo evaluativo completado el {new Date().toLocaleDateString('es-CL')}
              </span>
              <button
                onClick={() => handleRestartExam(examType)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Repetir Evaluación</span>
              </button>
            </div>
          </div>

          {/* Digital Certificate Modal Mockup */}
          {showCertificate && (
            <div className="bg-white rounded-2xl border-2 border-teal-600 p-8 shadow-md text-center max-w-2xl mx-auto relative print:border-none">
              <div className="border border-teal-200 p-6 rounded-xl">
                <div className="w-12 h-12 rounded-full bg-teal-600 text-white flex items-center justify-center mx-auto mb-3">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-[10px] font-bold uppercase tracking-wider text-amber-950 mb-3">
                  Registro educativo interno · No habilita para ejercer
                </div>
                <div className="text-xs font-semibold tracking-widest text-teal-700 uppercase mb-1">
                  PharmaTech Pro · Registro Interno de Práctica
                </div>
                <h3 className="text-2xl font-bold font-display text-slate-900 mb-2">
                  Constancia Interna de Simulacro Formativo
                </h3>
                <p className="text-xs text-slate-500 mb-3">
                  Registro educativo emitido para el participante
                </p>
                <div className="text-xl font-bold text-slate-900 font-display pb-2 border-b border-slate-200 max-w-md mx-auto mb-4">
                  {studentName || 'Estudiante / Participante'}
                </div>
                <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed mb-4">
                  Completó el simulacro formativo interno{' '}
                  <span className="font-semibold text-slate-900">&quot;{getModuleTitle(examType)}&quot;</span> en PharmaTech Pro, obteniendo un puntaje referencial de{' '}
                  <span className="font-bold text-teal-800">{scorePercent}%</span> en ejercicios sobre buenas prácticas de dispensación, pares LASA, farmacovigilancia y normativa sanitaria.
                </p>
                <div className="p-3 rounded-lg bg-amber-50 border-2 border-amber-300 text-[10px] text-amber-950 leading-relaxed mb-4 max-w-lg mx-auto text-left">
                  <strong>REGISTRO EDUCATIVO INTERNO · NO HABILITA PARA EJERCER:</strong> Esta constancia documenta únicamente un puntaje de práctica interna dentro de PharmaTech Pro. No acredita identidad, no constituye título técnico ni grado académico, y no habilita ni certifica legalmente para ejercer ante MINSAL, ISP, SEREMI, Superintendencia de Salud ni empleadores.
                </div>
                <div className="flex items-center justify-around text-xs text-slate-500 pt-4 border-t border-slate-100">
                  <div>
                    <span className="block font-semibold text-slate-800">PharmaTech Pro</span>
                    <span className="text-[11px]">Uso formativo complementario</span>
                  </div>
                  <div>
                    <span className="block font-semibold text-slate-800">Fecha de Registro</span>
                    <span className="text-[11px] font-mono">{new Date().toLocaleDateString('es-CL')}</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex justify-center gap-3">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Imprimir Constancia
                </button>
                <button
                  onClick={() => setShowCertificate(false)}
                  className="px-3.5 py-1.5 text-xs font-semibold text-slate-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg cursor-pointer"
                >
                  Cerrar
                </button>
              </div>
            </div>
          )}

          {/* Detailed Question Review */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h4 className="text-sm font-bold text-slate-900 font-display uppercase tracking-wider">
                Revisión Detallada y Fundamento Clínico-Normativo ({activeQuestions.length} Preguntas)
              </h4>
              <span className="text-xs font-mono text-slate-500">
                {correctCount} correctas · {activeQuestions.length - correctCount} incorrectas
              </span>
            </div>

            {activeQuestions.map((q, idx) => {
              const userAnswer = selectedAnswers[idx];
              const isCorrect = userAnswer === q.correctAnswerIndex;

              return (
                <div
                  key={q.id}
                  className={`p-4 rounded-xl border text-xs leading-relaxed transition-all ${
                    isCorrect ? 'bg-emerald-50/40 border-emerald-200' : 'bg-rose-50/40 border-rose-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <span className="font-bold text-slate-900 text-sm">
                      Pregunta {idx + 1}: {q.question}
                    </span>
                    {isCorrect ? (
                      <span className="flex items-center gap-1 font-semibold text-emerald-800 shrink-0 px-2 py-0.5 rounded-full bg-emerald-100 text-[11px] font-mono">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Correcto
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 font-semibold text-rose-800 shrink-0 px-2 py-0.5 rounded-full bg-rose-100 text-[11px] font-mono">
                        <XCircle className="w-3.5 h-3.5 text-rose-600" />
                        Incorrecto
                      </span>
                    )}
                  </div>

                  {q.vignette && (
                    <p className="text-slate-700 mb-2.5 italic bg-white/80 p-2.5 rounded-lg border border-slate-200/60">
                      <span className="font-semibold text-slate-900 not-italic block mb-0.5">Contexto:</span>
                      {q.vignette}
                    </p>
                  )}

                  <div className="space-y-1.5 mb-2.5 p-2.5 bg-white/60 rounded-lg border border-slate-200/40">
                    <div>
                      <span className="font-semibold text-slate-700">Tu respuesta: </span>
                      <span className={isCorrect ? 'text-emerald-900 font-medium' : 'text-rose-900 font-semibold'}>
                        {userAnswer !== undefined ? q.options[userAnswer] : 'No respondida'}
                      </span>
                    </div>
                    {!isCorrect && (
                      <div>
                        <span className="font-semibold text-emerald-800">Respuesta correcta: </span>
                        <span className="text-emerald-950 font-medium">{q.options[q.correctAnswerIndex]}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-2 border-t border-slate-200/60 text-slate-700">
                    <span className="font-bold text-slate-900 font-mono">Justificación técnica/farmacológica: </span>
                    {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
