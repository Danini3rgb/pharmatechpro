import React, { useState } from 'react';
import {
  STUDENT_LESSONS,
  STUDENT_EXAM_QUESTIONS,
  FLASHCARDS_DATA,
  StudentLesson,
  ExamQuestionStudent,
} from '../data/studentAcademyData';
import { TECHNICAL_GLOSSARY } from '../data/technicalGlossaryData';
import { StudentTechnicalGlossary } from './StudentTechnicalGlossary';
import { FlashcardsRepaso, DS466_FLASHCARDS_DATA } from './FlashcardsRepaso';
import badgeGraduationImage from '../assets/images/badge_estudiante_distincion_1791776821259.jpg';
import {
  GraduationCap,
  BookOpen,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Award,
  Layers,
  Sparkles,
  Printer,
  ShieldCheck,
  Stethoscope,
  Briefcase,
  AlertTriangle,
  FileCheck,
  BookMarked,
  QrCode,
  Loader2,
  Plus,
  X,
  FileText,
} from 'lucide-react';

import { useSubscription } from '../context/SubscriptionContext';
import { AcademicReinforcementPanel } from './trophies/AcademicReinforcementPanel';
import type { ReviewDestinationId } from '../services/trophyShowcaseClient';
import { saveStudyCheckpoint } from '../services/studyResumeHelper';
import { CurriculumStudy } from './CurriculumStudy';
import { STUDY_COURSES } from '../data/curriculum';

interface StudentAcademyProps {
  completedStudentLessons: string[];
  onCompleteStudentLesson: (lessonId: string) => void;
  onRecordStudentExamScore: (grade: number) => void;
  onOpenInstallModal?: () => void;
}

const FUTURE_ROADMAP_MODULES = [
  {
    code: 'ONC-402',
    title: 'Farmacoterapia Oncológica & Manejo de Residuos Citotóxicos',
    subject: 'Farmacología / Bioseguridad',
    status: 'Fase Futura de Desarrollo',
    semester: '4to Semestre',
    desc: 'Protocolos de bioseguridad en cabinas de flujo laminar vertical, equipos de infusión de citostáticos y manejo de derrames según D.S. 6.',
  },
  {
    code: 'FTE-301',
    title: 'Central de Mezclas Intravenosas & Nutrición Parenteral',
    subject: 'Farmacotecnia Asistencial',
    status: 'Fase Futura de Desarrollo',
    semester: '3er Semestre',
    desc: 'Cálculo de osmolaridad central vs periférica, compatibilidad de sales de calcio y fosfato, y técnicas asépticas hospitalarias.',
  },
  {
    code: 'HOS-403',
    title: 'Gases Medicinales, Oxigenoterapia & Seguridad en Pabellón',
    subject: 'Seguridad / Hospitalaria',
    status: 'Fase Futura de Desarrollo',
    semester: '4to Semestre',
    desc: 'Código de colores de cilindros (NCh 1025), almacenamiento seguro de oxígeno médico, óxido nitroso y central de vacío clínico.',
  },
];

export const StudentAcademy: React.FC<StudentAcademyProps> = ({
  completedStudentLessons,
  onCompleteStudentLesson,
  onRecordStudentExamScore,
  onOpenInstallModal,
}) => {
  const { isMasterAdmin } = useSubscription();
  const [activeSubTab, setActiveSubTab] = useState<'ruta' | 'lecciones' | 'examen' | 'flashcards' | 'glosario' | 'practica'>('ruta');

  // Lessons State (dynamic list supporting pre-seeded + AI generated slides)
  const [lessonsList, setLessonsList] = useState<StudentLesson[]>(STUDENT_LESSONS);
  const [selectedLessonId, setSelectedLessonId] = useState<string>(STUDENT_LESSONS[0].id);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [selectedQuickCheckAnswer, setSelectedQuickCheckAnswer] = useState<number | null>(null);

  // Curricular Subject Filter (4 core subjects)
  const [selectedSubjectTab, setSelectedSubjectTab] = useState<'all' | 'farmacologia' | 'seguridad' | 'calculo' | 'almacenamiento'>('all');

  // Exam State
  const [examCurrentIndex, setExamCurrentIndex] = useState<number>(0);
  const [examSelectedAnswers, setExamSelectedAnswers] = useState<{ [qIndex: number]: number }>({});
  const [isExamFinished, setIsExamFinished] = useState<boolean>(false);
  const [studentFullName, setStudentFullName] = useState<string>('Participante / Estudiante');
  const [studentInstitute, setStudentInstitute] = useState<string>('Estudio autónomo / Institución (Opcional)');

  // Flashcards State
  const [flashcardDeckType, setFlashcardDeckType] = useState<'ds466' | 'general'>('ds466');
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [isCardFlipped, setIsCardFlipped] = useState<boolean>(false);
  const [cardCategory, setCardCategory] = useState<string>('Todas');

  // AI Slide Generation State
  const [isGeneratingSlide, setIsGeneratingSlide] = useState<boolean>(false);
  const [showAiSlideModal, setShowAiSlideModal] = useState<boolean>(false);
  const [customSlideTopic, setCustomSlideTopic] = useState<string>('');
  const [aiSlideSuccessNotice, setAiSlideSuccessNotice] = useState<string | null>(null);

  const filteredLessons = lessonsList.filter((lesson) => {
    if (selectedSubjectTab === 'all') return true;
    if (selectedSubjectTab === 'farmacologia') return lesson.code.startsWith('FAR') || lesson.code.startsWith('TOX');
    if (selectedSubjectTab === 'seguridad') return lesson.code.startsWith('SEG') || lesson.code.startsWith('LEG');
    if (selectedSubjectTab === 'calculo') return lesson.code.startsWith('POS');
    if (selectedSubjectTab === 'almacenamiento') return lesson.code.startsWith('GES') || lesson.code.startsWith('FTE') || lesson.code.startsWith('APS');
    return true;
  });

  const selectedLesson = lessonsList.find((l) => l.id === selectedLessonId) || lessonsList[0];
  const currentSlide = selectedLesson.slides[currentSlideIndex] || selectedLesson.slides[0];
  const isLastSlide = currentSlideIndex === selectedLesson.slides.length - 1;

  const totalSlidesInCurriculum = lessonsList.reduce((acc, l) => acc + l.slides.length, 0);

  const handleGenerateAiSlide = async (suggestedTopic?: string) => {
    setIsGeneratingSlide(true);
    try {
      const topicToUse = (suggestedTopic || customSlideTopic).trim();
      const res = await fetch('/api/ai/generate-student-slide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonId: selectedLesson.id,
          lessonTitle: selectedLesson.title,
          topicQuery: topicToUse,
          currentSlideCount: selectedLesson.slides.length,
        }),
      });
      const data = await res.json();
      if (data.slide) {
        const newSlide = data.slide;
        const newSlideIdx = selectedLesson.slides.length;
        setLessonsList((prev) =>
          prev.map((l) => (l.id === selectedLesson.id ? { ...l, slides: [...l.slides, newSlide] } : l))
        );
        setCurrentSlideIndex(newSlideIdx);
        setSelectedQuickCheckAnswer(null);
        setShowAiSlideModal(false);
        setCustomSlideTopic('');
        setAiSlideSuccessNotice(`¡Nueva diapositiva añadida a ${selectedLesson.code}!`);
        setTimeout(() => setAiSlideSuccessNotice(null), 4500);
      }
    } catch (err) {
      console.error('Error generando diapositiva IA:', err);
    } finally {
      setIsGeneratingSlide(false);
    }
  };

  // Filtered flashcards
  const filteredFlashcards = FLASHCARDS_DATA.filter((fc) => {
    if (cardCategory === 'Todas') return true;
    return fc.category === cardCategory;
  });
  const currentCard = filteredFlashcards[currentCardIndex % filteredFlashcards.length];

  // Calculate Chilean grade (1.0 to 7.0, scale 60% approval)
  const calculateChileanGrade = (correctCount: number, totalQuestions: number): number => {
    const minPassCount = Math.round(totalQuestions * 0.6); // 6 for 10 questions
    if (correctCount < minPassCount) {
      // 1.0 + 3.0 * (puntaje / 6)
      const grade = 1.0 + 3.0 * (correctCount / Math.max(1, minPassCount));
      return Number(grade.toFixed(1));
    } else {
      // 4.0 + 3.0 * ((puntaje - 6) / 4)
      const grade = 4.0 + 3.0 * ((correctCount - minPassCount) / Math.max(1, totalQuestions - minPassCount));
      return Number(grade.toFixed(1));
    }
  };

  const examCorrectCount = Object.entries(examSelectedAnswers).filter(([idx, ansIdx]) => {
    const q = STUDENT_EXAM_QUESTIONS[parseInt(idx, 10)];
    return q && q.correctAnswerIndex === ansIdx;
  }).length;

  const finalGrade = calculateChileanGrade(examCorrectCount, STUDENT_EXAM_QUESTIONS.length);

  const handleFinishExam = () => {
    setIsExamFinished(true);
    onRecordStudentExamScore(finalGrade);
  };

  const handleRestartExam = () => {
    setExamCurrentIndex(0);
    setExamSelectedAnswers({});
    setIsExamFinished(false);
  };

  const handleSelectLesson = (lesson: StudentLesson) => {
    setSelectedLessonId(lesson.id);
    setCurrentSlideIndex(0);
    setSelectedQuickCheckAnswer(null);
    saveStudyCheckpoint({
      tab: 'estudiantes',
      sectionLabel: 'Academia · Asignaturas TENS',
      itemId: lesson.id,
      itemTitle: `${lesson.code}: ${lesson.title}`,
      slideIndex: 0,
      totalSlides: lesson.slides.length,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 space-y-4 sm:space-y-6">
      {/* Compact Scope Summary + Collapsible Full Academic Disclaimer */}
      <details className="group rounded-xl bg-amber-50/90 border border-amber-300 shadow-2xs overflow-hidden">
        <summary className="list-none px-3.5 py-2.5 sm:px-4 sm:py-3 flex items-start sm:items-center justify-between gap-3 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-xl">
          <div className="flex items-start sm:items-center gap-2.5 min-w-0">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-xs text-amber-950 leading-snug">
              <strong className="font-bold">Aviso académico formativo:</strong>{' '}
              Herramienta complementaria de estudio; no otorga títulos ni habilita para ejercer.
            </p>
          </div>
          <span className="text-[11px] font-bold text-amber-900 underline underline-offset-2 whitespace-nowrap shrink-0 group-open:hidden">
            Ver aviso completo
          </span>
          <span className="text-[11px] font-bold text-amber-900 underline underline-offset-2 whitespace-nowrap shrink-0 hidden group-open:inline">
            Ocultar aviso
          </span>
        </summary>
        <div className="px-3.5 pb-3.5 sm:px-4 sm:pb-4 pt-1 border-t border-amber-200/80 text-xs space-y-1.5 text-amber-900 leading-relaxed">
          <p className="font-bold text-amber-950">
            Aviso académico formativo y alcance pedagógico
          </p>
          <p>
            PharmaTech Pro es una plataforma educativa digital diseñada como herramienta complementaria de estudio, entrenamiento y actualización de conocimientos para estudiantes de Técnico de Nivel Superior (TENS) en Farmacia y profesionales del área farmacéutica.
          </p>
          <p>
            Sus contenidos, simuladores y microevaluaciones tienen fines educativos y de perfeccionamiento formativo. No sustituyen la docencia formal, las clases presenciales, los laboratorios prácticos ni las actividades en campos clínicos impartidos por instituciones de educación superior.
          </p>
          <p>
            PharmaTech Pro no otorga títulos técnicos, grados académicos ni habilitaciones profesionales. Sus contenidos no reemplazan la formación formal ni los requisitos legales aplicables al ejercicio profesional en Chile.
          </p>
        </div>
      </details>

      {/* Clean Light Academic Summary Header (computador-2.png & celular-2.png) */}
      <div className="rounded-2xl border border-[#cde6ea] bg-white p-3.5 sm:p-5 lg:p-6 shadow-2xs space-y-3 sm:space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0e9aa7]">
                <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0e9aa7]" />
                <span>Zona Estudiantes · Formación TENS en Farmacia</span>
              </span>
              {isMasterAdmin && onOpenInstallModal && (
                <button
                  onClick={onOpenInstallModal}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 text-[11px] font-bold cursor-pointer transition-colors"
                  title="Paquete instalador APK nativo Android (Exclusivo Fundador)"
                >
                  <QrCode className="w-3 h-3" />
                  <span>Paquete APK (Fundador)</span>
                </button>
              )}
            </div>
            <h2 className="text-lg sm:text-2xl font-bold font-display text-[#08203e] tracking-tight leading-snug">
              Ruta de estudio de Técnico en Farmacia
            </h2>
            <p className="hidden sm:block text-xs sm:text-sm text-[#355070] max-w-2xl leading-relaxed">
              Explora los capítulos de cada semestre y evalúa lo aprendido en cada asignatura. También puedes repasar el material anterior, practicar con tarjetas y hacer el simulacro de grado.
            </p>
            {/* Compact 1-line metrics on mobile so courses & Ver índice sit near the fold */}
            <p className="sm:hidden text-[11px] font-medium text-[#355070]">
              {STUDY_COURSES.length} asignaturas · {STUDY_COURSES.reduce((sum, course) => sum + course.chapters.length, 0)} capítulos · {STUDENT_EXAM_QUESTIONS.length} simulacro · {FLASHCARDS_DATA.length} flashcards
            </p>
          </div>

          <div className="hidden sm:grid grid-cols-4 gap-2.5 text-xs shrink-0">
            <div className="px-3 py-2 rounded-xl bg-[#f8fafc] border border-[#cde6ea]">
              <span className="block font-mono font-bold text-base text-[#08203e]">{STUDY_COURSES.length}</span>
              <span className="text-[#355070] text-[11px]">Asignaturas</span>
            </div>
            <div className="px-3 py-2 rounded-xl bg-[#f8fafc] border border-[#cde6ea]">
              <span className="block font-mono font-bold text-base text-[#08203e]">{STUDY_COURSES.reduce((sum, course) => sum + course.chapters.length, 0)}</span>
              <span className="text-[#355070] text-[11px]">Capítulos</span>
            </div>
            <div className="px-3 py-2 rounded-xl bg-[#f8fafc] border border-[#cde6ea]">
              <span className="block font-mono font-bold text-base text-[#0e9aa7]">{STUDENT_EXAM_QUESTIONS.length}</span>
              <span className="text-[#355070] text-[11px]">Simulacro (1-7)</span>
            </div>
            <div className="px-3 py-2 rounded-xl bg-[#f8fafc] border border-[#cde6ea]">
              <span className="block font-mono font-bold text-base text-[#0e9aa7]">{FLASHCARDS_DATA.length}</span>
              <span className="text-[#355070] text-[11px]">Flashcards</span>
            </div>
          </div>
        </div>

        {/* Sub-tab Navigation (compact wrap on mobile, full pills on desktop) */}
        <div className="border-t border-[#cde6ea]/80 pt-2.5 sm:pt-3 flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            aria-pressed={activeSubTab === 'ruta'}
            onClick={() => setActiveSubTab('ruta')}
            className={`px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold rounded-xl cursor-pointer border transition-colors whitespace-nowrap ${
              activeSubTab === 'ruta'
                ? 'bg-[#0e9aa7] border-[#0e9aa7] text-white font-bold shadow-2xs'
                : 'bg-white border-[#cde6ea] text-[#08203e] hover:bg-[#eef9fb]'
            }`}
          >
            Ruta de estudio
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('lecciones')}
            className={`px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold rounded-xl transition-colors cursor-pointer flex items-center gap-1 border whitespace-nowrap ${
              activeSubTab === 'lecciones'
                ? 'bg-[#0e9aa7] border-[#0e9aa7] text-white font-bold shadow-2xs'
                : 'bg-white border-[#cde6ea] text-[#08203e] hover:bg-[#eef9fb]'
            }`}
          >
            <span>Material anterior ({lessonsList.length})</span>
            <span className={`hidden sm:inline px-1.5 py-0.2 rounded-full text-[10px] ${activeSubTab === 'lecciones' ? 'bg-white/20 text-white' : 'bg-[#eef9fb] text-[#0e9aa7]'}`}>
              {totalSlidesInCurriculum} diapos
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('examen')}
            className={`px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold rounded-xl transition-colors cursor-pointer border whitespace-nowrap ${
              activeSubTab === 'examen'
                ? 'bg-[#0e9aa7] border-[#0e9aa7] text-white font-bold shadow-2xs'
                : 'bg-white border-[#cde6ea] text-[#08203e] hover:bg-[#eef9fb]'
            }`}
          >
            <span className="sm:hidden">Simulacro (1-7)</span>
            <span className="hidden sm:inline">Simulacro Grado (1.0 - 7.0)</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('flashcards')}
            className={`px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold rounded-xl transition-colors cursor-pointer border whitespace-nowrap ${
              activeSubTab === 'flashcards'
                ? 'bg-[#0e9aa7] border-[#0e9aa7] text-white font-bold shadow-2xs'
                : 'bg-white border-[#cde6ea] text-[#08203e] hover:bg-[#eef9fb]'
            }`}
          >
            <span className="sm:hidden">Flashcards</span>
            <span className="hidden sm:inline">Flashcards de Repaso</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('glosario')}
            className={`px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold rounded-xl transition-colors cursor-pointer flex items-center gap-1 border whitespace-nowrap ${
              activeSubTab === 'glosario'
                ? 'bg-[#0e9aa7] border-[#0e9aa7] text-white font-bold shadow-2xs'
                : 'bg-white border-[#cde6ea] text-[#08203e] hover:bg-[#eef9fb]'
            }`}
          >
            <BookMarked className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span>Glosario ({TECHNICAL_GLOSSARY.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('practica')}
            className={`px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold rounded-xl transition-colors cursor-pointer border whitespace-nowrap ${
              activeSubTab === 'practica'
                ? 'bg-[#0e9aa7] border-[#0e9aa7] text-white font-bold shadow-2xs'
                : 'bg-white border-[#cde6ea] text-[#08203e] hover:bg-[#eef9fb]'
            }`}
          >
            Guía de Práctica
          </button>
        </div>
      </div>

      <div hidden={activeSubTab !== 'ruta'}>
        <CurriculumStudy />
      </div>

      {/* SUB-TAB 1: LECCIONES CRUCIALES */}
      {activeSubTab === 'lecciones' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Lesson Selector (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between pb-1 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 font-display uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-teal-600" />
                Material anterior de repaso
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 font-bold">
                {filteredLessons.length} Activas
              </span>
            </div>

            {/* Filter by 4 Core Subjects */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                Filtrar por Asignatura:
              </span>
              <div className="flex flex-wrap gap-1">
                {[
                  { id: 'all' as const, label: 'Todas (8)' },
                  { id: 'farmacologia' as const, label: '1. Farmacología' },
                  { id: 'seguridad' as const, label: '2. Seguridad' },
                  { id: 'calculo' as const, label: '3. Cálculo' },
                  { id: 'almacenamiento' as const, label: '4. Almacenamiento' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedSubjectTab(tab.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                      selectedSubjectTab === tab.id
                        ? 'bg-[#0b1b32] text-teal-300 shadow-2xs font-bold'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              {filteredLessons.map((lesson) => {
                const isSelected = selectedLesson.id === lesson.id;
                const isDone = completedStudentLessons.includes(lesson.id);

                return (
                  <button
                    key={lesson.id}
                    onClick={() => handleSelectLesson(lesson)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-teal-600 bg-teal-50/70 shadow-xs ring-1 ring-teal-500/30'
                        : 'border-slate-200 bg-white hover:border-teal-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#0b1b32] text-teal-300">
                          {lesson.code}
                        </span>
                        <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                          ✓ Contenido Completo
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-500">{lesson.duration}</span>
                    </div>

                    <h4 className="text-xs font-bold text-slate-900 line-clamp-2 mb-1">
                      {lesson.title}
                    </h4>

                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>{lesson.semester}</span>
                      {isDone ? (
                        <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Aprobada
                        </span>
                      ) : (
                        <span className="text-slate-400">Por estudiar</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Módulos en Desarrollo / Fases Futuras */}
            <div className="pt-3 border-t border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono">
                  Módulos en Desarrollo (Fases Futuras)
                </span>
                <span className="text-[9px] font-mono font-bold text-amber-800 bg-amber-100 border border-amber-300 px-1.5 py-0.2 rounded">
                  Próximamente
                </span>
              </div>
              <div className="space-y-2">
                {FUTURE_ROADMAP_MODULES.map((fMod) => (
                  <div
                    key={fMod.code}
                    className="p-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 text-slate-600 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-slate-200 text-slate-700">
                        {fMod.code}
                      </span>
                      <span className="text-[9px] font-mono text-amber-700 font-semibold">
                        {fMod.status}
                      </span>
                    </div>
                    <h5 className="text-[11px] font-bold text-slate-800">{fMod.title}</h5>
                    <p className="text-[10px] text-slate-500 leading-snug">{fMod.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievement encouragement */}
            <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-slate-800 text-[11px]">
                <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Reconocimiento Formativo de Excelencia</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Completa los módulos y obtén nota referencial ≥ 5.5 en el simulacro para desbloquear el logro interno correspondiente.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Slide Reader (8 cols) */}
          <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-blue-600">{selectedLesson.code}</span>
                  <span className="text-slate-300">·</span>
                  <span className="text-xs text-slate-500">{selectedLesson.semester}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold font-display text-slate-900">
                  {selectedLesson.title}
                </h3>
              </div>

              {/* Progress counter */}
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-500">
                <span>Diapositiva {currentSlideIndex + 1} de {selectedLesson.slides.length}</span>
              </div>
            </div>

            {/* Slide Content */}
            <div className="space-y-5">
              <div>
                <h4 className="text-base font-bold text-slate-900 font-display">
                  {currentSlide.title}
                </h4>
                <p className="text-xs font-medium text-blue-700 mt-0.5">
                  {currentSlide.subtitle}
                </p>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {currentSlide.content.map((p, idx) => (
                  <p key={idx} className="p-2.5 rounded-lg bg-slate-50/70 border border-slate-100">
                    {p}
                  </p>
                ))}
              </div>

              {/* Exam Pearl */}
              <div className="p-4 rounded-xl bg-blue-50/80 border border-blue-200 text-xs space-y-1">
                <div className="flex items-center gap-2 font-bold text-blue-900">
                  <Award className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Punto Clave para Simulacro de Examen de Grado</span>
                </div>
                <p className="text-blue-950 leading-relaxed">
                  {currentSlide.examPearl}
                </p>
              </div>

              {/* Pitfall Alert */}
              <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-xs space-y-1">
                <div className="flex items-center gap-2 font-bold text-amber-900">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Error Frecuente de Estudiante en Práctica</span>
                </div>
                <p className="text-amber-950 leading-relaxed">
                  {currentSlide.pitfallAlert}
                </p>
              </div>

              {/* Formative Quick Check */}
              <div className="p-4 rounded-xl bg-slate-900 text-white space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-300 font-display">
                  <HelpCircle className="w-4 h-4" />
                  <span>Micro-Comprobación Formativa de Aprendizaje</span>
                </div>

                <p className="text-xs text-slate-200">
                  {currentSlide.quickCheck.question}
                </p>

                <div className="space-y-2">
                  {currentSlide.quickCheck.options.map((opt, optIdx) => {
                    const isSelected = selectedQuickCheckAnswer === optIdx;
                    return (
                      <button
                        key={optIdx}
                        onClick={() => setSelectedQuickCheckAnswer(optIdx)}
                        className={`w-full text-left p-2.5 rounded-lg text-xs transition-all cursor-pointer ${
                          isSelected
                            ? opt.correct
                              ? 'bg-emerald-600/30 border border-emerald-400 text-emerald-200'
                              : 'bg-rose-600/30 border border-rose-400 text-rose-200'
                            : 'bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-300'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <span className="font-mono font-bold text-slate-400">{String.fromCharCode(65 + optIdx)}.</span>
                          <span className="flex-1">{opt.text}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {selectedQuickCheckAnswer !== null && (
                  <div className="text-xs pt-2 border-t border-slate-800 text-slate-300 leading-relaxed">
                    <span className="font-bold text-white">Fundamentación: </span>
                    {currentSlide.quickCheck.options[selectedQuickCheckAnswer].explanation}
                  </div>
                )}
              </div>
            </div>

            {/* Slide Navigation and Completion Trigger */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => {
                  if (currentSlideIndex > 0) {
                    const nextIdx = currentSlideIndex - 1;
                    setCurrentSlideIndex(nextIdx);
                    setSelectedQuickCheckAnswer(null);
                    saveStudyCheckpoint({
                      tab: 'estudiantes',
                      sectionLabel: 'Academia · Asignaturas TENS',
                      itemId: selectedLesson.id,
                      itemTitle: `${selectedLesson.code}: ${selectedLesson.title}`,
                      slideIndex: nextIdx,
                      totalSlides: selectedLesson.slides.length,
                    });
                  }
                }}
                disabled={currentSlideIndex === 0}
                className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Anterior
              </button>

              {isLastSlide ? (
                <button
                  onClick={() => onCompleteStudentLesson(selectedLesson.id)}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer transition-colors ${
                    completedStudentLessons.includes(selectedLesson.id)
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'bg-teal-600 hover:bg-teal-700 text-white shadow-xs'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {completedStudentLessons.includes(selectedLesson.id)
                    ? 'Lección Completada (Guardada)'
                    : 'Finalizar y Marcar Estudiada'}
                </button>
              ) : (
                <button
                  onClick={() => {
                    const nextIdx = currentSlideIndex + 1;
                    setCurrentSlideIndex(nextIdx);
                    setSelectedQuickCheckAnswer(null);
                    saveStudyCheckpoint({
                      tab: 'estudiantes',
                      sectionLabel: 'Academia · Asignaturas TENS',
                      itemId: selectedLesson.id,
                      itemTitle: `${selectedLesson.code}: ${selectedLesson.title}`,
                      slideIndex: nextIdx,
                      totalSlides: selectedLesson.slides.length,
                    });
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold px-4 py-1.5 rounded-lg bg-[#0b1b32] text-white hover:bg-[#132847] cursor-pointer shadow-xs"
                >
                  Siguiente <ChevronRight className="w-4 h-4 text-teal-300" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: SIMULADOR DE EXAMEN DE GRADO */}
      {activeSubTab === 'examen' && (
        <div className="space-y-6">
          {!isExamFinished ? (
            <div className="max-w-3xl mx-auto bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
              {/* Exam Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-100 text-blue-800 uppercase">
                      Escala Referencial 1.0 a 7.0 (Simulacro)
                    </span>
                    <span className="text-xs text-slate-500">Referencia 60% (Nota 4.0)</span>
                  </div>
                  <h3 className="text-lg font-bold font-display text-slate-900 mt-1">
                    Simulacro de Examen de Grado (Práctica Formativa)
                  </h3>
                </div>

                <div className="text-right">
                  <span className="text-xs font-mono font-semibold text-slate-500">
                    Pregunta {examCurrentIndex + 1} de {STUDENT_EXAM_QUESTIONS.length}
                  </span>
                  <div className="w-32 bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                    <div
                      className="bg-blue-600 h-full transition-all"
                      style={{
                        width: `${((examCurrentIndex + 1) / STUDENT_EXAM_QUESTIONS.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Current Question */}
              {(() => {
                const q = STUDENT_EXAM_QUESTIONS[examCurrentIndex];
                const currentAnswer = examSelectedAnswers[examCurrentIndex];

                return (
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="px-2 py-0.5 rounded bg-slate-100 font-semibold text-slate-700">
                        {q.area}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-500">Dificultad: {q.difficulty}</span>
                    </div>

                    <p className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                      {q.question}
                    </p>

                    {/* Options */}
                    <div className="space-y-2.5">
                      {q.options.map((optionText, optIdx) => {
                        const isChosen = currentAnswer === optIdx;
                        return (
                          <button
                            key={optIdx}
                            onClick={() => {
                              setExamSelectedAnswers((prev) => ({
                                ...prev,
                                [examCurrentIndex]: optIdx,
                              }));
                            }}
                            className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer text-xs sm:text-sm ${
                              isChosen
                                ? 'border-blue-600 bg-blue-50/80 font-semibold text-blue-950 shadow-xs'
                                : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <span className="w-5 h-5 rounded-full border flex items-center justify-center shrink-0 text-xs font-mono mt-0.5 font-bold">
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span className="leading-relaxed">{optionText}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Question navigation */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <button
                        onClick={() => {
                          if (examCurrentIndex > 0) setExamCurrentIndex(examCurrentIndex - 1);
                        }}
                        disabled={examCurrentIndex === 0}
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 disabled:opacity-40 cursor-pointer"
                      >
                        Anterior
                      </button>

                      {examCurrentIndex < STUDENT_EXAM_QUESTIONS.length - 1 ? (
                        <button
                          onClick={() => setExamCurrentIndex(examCurrentIndex + 1)}
                          className="text-xs font-semibold px-4 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 cursor-pointer shadow-xs"
                        >
                          Siguiente Pregunta
                        </button>
                      ) : (
                        <button
                          onClick={handleFinishExam}
                          disabled={Object.keys(examSelectedAnswers).length === 0}
                          className="text-xs font-semibold px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white cursor-pointer shadow-xs"
                        >
                          Entregar y Calificar Examen
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>
          ) : (
            /* Exam Results & Chilean Diploma Certificate */
            <div className="max-w-3xl mx-auto space-y-6">
              {/* Score Summary Box */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-xs text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
                  <GraduationCap className="w-9 h-9" />
                </div>

                <div>
                  <span className="text-xs font-mono font-bold text-slate-500 uppercase">
                    Resultado del Simulacro de Examen de Grado (Uso Interno)
                  </span>
                  <h3 className="text-2xl font-bold font-display text-slate-900 mt-1">
                    {finalGrade >= 4.0
                      ? 'Simulacro de Examen de Grado: SUPERADO'
                      : 'Simulacro de Examen de Grado: POR REFORZAR'}
                  </h3>
                </div>

                {/* Big Chilean Grade Badge */}
                <div className="inline-block p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500 font-semibold mb-1">Nota Referencial de Simulacro (1.0 - 7.0)</div>
                  <div className={`text-4xl sm:text-5xl font-mono font-bold ${
                    finalGrade >= 5.5 ? 'text-blue-700' : finalGrade >= 4.0 ? 'text-emerald-700' : 'text-rose-600'
                  }`}>
                    {finalGrade.toFixed(1)}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    {examCorrectCount} de {STUDENT_EXAM_QUESTIONS.length} respuestas correctas ({Math.round((examCorrectCount / STUDENT_EXAM_QUESTIONS.length) * 100)}%)
                  </div>
                </div>

                <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                  {finalGrade >= 6.0
                    ? 'Excelente desempeño en este simulacro de estudio. Recuerda validar siempre tus conocimientos con tus docentes y bibliografía oficial.'
                    : finalGrade >= 4.0
                    ? 'Superaste el umbral referencial (4.0) en este simulacro de práctica. Puedes repasar los módulos clave para seguir consolidando contenidos.'
                    : 'No alcanzaste la nota referencial mínima de 4.0 (60%) en este simulacro. Repasa las lecciones clave e inténtalo nuevamente.'}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={handleRestartExam}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reintentar Simulacro
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 cursor-pointer shadow-xs"
                  >
                    <Printer className="w-3.5 h-3.5" /> Imprimir Registro del Simulacro
                  </button>
                </div>

                {finalGrade < 4.0 && (
                  <AcademicReinforcementPanel
                    sourceModule="StudentAcademy"
                    assessmentTitle="Simulacro de Examen de Grado (Práctica)"
                    isFinished={isExamFinished}
                    score={finalGrade}
                    onRetry={handleRestartExam}
                    retryLabel="Reintentar Simulacro"
                    onSelectReviewDestination={(destinationId: ReviewDestinationId) => {
                      if (destinationId === 'student_lessons') {
                        setActiveSubTab('lecciones');
                      } else if (destinationId === 'student_flashcards') {
                        setActiveSubTab('flashcards');
                      } else if (destinationId === 'student_glossary') {
                        setActiveSubTab('glosario');
                      }
                    }}
                  />
                )}
              </div>

              {/* Printable Digital Certificate / Constancia de Rendimiento Formativo */}
              {finalGrade >= 4.0 && (
                <div className="bg-gradient-to-b from-blue-50/40 via-white to-slate-50/40 rounded-2xl border-2 border-blue-300 p-6 sm:p-10 text-center shadow-xs space-y-5 relative">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-slate-500">
                      PharmaTech Pro · Registro Educativo Interno de Simulacro
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">Registro interno · {new Date().getFullYear()}</span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-[10px] font-bold uppercase tracking-wider text-amber-950">
                    Registro educativo interno · No habilita para ejercer
                  </div>

                  <div className="w-20 h-20 mx-auto rounded-full overflow-hidden border-2 border-blue-400 shadow-sm">
                    <img
                      src={badgeGraduationImage}
                      alt="Insignia interna de práctica PharmaTech Pro"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs uppercase tracking-widest text-blue-700 font-bold block">
                      Constancia Interna de Simulacro de Examen de Grado
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900">
                      Registro de Práctica Formativa (Sin Validez de Título)
                    </h3>
                  </div>

                  <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed">
                    Registro interno de que el participante completó un simulacro formativo de preguntas sobre farmacología, cálculos dosimétricos, farmacotecnia y normativa sanitaria en PharmaTech Pro.
                  </p>

                  <div className="max-w-xs mx-auto space-y-2">
                    <input
                      type="text"
                      value={studentFullName}
                      onChange={(e) => setStudentFullName(e.target.value)}
                      placeholder="Nombre del Participante"
                      className="text-center font-bold text-sm text-slate-900 border-b border-slate-300 py-1 w-full bg-transparent focus:border-blue-600 focus:outline-hidden"
                    />
                    <input
                      type="text"
                      value={studentInstitute}
                      onChange={(e) => setStudentInstitute(e.target.value)}
                      placeholder="Institución / Estudio autónomo (Opcional)"
                      className="text-center text-xs text-slate-500 border-b border-slate-200 py-0.5 w-full bg-transparent focus:border-blue-600 focus:outline-hidden"
                    />
                  </div>

                  {/* Prominent Mandatory Academic Disclaimer */}
                  <div className="p-3.5 rounded-xl bg-amber-50 border-2 border-amber-300 text-[10px] text-amber-950 text-left leading-relaxed max-w-lg mx-auto">
                    <strong>REGISTRO EDUCATIVO INTERNO · NO HABILITA PARA EJERCER:</strong> Esta constancia corresponde exclusivamente a un registro de simulacro interno en PharmaTech Pro. No acredita haber aprobado un examen de título oficial, no otorga título técnico ni grado académico, y no habilita ni certifica legalmente para ejercer ante MINSAL, ISP, SEREMI ni la Superintendencia de Salud.
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex items-center justify-around text-[11px] text-slate-500 font-mono">
                    <div>
                      <span className="block font-bold text-slate-800">Nota Referencial: {finalGrade.toFixed(1)}</span>
                      <span>{finalGrade >= 6.0 ? 'Simulacro Sobresaliente' : finalGrade >= 5.0 ? 'Simulacro Destacado' : 'Simulacro Superado'}</span>
                    </div>
                    <div>
                      <span className="block font-bold text-slate-800">PharmaTech Pro</span>
                      <span>Registro Educativo Interno</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 3: FLASHCARDS DE REPASO */}
      {activeSubTab === 'flashcards' && (
        <div className="space-y-6">
          {/* Deck selector bar */}
          <div className="flex items-center justify-center">
            <div className="p-1 bg-slate-800 rounded-xl border border-slate-700 flex flex-wrap items-center justify-center gap-1.5 shadow-sm">
              <button
                type="button"
                onClick={() => setFlashcardDeckType('ds466')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  flashcardDeckType === 'ds466'
                    ? 'bg-teal-500 text-slate-950 shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>D.S. 466 & Ley de Fármacos (3D + Progreso)</span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-teal-950 text-teal-200 border border-teal-800">
                  {DS466_FLASHCARDS_DATA.length} Fichas
                </span>
              </button>

              <button
                type="button"
                onClick={() => setFlashcardDeckType('general')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  flashcardDeckType === 'general'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>Farmacología & Cálculos Generales</span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-slate-700 text-slate-300">
                  {FLASHCARDS_DATA.length}
                </span>
              </button>
            </div>
          </div>

          {flashcardDeckType === 'ds466' ? (
            <FlashcardsRepaso />
          ) : (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-display flex items-center gap-2">
                    <Layers className="w-5 h-5 text-blue-600" />
                    Flashcards de Memorización Activa
                  </h3>
              <p className="text-xs text-slate-500">
                Fichas clínicas de repaso rápido para afianzar conceptos antes de evaluaciones y turnos.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap items-center gap-1">
              {['Todas', 'Farmacología', 'Cálculos', 'Legislación', 'Farmacotecnia', 'Abreviaturas'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setCardCategory(cat);
                    setCurrentCardIndex(0);
                    setIsCardFlipped(false);
                  }}
                  className={`px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer ${
                    cardCategory === cat
                      ? 'bg-blue-600 text-white font-semibold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Flashcard container */}
          {currentCard && (
            <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-10 shadow-sm text-center min-h-[300px] flex flex-col justify-between transition-all">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold font-sans">
                  {currentCard.category}
                </span>
                <span>Tarjeta {currentCardIndex + 1} de {filteredFlashcards.length}</span>
              </div>

              <div className="py-6">
                {!isCardFlipped ? (
                  <div className="space-y-3">
                    <span className="text-xs font-mono font-bold text-blue-600 uppercase">Pregunta / Desafío Clínico</span>
                    <p className="text-base sm:text-lg font-semibold text-slate-900 leading-snug">
                      {currentCard.front}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <span className="text-xs font-mono font-bold text-emerald-600 uppercase">Respuesta Correcta</span>
                    <p className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      {currentCard.back}
                    </p>
                    <p className="text-xs text-slate-500 pt-2 border-t border-slate-100 max-w-md mx-auto">
                      <strong>Perla técnica:</strong> {currentCard.clinicalNote}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <button
                  onClick={() => {
                    if (currentCardIndex > 0) {
                      setCurrentCardIndex(currentCardIndex - 1);
                      setIsCardFlipped(false);
                    }
                  }}
                  disabled={currentCardIndex === 0}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 disabled:opacity-40 cursor-pointer"
                >
                  Anterior
                </button>

                <button
                  onClick={() => setIsCardFlipped(!isCardFlipped)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white cursor-pointer shadow-xs"
                >
                  {isCardFlipped ? 'Ver Pregunta' : 'Girar y Revelar Respuesta'}
                </button>

                <button
                  onClick={() => {
                    if (currentCardIndex < filteredFlashcards.length - 1) {
                      setCurrentCardIndex(currentCardIndex + 1);
                      setIsCardFlipped(false);
                    }
                  }}
                  disabled={currentCardIndex >= filteredFlashcards.length - 1}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 disabled:opacity-40 cursor-pointer"
                >
                  Siguiente
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )}

      {/* SUB-TAB 4: GLOSARIO TÉCNICO FARMACÉUTICO */}
      {activeSubTab === 'glosario' && (
        <StudentTechnicalGlossary />
      )}

      {/* SUB-TAB 5: GUÍA DE PRÁCTICA PROFESIONAL */}
      {activeSubTab === 'practica' && (
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
              <Briefcase className="w-5 h-5 text-blue-600" />
              <div>
                <h3 className="text-base font-bold text-slate-900 font-display">
                  Decálogo y Protocolo de Internado Clínico para el TENS
                </h3>
                <span className="text-xs text-slate-500">
                  Estándares de desempeño en Farmacia Hospitalaria, CESFAM y Farmacia Comunitaria
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <ShieldCheck className="w-4 h-4 text-teal-600" />
                  <span>1. Regla de los 5 Correctos Estudiantil</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Nunca entregues ni prepares un fármaco sin cotejar paciente, medicamento, dosis, vía de administración y frecuencia horaria. Ante la menor discrepancia, detén el proceso y consulta a tu Químico Farmacéutico tutor.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <FileCheck className="w-4 h-4 text-blue-600" />
                  <span>2. Prescripciones Ilegibles o Dudosas</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Jamás asumas o adivines una letra médica ambigua en la receta o carnet de crónico. Es un deber legal y ético solicitar la aclaración formal antes de dispensar.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <Stethoscope className="w-4 h-4 text-indigo-600" />
                  <span>3. Manejo de Cadena de Frío (2°C a 8°C)</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Al recibir pedidos de insulinas o vacunas, la apertura de cajas térmicas es prioritaria. Registra inmediatamente la temperatura en la planilla oficial del MINSAL antes de almacenar en el refrigerador.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>4. Manejo de Psicotrópicos y Estupefacientes</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Todo movimiento de Clonazepam, Diazepam o Morfina debe ser autorizado y supervisado por el Químico Farmacéutico, reteniendo la receta médica (vigencia de 30 días conforme a D.S. 404 / D.S. 405) y descargando en el libro oficial foliado.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/80 border border-blue-200 text-xs text-blue-950 space-y-2">
              <span className="font-bold block">Bioseguridad y Presentación Institucional:</span>
              <p className="leading-relaxed">
                Uso riguroso de uniforme clínico institucional limpio (scrubs azul marino / delantal blanco), credencial visible con nombre y carrera &quot;Estudiante TENS en Farmacia&quot;, cabello tomado, uñas cortas y limpias sin esmalte para recetario, y lavado clínico de manos antes y después de cada atención.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
