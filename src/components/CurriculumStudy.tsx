import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  BookOpen,
  Award,
  ExternalLink,
  ArrowLeft,
  RotateCcw,
} from 'lucide-react';
import { STUDY_COURSES, getChapterOptions } from '../data/curriculum';
import { getCourseAssessment } from '../data/curriculum/assessment';
import {
  SEMESTER_EXAMS,
  getUnitAssessment,
  calculateChileanReferenceGrade,
  type EvalQuestion,
} from '../data/curriculum/unitSemesterAssessments';
import { COURSE_NOTES } from '../data/curriculum/courseNotes';
import { PHARMACOLOGY_NOTES } from '../data/curriculum/pharmacologyNotes';
import { PHARMACOLOGY_APPLICATIONS } from '../data/curriculum/pharmacologyApplications';
import { LESSONS } from '../data/curriculum/lessons';
import { STUDY_SUPPLEMENTS } from '../data/curriculum/studySupplements';
import { StudyLesson, StudyExtras } from './StudyLesson';
import { CourseStudyResources } from './CourseStudyResources';

type MobileStep = 'courses' | 'index' | 'reading' | 'exam' | 'unit-exam' | 'semester-exam';

interface ChapterUnit {
  unitNumber: number;
  label: string;
  indices: number[];
}

function buildUnitsForCourse(chapterCount: number): ChapterUnit[] {
  if (chapterCount <= 4) {
    return [
      {
        unitNumber: 1,
        label: 'Fundamentos y aplicación',
        indices: Array.from({ length: chapterCount }, (_, i) => i),
      },
    ];
  }
  const chunkSize = chapterCount <= 6 ? 3 : 4;
  const units: ChapterUnit[] = [];
  let start = 0;
  let u = 1;
  while (start < chapterCount) {
    const end = Math.min(start + chunkSize, chapterCount);
    units.push({
      unitNumber: u,
      label:
        u === 1
          ? 'Bases conceptuales'
          : u === 2
          ? 'Profundización y práctica'
          : u === 3
          ? 'Aplicación sanitaria'
          : 'Integración final',
      indices: Array.from({ length: end - start }, (_, i) => start + i),
    });
    start = end;
    u += 1;
  }
  return units;
}

const SEMESTER_META = [
  { num: 1, code: '01', title: 'Semestre 1 · Bases formativas' },
  { num: 2, code: '02', title: 'Semestre 2 · Fundamentos aplicados' },
  { num: 3, code: '03', title: 'Semestre 3 · Gestión y clínica' },
  { num: 4, code: '04', title: 'Semestre 4 · Integración y práctica' },
];

export function CurriculumStudy() {
  const [semester, setSemester] = useState(1);
  const [courseId, setCourseId] = useState(STUDY_COURSES[0].id);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [activeUnit, setActiveUnit] = useState(1);
  const [desktopReadingOpen, setDesktopReadingOpen] = useState(false);
  const [mobileStep, setMobileStep] = useState<MobileStep>('courses');
  const [answer, setAnswer] = useState<number | null>(null);
  const [examMode, setExamMode] = useState(false);
  const [unitExamMode, setUnitExamMode] = useState(false);
  const [semesterExamMode, setSemesterExamMode] = useState(false);
  const [examAnswers, setExamAnswers] = useState<Record<number, number>>({});
  const [examFinished, setExamFinished] = useState(false);
  const [completed, setCompleted] = useState<string[]>(() => {
    try {
      const value: unknown = JSON.parse(localStorage.getItem('pharmatech_curriculum_study_v1') || '[]');
      return Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : [];
    } catch {
      return [];
    }
  });

  const courses = STUDY_COURSES.filter(item => item.semester === semester);
  const course = STUDY_COURSES.find(item => item.id === courseId) || courses[0];
  const chapter = course.chapters[chapterIndex];
  const choices = getChapterOptions(course.id, chapterIndex);
  const chapterKey = `${course.id}:${chapterIndex}`;
  const exam = getCourseAssessment(course.id);

  const units = useMemo(() => buildUnitsForCourse(course.chapters.length), [course.chapters.length]);
  const selectedUnit = units.find(u => u.unitNumber === activeUnit) || units[0];
  const currentUnitForChapter =
    units.find(u => u.indices.includes(chapterIndex)) || units[0];
  const unitExam = useMemo(
    () => getUnitAssessment(course.id, selectedUnit.indices),
    [course.id, selectedUnit.indices],
  );
  const semesterExam = SEMESTER_EXAMS[semester];

  const completedInCourse = course.chapters.filter((_, idx) =>
    completed.includes(`${course.id}:${idx}`)
  ).length;

  function selectCourse(id: string) {
    setCourseId(id);
    setChapterIndex(0);
    setActiveUnit(1);
    setAnswer(null);
    setExamMode(false);
    setUnitExamMode(false);
    setSemesterExamMode(false);
    setExamAnswers({});
    setExamFinished(false);
    setDesktopReadingOpen(false);
  }

  function selectSemester(value: number) {
    setSemester(value);
    const first = STUDY_COURSES.find(item => item.semester === value);
    if (first) selectCourse(first.id);
    setMobileStep('courses');
  }

  function openChapter(index: number) {
    setChapterIndex(index);
    const unit = units.find(u => u.indices.includes(index));
    if (unit) setActiveUnit(unit.unitNumber);
    setAnswer(null);
    setExamMode(false);
    setUnitExamMode(false);
    setSemesterExamMode(false);
    setDesktopReadingOpen(true);
    setMobileStep('reading');
  }

  function markStudied() {
    const next = Array.from(new Set([...completed, chapterKey]));
    setCompleted(next);
    try {
      localStorage.setItem('pharmatech_curriculum_study_v1', JSON.stringify(next));
    } catch {
      /* local storage may be unavailable */
    }
  }

  function handleOpenExam() {
    setExamMode(true);
    setUnitExamMode(false);
    setSemesterExamMode(false);
    setExamAnswers({});
    setExamFinished(false);
    setDesktopReadingOpen(false);
    setMobileStep('exam');
  }

  function handleOpenUnitExam() {
    setExamMode(false);
    setUnitExamMode(true);
    setSemesterExamMode(false);
    setExamAnswers({});
    setExamFinished(false);
    setDesktopReadingOpen(false);
    setMobileStep('unit-exam');
  }

  function handleOpenSemesterExam() {
    setExamMode(false);
    setUnitExamMode(false);
    setSemesterExamMode(true);
    setExamAnswers({});
    setExamFinished(false);
    setDesktopReadingOpen(false);
    setMobileStep('semester-exam');
  }

  function handleBackToIndex() {
    setExamMode(false);
    setUnitExamMode(false);
    setSemesterExamMode(false);
    setDesktopReadingOpen(false);
    setMobileStep('index');
  }

  if (!chapter || !choices) return null;

  const examCorrectCount = exam.filter((item, index) => examAnswers[index] === item.correct).length;

  return (
    <section
      id="ruta-estudio"
      className="scroll-mt-24 space-y-5 text-[#08203e]"
    >
      {/* Clean Desktop Section Subtitle */}
      <div className="hidden lg:flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
            Itinerarios y semestres
          </p>
          <p className="text-sm text-[#355070] mt-0.5 max-w-2xl">
            Cuatro semestres de estudio complementario. Selecciona un semestre, abre un ramo y explora su índice por unidades y capítulos.
          </p>
        </div>
        <div className="text-xs text-[#355070] font-medium shrink-0">
          {completedInCourse} / {course.chapters.length} capítulos estudiados en este ramo
        </div>
      </div>

      <CourseStudyResources courseId={course.id} title={course.title}/>

      {/* MOBILE FLOW (celular-2.png): Academia → Ramo → Ver índice → Unidad → Capítulo → Lectura */}
      <div className="lg:hidden space-y-4">
        {mobileStep === 'courses' && (
          <div className="bg-white rounded-2xl border border-[#cde6ea] p-3.5 space-y-3 shadow-2xs">
            <div className="grid grid-cols-4 gap-1.5">
              {SEMESTER_META.map(s => (
                <button
                  key={s.num}
                  type="button"
                  aria-pressed={semester === s.num}
                  onClick={() => selectSemester(s.num)}
                  className={`py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    semester === s.num
                      ? 'bg-[#081b33] text-white'
                      : 'bg-[#f1f6f8] text-[#08203e] border border-[#cde6ea]'
                  }`}
                >
                  Sem {s.num}
                </button>
              ))}
            </div>

            <div className="rounded-xl bg-[#eef9fb] border border-[#7cd0db] p-3 flex flex-col gap-2">
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#0e9aa7]">
                  Ramo seleccionado · Semestre {semester}
                </span>
                <span className="block text-sm font-bold text-[#08203e] leading-snug mt-0.5">
                  {course.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileStep('index')}
                className="w-full py-2.5 rounded-xl bg-[#0e9aa7] hover:bg-[#0b8591] text-white text-sm font-bold transition-colors cursor-pointer shadow-2xs"
              >
                Ver índice
              </button>
            </div>

            <div className="divide-y divide-[#cde6ea]/80">
              <div className="py-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#355070]">
                  Otros ramos · Semestre {semester}
                </p>
              </div>
              {courses.map(item => {
                const isSelected = course.id === item.id;
                const itemUnits = buildUnitsForCourse(item.chapters.length).length;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectCourse(item.id)}
                    className={`w-full text-left py-2.5 px-2.5 transition-colors cursor-pointer rounded-xl ${
                      isSelected ? 'bg-[#eef9fb]' : 'hover:bg-[#f8fafc]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="block text-sm font-bold text-[#08203e]">
                          {item.title}
                        </span>
                        <span className="block text-xs text-[#355070] mt-0.5">
                          {itemUnits} {itemUnits === 1 ? 'unidad' : 'unidades'} · {item.chapters.length} capítulos
                        </span>
                      </div>
                      {isSelected && (
                        <span className="text-[10px] font-bold uppercase text-[#0e9aa7] shrink-0 pt-0.5">
                          Activo
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {semesterExam && (
              <button
                type="button"
                onClick={handleOpenSemesterExam}
                className="w-full py-2.5 rounded-xl bg-[#071e46] hover:bg-[#122e52] text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Award className="w-4 h-4 text-[#22b8cf]" />
                <span>Evaluación integradora Semestre {semester} ({semesterExam.questions.length})</span>
              </button>
            )}
          </div>
        )}

        {mobileStep === 'index' && (
          <div className="bg-white rounded-2xl border-2 border-[#7cd0db] p-4 space-y-4 shadow-2xs">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setMobileStep('courses')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0e9aa7] hover:text-[#08203e] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Cambiar ramo</span>
              </button>
              <span className="text-[11px] font-semibold text-[#355070]">
                Semestre {semester}
              </span>
            </div>

            <div>
              <h3 className="text-lg font-bold font-display text-[#08203e] leading-snug">
                {course.title}
              </h3>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0e9aa7] mt-1">
                Índice por unidades
              </p>
            </div>

            <div className="space-y-2.5">
              {units.map(unit => {
                const isOpen = selectedUnit.unitNumber === unit.unitNumber;
                return (
                  <div key={unit.unitNumber} className="rounded-xl border border-[#cde6ea] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setActiveUnit(unit.unitNumber)}
                      aria-expanded={isOpen}
                      className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-bold transition-colors cursor-pointer ${
                        isOpen
                          ? 'bg-[#18a8bc] text-white'
                          : 'bg-white text-[#08203e] hover:bg-[#eef9fb]'
                      }`}
                    >
                      <span>
                        Unidad {unit.unitNumber} · {unit.label}
                      </span>
                      <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="divide-y divide-[#cde6ea]/70 bg-white">
                        {unit.indices.map(idx => {
                          const ch = course.chapters[idx];
                          const isDone = completed.includes(`${course.id}:${idx}`);
                          return (
                            <button
                              key={ch.title}
                              type="button"
                              onClick={() => openChapter(idx)}
                              className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs text-[#08203e] hover:bg-[#eef9fb] cursor-pointer"
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                {isDone ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                ) : (
                                  <BookOpen className="w-3.5 h-3.5 text-[#0e9aa7] shrink-0" />
                                )}
                                <span className="truncate font-medium">
                                  {idx + 1}. {ch.title}
                                </span>
                              </span>
                              <ChevronRight className="w-3.5 h-3.5 text-[#0e9aa7] shrink-0" />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={handleOpenUnitExam}
                className="w-full py-2.5 rounded-xl bg-[#eef9fb] border border-[#18a8bc] text-[#08203e] text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Award className="w-4 h-4 text-[#0e9aa7]" />
                <span>Evaluación Unidad {selectedUnit.unitNumber} ({unitExam.length})</span>
              </button>
              <button
                type="button"
                onClick={handleOpenExam}
                className="w-full py-2.5 rounded-xl bg-[#081b33] hover:bg-[#122e52] text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Award className="w-4 h-4 text-[#22b8cf]" />
                <span>Evaluación del ramo ({exam.length} preguntas)</span>
              </button>
            </div>
          </div>
        )}

        {(mobileStep === 'reading' || mobileStep === 'exam' || mobileStep === 'unit-exam' || mobileStep === 'semester-exam') && (
          <div className="bg-white rounded-2xl border border-[#cde6ea] p-4 space-y-4 shadow-2xs">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#cde6ea]/80">
              <button
                type="button"
                onClick={() => (mobileStep === 'semester-exam' ? setMobileStep('courses') : handleBackToIndex())}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0e9aa7] hover:text-[#08203e] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{mobileStep === 'semester-exam' ? 'Volver a semestres' : 'Volver al índice'}</span>
              </button>
              <span className="text-[11px] font-medium text-[#355070]">
                {mobileStep === 'exam'
                  ? 'Evaluación del ramo'
                  : mobileStep === 'unit-exam'
                  ? `Evaluación Unidad ${selectedUnit.unitNumber}`
                  : mobileStep === 'semester-exam'
                  ? `Evaluación Semestre ${semester}`
                  : `Unidad ${currentUnitForChapter.unitNumber} · Capítulo ${chapterIndex + 1}`}
              </span>
            </div>

            {mobileStep === 'exam' ? (
              <ExamPanel
                courseId={course.id}
                courseTitle={course.title}
                exam={exam}
                examAnswers={examAnswers}
                examFinished={examFinished}
                examCorrectCount={examCorrectCount}
                setExamAnswers={setExamAnswers}
                onFinish={() => setExamFinished(true)}
                onRetry={() => {
                  setExamAnswers({});
                  setExamFinished(false);
                }}
              />
            ) : mobileStep === 'unit-exam' ? (
              <StructuredEvalPanel
                idPrefix={`unit-mob-${course.id}-${selectedUnit.unitNumber}`}
                title={`Evaluación · Unidad ${selectedUnit.unitNumber} (${selectedUnit.label})`}
                description={`Comprobación formativa de ${unitExam.length} preguntas centradas en los capítulos de esta unidad de ${course.title}.`}
                questions={unitExam}
                answers={examAnswers}
                finished={examFinished}
                setAnswers={setExamAnswers}
                onFinish={() => setExamFinished(true)}
                onRetry={() => { setExamAnswers({}); setExamFinished(false); }}
              />
            ) : mobileStep === 'semester-exam' && semesterExam ? (
              <StructuredEvalPanel
                idPrefix={`sem-mob-${semester}`}
                title={semesterExam.title}
                description={semesterExam.description}
                questions={semesterExam.questions}
                answers={examAnswers}
                finished={examFinished}
                setAnswers={setExamAnswers}
                onFinish={() => setExamFinished(true)}
                onRetry={() => { setExamAnswers({}); setExamFinished(false); }}
              />
            ) : (
              <ChapterReadingView
                course={course}
                chapter={chapter}
                chapterIndex={chapterIndex}
                unitNumber={currentUnitForChapter.unitNumber}
                choices={choices}
                answer={answer}
                setAnswer={setAnswer}
                isCompleted={completed.includes(chapterKey)}
                onMarkStudied={markStudied}
                onPrev={() => openChapter(chapterIndex - 1)}
                onNext={() => openChapter(chapterIndex + 1)}
                onBackToIndex={handleBackToIndex}
              />
            )}
          </div>
        )}
      </div>

      {/* DESKTOP LAYOUT (computador-2.png): Left numbered itinerary cards + Right turquoise-bordered index/reading card */}
      <div className="hidden lg:grid grid-cols-12 gap-6 items-start">
        {/* Left Column: 01..04 Semester Cards + Courses */}
        <aside className="col-span-4 space-y-3">
          <nav aria-label="Semestres" className="space-y-2.5">
            {SEMESTER_META.map(s => {
              const isActive = semester === s.num;
              return (
                <button
                  key={s.num}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectSemester(s.num)}
                  className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-left transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-[#071e46] border-[#071e46] text-white shadow-sm'
                      : 'bg-white border-[#cde6ea] text-[#08203e] hover:border-[#7cd0db] hover:bg-[#eef9fb]'
                  }`}
                >
                  <span
                    className={`text-2xl font-bold font-display tabular-nums ${
                      isActive ? 'text-[#22b8cf]' : 'text-[#0e9aa7]'
                    }`}
                  >
                    {s.code}
                  </span>
                  <span className="text-sm font-bold leading-snug">
                    {s.title}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Courses in Active Semester */}
          <div className="pt-3 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7] px-1">
              Asignaturas del semestre {semester}
            </h3>
            <div className="space-y-1.5">
              {courses.map(item => {
                const isSelected = course.id === item.id;
                const doneCount = item.chapters.filter((_, idx) =>
                  completed.includes(`${item.id}:${idx}`)
                ).length;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => selectCourse(item.id)}
                    className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#eef9fb] border-[#18a8bc] text-[#08203e] font-bold'
                        : 'bg-white border-[#cde6ea] text-[#355070] hover:border-[#7cd0db] hover:text-[#08203e]'
                    }`}
                  >
                    <span className="text-xs leading-snug min-w-0 truncate">
                      {item.title}
                    </span>
                    <span className="text-[11px] font-mono text-[#0e9aa7] shrink-0">
                      {doneCount}/{item.chapters.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {semesterExam && (
            <button
              type="button"
              aria-pressed={semesterExamMode}
              onClick={handleOpenSemesterExam}
              className={`w-full rounded-2xl border px-4 py-3 text-left text-xs font-bold transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                semesterExamMode
                  ? 'bg-[#071e46] border-[#071e46] text-white'
                  : 'bg-[#eef9fb] border-[#7cd0db] text-[#08203e] hover:bg-[#d5eff4]'
              }`}
            >
              <span>Evaluación integradora Semestre {semester}</span>
              <span className={`font-mono shrink-0 ${semesterExamMode ? 'text-[#22b8cf]' : 'text-[#0e9aa7]'}`}>
                {semesterExam.questions.length} preg.
              </span>
            </button>
          )}
        </aside>

        {/* Right Column: Turquoise-bordered main card (computador-2.png) */}
        <article className="col-span-8 bg-white rounded-3xl border-2 border-[#7cd0db] p-6 xl:p-8 shadow-xs min-w-0 space-y-5">
          {/* Card Header */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="text-2xl font-bold font-display text-[#08203e] leading-tight">
                {semesterExamMode && semesterExam ? semesterExam.title : course.title}
              </h3>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7] mt-1">
                {semesterExamMode
                  ? `Evaluación integradora · Semestre ${semester}`
                  : unitExamMode
                  ? `Evaluación formativa · Unidad ${selectedUnit.unitNumber}`
                  : examMode
                  ? 'Evaluación formativa del ramo'
                  : desktopReadingOpen
                  ? `Unidad ${currentUnitForChapter.unitNumber} · Capítulo ${chapterIndex + 1}`
                  : 'Índice por unidades y capítulos'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                aria-pressed={!examMode && !unitExamMode && !semesterExamMode && !desktopReadingOpen}
                onClick={() => {
                  setExamMode(false);
                  setUnitExamMode(false);
                  setSemesterExamMode(false);
                  setDesktopReadingOpen(false);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                  !examMode && !unitExamMode && !semesterExamMode && !desktopReadingOpen
                    ? 'bg-[#0e9aa7] border-[#0e9aa7] text-white'
                    : 'bg-white border-[#cde6ea] text-[#08203e] hover:bg-[#eef9fb]'
                }`}
              >
                Índice
              </button>
              <button
                type="button"
                aria-pressed={!examMode && !unitExamMode && !semesterExamMode && desktopReadingOpen}
                onClick={() => {
                  setExamMode(false);
                  setUnitExamMode(false);
                  setSemesterExamMode(false);
                  setDesktopReadingOpen(true);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                  !examMode && !unitExamMode && !semesterExamMode && desktopReadingOpen
                    ? 'bg-[#0e9aa7] border-[#0e9aa7] text-white'
                    : 'bg-white border-[#cde6ea] text-[#08203e] hover:bg-[#eef9fb]'
                }`}
              >
                Lectura
              </button>
              <button
                type="button"
                aria-pressed={examMode}
                onClick={handleOpenExam}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                  examMode
                    ? 'bg-[#081b33] border-[#081b33] text-white'
                    : 'bg-white border-[#cde6ea] text-[#08203e] hover:bg-[#eef9fb]'
                }`}
              >
                Evaluación ({exam.length})
              </button>
            </div>
          </div>

          {/* Card Body */}
          {semesterExamMode && semesterExam ? (
            <StructuredEvalPanel
              idPrefix={`sem-desk-${semester}`}
              title={semesterExam.title}
              description={semesterExam.description}
              questions={semesterExam.questions}
              answers={examAnswers}
              finished={examFinished}
              setAnswers={setExamAnswers}
              onFinish={() => setExamFinished(true)}
              onRetry={() => { setExamAnswers({}); setExamFinished(false); }}
            />
          ) : unitExamMode ? (
            <StructuredEvalPanel
              idPrefix={`unit-desk-${course.id}-${selectedUnit.unitNumber}`}
              title={`Evaluación · Unidad ${selectedUnit.unitNumber} (${selectedUnit.label})`}
              description={`Comprobación formativa de ${unitExam.length} preguntas centradas en los capítulos de esta unidad de ${course.title}.`}
              questions={unitExam}
              answers={examAnswers}
              finished={examFinished}
              setAnswers={setExamAnswers}
              onFinish={() => setExamFinished(true)}
              onRetry={() => { setExamAnswers({}); setExamFinished(false); }}
            />
          ) : examMode ? (
            <ExamPanel
              courseId={course.id}
              courseTitle={course.title}
              exam={exam}
              examAnswers={examAnswers}
              examFinished={examFinished}
              examCorrectCount={examCorrectCount}
              setExamAnswers={setExamAnswers}
              onFinish={() => setExamFinished(true)}
              onRetry={() => {
                setExamAnswers({});
                setExamFinished(false);
              }}
            />
          ) : desktopReadingOpen ? (
            <ChapterReadingView
              course={course}
              chapter={chapter}
              chapterIndex={chapterIndex}
              unitNumber={currentUnitForChapter.unitNumber}
              choices={choices}
              answer={answer}
              setAnswer={setAnswer}
              isCompleted={completed.includes(chapterKey)}
              onMarkStudied={markStudied}
              onPrev={() => openChapter(chapterIndex - 1)}
              onNext={() => openChapter(chapterIndex + 1)}
              onBackToIndex={handleBackToIndex}
            />
          ) : (
            <div className="grid grid-cols-12 gap-6 pt-2 items-start">
              {/* Unit Accordion Pills (Left) */}
              <div className="col-span-5 space-y-2.5 pr-4 border-r border-[#cde6ea]">
                {units.map(unit => {
                  const isActive = selectedUnit.unitNumber === unit.unitNumber;
                  return (
                    <button
                      key={unit.unitNumber}
                      type="button"
                      onClick={() => setActiveUnit(unit.unitNumber)}
                      aria-pressed={isActive}
                      className={`w-full flex items-center justify-between gap-2 px-4 py-3.5 rounded-2xl text-left transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-[#18a8bc] border-[#18a8bc] text-white shadow-2xs'
                          : 'bg-white border-[#cde6ea] text-[#08203e] hover:border-[#7cd0db] hover:bg-[#eef9fb]'
                      }`}
                    >
                      <div>
                        <span className="block text-xs font-bold">
                          Unidad {unit.unitNumber}
                        </span>
                        <span
                          className={`block text-[11px] mt-0.5 ${
                            isActive ? 'text-white/90' : 'text-[#355070]'
                          }`}
                        >
                          {unit.label}
                        </span>
                      </div>
                      <ChevronDown className="w-4 h-4 shrink-0" />
                    </button>
                  );
                })}
              </div>

              {/* Chapter List for Active Unit (Right) */}
              <div className="col-span-7 divide-y divide-[#cde6ea]/80">
                {selectedUnit.indices.map(idx => {
                  const ch = course.chapters[idx];
                  const isDone = completed.includes(`${course.id}:${idx}`);
                  return (
                    <button
                      key={ch.title}
                      type="button"
                      onClick={() => openChapter(idx)}
                      className="w-full py-3 px-2 flex items-center justify-between gap-3 text-left hover:bg-[#eef9fb] rounded-xl transition-colors cursor-pointer group"
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <span className="text-xs font-mono font-bold text-[#0e9aa7] shrink-0 mt-0.5 w-5">
                            {idx + 1}.
                          </span>
                        )}
                        <span className="text-sm font-medium text-[#08203e] group-hover:text-[#0e9aa7] transition-colors leading-snug">
                          {ch.title}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#7cd0db] group-hover:text-[#0e9aa7] shrink-0" />
                    </button>
                  );
                })}
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={handleOpenUnitExam}
                    className="w-full py-2.5 px-3 rounded-xl bg-[#eef9fb] hover:bg-[#d5eff4] border border-[#7cd0db] text-[#08203e] text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Award className="w-4 h-4 text-[#0e9aa7]" />
                    <span>Evaluación de la Unidad {selectedUnit.unitNumber} ({unitExam.length} preguntas)</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </article>
      </div>

      {/* Bottom Academic Disclaimer */}
      <p className="text-[11px] text-[#355070] pt-1">
        Academia · Formación complementaria. Material educativo sujeto a revisión profesional independiente. Los resultados son internos y no reemplazan evaluaciones oficiales ni habilitan para ejercer.
      </p>
    </section>
  );
}

interface ChapterReadingViewProps {
  course: (typeof STUDY_COURSES)[number];
  chapter: (typeof STUDY_COURSES)[number]['chapters'][number];
  chapterIndex: number;
  unitNumber: number;
  choices: { options: string[]; correct: number };
  answer: number | null;
  setAnswer: (value: number | null) => void;
  isCompleted: boolean;
  onMarkStudied: () => void;
  onPrev: () => void;
  onNext: () => void;
  onBackToIndex: () => void;
}

function ChapterReadingView({
  course,
  chapter,
  chapterIndex,
  unitNumber,
  choices,
  answer,
  setAnswer,
  isCompleted,
  onMarkStudied,
  onPrev,
  onNext,
  onBackToIndex,
}: ChapterReadingViewProps) {
  const lesson = LESSONS[course.id]?.[chapter.title];
  const chapterKey = course.id + ':' + chapterIndex;
  const prefix = React.useId();
  const start = React.useRef<HTMLHeadingElement>(null);
  React.useEffect(() => {
    if (start.current?.getClientRects().length) {
      start.current.focus({ preventScroll: true });
      start.current.scrollIntoView({ block: 'start' });
    }
  }, [chapterKey]);
  const sources = lesson ? lesson.sources.map(([title, url]) => ({title, url})) : course.sources;
  return (
    <div key={chapterKey} className="space-y-5 min-w-0 break-words">
      {/* Pale-blue chapter header card matching celular-2.png phone 2 */}
      <div className="rounded-2xl bg-[#eef6fa] border border-[#cde6ea] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0e9aa7] block">
            Unidad {unitNumber} · Capítulo {chapterIndex + 1}
          </span>
          <h4 ref={start} tabIndex={-1} className="scroll-mt-40 text-lg sm:text-xl font-bold font-display text-[#08203e] mt-0.5 leading-snug">
            {chapter.title}
          </h4>
        </div>
        <button
          type="button"
          onClick={onBackToIndex}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#cde6ea] text-xs font-semibold text-[#08203e] hover:bg-[#d5eff4] cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#0e9aa7]" />
          <span>Volver al índice</span>
        </button>
      </div>

      {lesson ? <StudyLesson lesson={lesson} prefix={prefix}/> : <>
      {/* Objectives */}
      <div className="space-y-1.5">
        <h5 className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
          Objetivo
        </h5>
        {chapter.objectives.map(value => (
          <p key={value} className="text-sm text-[#08203e] leading-relaxed">
            {value}
          </p>
        ))}
      </div>

      {/* Sections */}
      <div className="space-y-4">
        {chapter.sections.map(section => (
          <section key={section.heading} className="space-y-1">
            <h5 className="text-sm font-bold text-[#08203e]">{section.heading}</h5>
            <p className="text-sm text-[#355070] leading-relaxed">{section.text}</p>
          </section>
        ))}
      </div>

      {/* Pharmacology extra notes */}
      {course.id.startsWith('farmacologia-') && PHARMACOLOGY_NOTES[chapter.title] && (
        <div className="space-y-3 pt-2 border-t border-[#cde6ea]/70">
          <section className="space-y-1">
            <h5 className="text-sm font-bold text-[#08203e]">Desarrollo del concepto</h5>
            <p className="text-sm text-[#355070] leading-relaxed">
              {PHARMACOLOGY_NOTES[chapter.title].detail}
            </p>
          </section>
          <section className="space-y-1">
            <h5 className="text-sm font-bold text-[#08203e]">Razonamiento paso a paso</h5>
            <p className="text-sm text-[#355070] leading-relaxed">
              {PHARMACOLOGY_NOTES[chapter.title].reasoning}
            </p>
          </section>
          <section className="space-y-1">
            <h5 className="text-sm font-bold text-[#08203e]">Aplicación farmacológica</h5>
            <p className="text-sm text-[#355070] leading-relaxed">
              {PHARMACOLOGY_APPLICATIONS[chapter.title]}
            </p>
          </section>
        </div>
      )}

      {/* Course notes on first chapter */}
      {chapterIndex === 0 && COURSE_NOTES[course.id] && (
        <div className="space-y-3 pt-2 border-t border-[#cde6ea]/70">
          <section className="space-y-1">
            <h5 className="text-sm font-bold text-[#08203e]">Ampliación de la asignatura</h5>
            <p className="text-sm text-[#355070] leading-relaxed">
              {COURSE_NOTES[course.id].detail}
            </p>
          </section>
          <section className="space-y-1">
            <h5 className="text-sm font-bold text-[#08203e]">Ejercicio adicional resuelto</h5>
            <p className="text-sm text-[#355070] leading-relaxed">
              {COURSE_NOTES[course.id].exercise}
            </p>
          </section>
        </div>
      )}

      {/* Worked Example */}
      <div className="rounded-2xl border border-[#7cd0db] bg-[#eef9fb] p-4 space-y-1">
        <h5 className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
          Ejemplo resuelto
        </h5>
        <p className="text-sm text-[#08203e] leading-relaxed">{chapter.workedExample}</p>
      </div>

      </>}
      <StudyExtras extras={STUDY_SUPPLEMENTS[chapterKey] ?? []}/>
      {/* Interactive Practice */}
      <div className="rounded-2xl border border-[#cde6ea] bg-[#f8fafc] p-4 space-y-2.5">
        <h5 className="text-xs font-bold uppercase tracking-wider text-[#08203e]">
          Práctica rápida
        </h5>
        <p className="text-sm font-semibold text-[#08203e]">{chapter.exercise.question}</p>
        <div className="space-y-2">
          {choices.options.map((option, index) => (
            <button
              key={option}
              type="button"
              onClick={() => setAnswer(index)}
              aria-pressed={answer === index}
              className={`block w-full text-left rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm transition-colors cursor-pointer ${
                answer === index
                  ? index === choices.correct
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold'
                    : 'border-rose-400 bg-rose-50 text-rose-950 font-semibold'
                  : 'border-[#cde6ea] bg-white text-[#08203e] hover:border-[#7cd0db]'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        {answer !== null && (
          <p role="status" className="text-xs sm:text-sm font-medium text-[#08203e] pt-1">
            {answer === choices.correct
              ? `Correcto. ${lesson?.feedback ?? chapter.exercise.feedback}`
              : 'Revisa el ejemplo e inténtalo de nuevo.'}
          </p>
        )}
      </div>

      {lesson && <section className="border-l-4 border-teal-600 pl-4">
        <h5 id={prefix + 'clase-repaso'} tabIndex={-1} className="scroll-mt-24 font-bold">Repaso sin apuntes</h5>
        <p>{lesson.takeaway}</p>
      </section>}
      {/* Bibliografía / Fuentes de consulta */}
      <div className="rounded-2xl bg-[#f8fafc] border border-[#cde6ea] p-4 space-y-2">
        <h5 className="text-xs font-bold uppercase tracking-wider text-[#08203e]">
          Bibliografía y fuentes de consulta
        </h5>
        <div className="space-y-1.5">
          {sources.map(source => (
            <a
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs sm:text-sm text-[#0e9aa7] hover:text-[#08203e] underline underline-offset-2"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              <span>{lesson && new URL(source.url).hostname.replace(/^www\./, '') + ' · '}{source.title}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Navigation & Mark Studied */}
      {lesson && <button type="button" className="text-sm font-semibold text-teal-800 underline" onClick={() => start.current?.scrollIntoView({block: 'start'})}>Volver al inicio de la clase</button>}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#cde6ea]/80">
        <button
          type="button"
          onClick={onMarkStudied}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
            isCompleted
              ? 'bg-emerald-600 text-white'
              : 'bg-[#0e9aa7] hover:bg-[#0b8591] text-white'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? 'Estudiado' : 'Marcar como estudiado'}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={chapterIndex === 0}
            onClick={onPrev}
            className="inline-flex items-center gap-1 rounded-xl border border-[#cde6ea] bg-white px-3.5 py-2 text-xs font-semibold text-[#08203e] hover:bg-[#eef9fb] disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Anterior</span>
          </button>
          <button
            type="button"
            disabled={chapterIndex === course.chapters.length - 1}
            onClick={onNext}
            className="inline-flex items-center gap-1 rounded-xl bg-[#081b33] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#122e52] disabled:opacity-40 cursor-pointer"
          >
            <span>Siguiente</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#22b8cf]" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface ExamPanelProps {
  courseId: string;
  courseTitle: string;
  exam: ReturnType<typeof getCourseAssessment>;
  examAnswers: Record<number, number>;
  examFinished: boolean;
  examCorrectCount: number;
  setExamAnswers: React.Dispatch<React.SetStateAction<Record<number, number>>>;
  onFinish: () => void;
  onRetry: () => void;
}

function ExamPanel({
  courseId,
  courseTitle,
  exam,
  examAnswers,
  examFinished,
  examCorrectCount,
  setExamAnswers,
  onFinish,
  onRetry,
}: ExamPanelProps) {
  return (
    <section className="space-y-4">
      <div className="rounded-2xl bg-[#eef6fa] border border-[#cde6ea] p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
          Evaluación interna · {courseTitle}
        </p>
        <p className="text-xs sm:text-sm text-[#355070] mt-1">
          Evaluación formativa de {exam.length} preguntas sobre los capítulos de esta asignatura. El resultado se muestra solo en esta sesión.
        </p>
      </div>

      {exam.map((item, index) => (
        <fieldset
          key={index}
          className="rounded-2xl border border-[#cde6ea] bg-[#f8fafc] p-4 space-y-2.5"
        >
          <legend className="text-xs sm:text-sm font-bold text-[#08203e] px-1">
            {index + 1}. {item.question}
          </legend>
          <div className="space-y-1.5">
            {item.options.map((option, optionIndex) => {
              const checked = examAnswers[index] === optionIndex;
              return (
                <label
                  key={option}
                  className={`flex gap-2.5 items-start p-2.5 rounded-xl border text-xs sm:text-sm cursor-pointer transition-colors ${
                    checked
                      ? 'border-[#18a8bc] bg-[#eef9fb] text-[#08203e] font-medium'
                      : 'border-[#cde6ea] bg-white text-[#355070] hover:border-[#7cd0db]'
                  }`}
                >
                  <input
                    type="radio"
                    name={`curriculum-exam-${courseId}-${index}`}
                    checked={checked}
                    disabled={examFinished}
                    onChange={() =>
                      setExamAnswers(prev => ({ ...prev, [index]: optionIndex }))
                    }
                    className="mt-0.5 accent-[#0e9aa7]"
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
          {examFinished && (
            <p
              className={`text-xs font-medium rounded-lg px-3 py-2 ${
                examAnswers[index] === item.correct
                  ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                  : 'bg-amber-50 text-amber-950 border border-amber-200'
              }`}
              role="status"
            >
              {examAnswers[index] === item.correct ? 'Correcto. ' : 'Revisa esta respuesta. '}
              {item.feedback}
            </p>
          )}
        </fieldset>
      ))}

      {!examFinished ? (
        <button
          type="button"
          disabled={Object.keys(examAnswers).length !== exam.length}
          onClick={onFinish}
          className="rounded-xl bg-[#0e9aa7] hover:bg-[#0b8591] text-white px-5 py-2.5 text-sm font-bold disabled:opacity-40 cursor-pointer"
        >
          Finalizar evaluación
        </button>
      ) : (
        <div className="rounded-2xl bg-[#eef9fb] border border-[#7cd0db] p-4 flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="text-base font-bold text-[#08203e]">
            Resultado: {examCorrectCount} de {exam.length}
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#081b33] text-white px-4 py-2 text-xs font-bold hover:bg-[#122e52] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#22b8cf]" />
            <span>Volver a intentar</span>
          </button>
        </div>
      )}
    </section>
  );
}

interface StructuredEvalPanelProps {
  idPrefix: string;
  title: string;
  description: string;
  questions: EvalQuestion[];
  answers: Record<number, number>;
  finished: boolean;
  setAnswers: React.Dispatch<React.SetStateAction<Record<number, number>>>;
  onFinish: () => void;
  onRetry: () => void;
}

function StructuredEvalPanel({
  idPrefix,
  title,
  description,
  questions,
  answers,
  finished,
  setAnswers,
  onFinish,
  onRetry,
}: StructuredEvalPanelProps) {
  const correctCount = questions.filter((q, idx) => answers[idx] === q.correct).length;
  const grade = calculateChileanReferenceGrade(correctCount, questions.length);

  return (
    <section className="space-y-4">
      <div className="rounded-2xl bg-[#eef6fa] border border-[#cde6ea] p-4 space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
          {title}
        </p>
        <p className="text-xs sm:text-sm text-[#355070] leading-relaxed">
          {description} Escala referencial 1.0 a 7.0 (60 % = 4.0). Uso interno educativo.
        </p>
      </div>

      {questions.map((item, index) => (
        <fieldset
          key={item.id}
          className="rounded-2xl border border-[#cde6ea] bg-[#f8fafc] p-4 space-y-2.5"
        >
          <legend className="text-xs sm:text-sm font-bold text-[#08203e] px-1">
            <span className="text-[11px] font-mono text-[#0e9aa7] mr-1.5">[{item.domain}]</span>
            {index + 1}. {item.question}
          </legend>
          <div className="space-y-1.5">
            {item.options.map((option, optionIndex) => {
              const checked = answers[index] === optionIndex;
              return (
                <label
                  key={option}
                  className={`flex gap-2.5 items-start p-2.5 rounded-xl border text-xs sm:text-sm cursor-pointer transition-colors ${
                    checked
                      ? 'border-[#18a8bc] bg-[#eef9fb] text-[#08203e] font-medium'
                      : 'border-[#cde6ea] bg-white text-[#355070] hover:border-[#7cd0db]'
                  }`}
                >
                  <input
                    type="radio"
                    name={`${idPrefix}-${index}`}
                    checked={checked}
                    disabled={finished}
                    onChange={() =>
                      setAnswers(prev => ({ ...prev, [index]: optionIndex }))
                    }
                    className="mt-0.5 accent-[#0e9aa7]"
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
          {finished && (
            <p
              className={`text-xs font-medium rounded-lg px-3 py-2 ${
                answers[index] === item.correct
                  ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                  : 'bg-amber-50 text-amber-950 border border-amber-200'
              }`}
              role="status"
            >
              {answers[index] === item.correct ? 'Correcto. ' : 'Revisa esta respuesta. '}
              {item.explanation}
            </p>
          )}
        </fieldset>
      ))}

      {!finished ? (
        <button
          type="button"
          disabled={Object.keys(answers).length !== questions.length}
          onClick={onFinish}
          className="rounded-xl bg-[#0e9aa7] hover:bg-[#0b8591] text-white px-5 py-2.5 text-sm font-bold disabled:opacity-40 cursor-pointer"
        >
          Finalizar y corregir
        </button>
      ) : (
        <div className="rounded-2xl bg-[#eef9fb] border border-[#7cd0db] p-4 flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="text-base font-bold text-[#08203e]">
            Resultado: {correctCount} de {questions.length} · Nota referencial: {grade.toFixed(1)}
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#081b33] text-white px-4 py-2 text-xs font-bold hover:bg-[#122e52] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#22b8cf]" />
            <span>Volver a intentar</span>
          </button>
        </div>
      )}
    </section>
  );
}
