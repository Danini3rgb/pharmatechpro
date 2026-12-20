import React, { useState } from 'react';
import {
  UNIVERSITY_SEMESTERS,
  UNIVERSITY_TRACK_META,
  type UniversitySubject,
} from '../data/curriculum/quimicaFarmaciaTrack';
import { StudyLesson } from './StudyLesson';
import {
  BookOpen,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  FlaskConical,
  Award,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Layers,
  ClipboardCheck,
  Calendar,
} from 'lucide-react';
import {
  calculateChileanReferenceGrade,
  type EvalQuestion,
} from '../data/curriculum/unitSemesterAssessments';

interface QuizBlockProps {
  title: string;
  subtitle?: string;
  quizKey: string;
  questions: EvalQuestion[];
  answers: Record<number, number>;
  finished: boolean;
  onSelect: (idx: number, optIdx: number) => void;
  onSubmit: () => void;
  onRetry: () => void;
}

function EvaluationBlock({
  title,
  subtitle,
  quizKey,
  questions,
  answers,
  finished,
  onSelect,
  onSubmit,
  onRetry,
}: QuizBlockProps) {
  const correctCount = questions.filter((q, idx) => answers[idx] === q.correct).length;
  const grade = calculateChileanReferenceGrade(correctCount, questions.length);
  const answeredAll = Object.keys(answers).length === questions.length;
  const passed = grade >= 4.0;

  return (
    <section
      aria-label={title}
      className="rounded-2xl border border-[#cde6ea] bg-[#eef6fa] p-4 sm:p-5 space-y-4 min-w-0"
    >
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <Award className="w-4 h-4 text-[#0e9aa7] shrink-0" />
          <h5 className="text-sm sm:text-base font-bold text-[#08203e]">{title}</h5>
        </div>
        {subtitle && <p className="text-xs sm:text-sm text-[#355070]">{subtitle}</p>}
      </div>

      {questions.map((q, idx) => (
        <fieldset
          key={q.id}
          className="rounded-xl bg-white border border-[#cde6ea] p-3.5 space-y-2 min-w-0"
        >
          <legend className="text-xs sm:text-sm font-bold text-[#08203e] px-1 leading-snug">
            <span className="inline-block mr-2 rounded bg-[#eef9fb] border border-[#cde6ea] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#0e9aa7] align-middle">
              {q.domain}
            </span>
            {idx + 1}. {q.question}
          </legend>
          <div className="space-y-1.5 pt-1">
            {q.options.map((opt, optIdx) => {
              const checked = answers[idx] === optIdx;
              const isCorrectOption = finished && optIdx === q.correct;
              const isWrongSelection = finished && checked && optIdx !== q.correct;
              return (
                <label
                  key={opt}
                  className={`flex items-start gap-2 rounded-lg border p-2.5 text-xs sm:text-sm cursor-pointer transition-colors ${
                    isCorrectOption
                      ? 'border-emerald-400 bg-emerald-50 font-medium text-emerald-950'
                      : isWrongSelection
                      ? 'border-amber-400 bg-amber-50 text-amber-950'
                      : checked
                      ? 'border-[#18a8bc] bg-[#eef9fb] font-medium text-[#08203e]'
                      : 'border-slate-200 hover:border-[#7cd0db] text-[#1f3652]'
                  }`}
                >
                  <input
                    type="radio"
                    name={`qf-quiz-${quizKey}-${idx}`}
                    checked={checked}
                    disabled={finished}
                    onChange={() => onSelect(idx, optIdx)}
                    className="mt-0.5 accent-[#0e9aa7] shrink-0"
                  />
                  <span className="min-w-0 break-words">{opt}</span>
                </label>
              );
            })}
          </div>
          {finished && (
            <p
              role="status"
              className={`text-xs sm:text-sm rounded-lg px-3 py-2 font-medium leading-relaxed ${
                answers[idx] === q.correct
                  ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                  : 'bg-amber-50 text-amber-950 border border-amber-200'
              }`}
            >
              {answers[idx] === q.correct ? 'Correcto. ' : 'Revisa esta respuesta. '}
              {q.explanation}
            </p>
          )}
        </fieldset>
      ))}

      {!finished ? (
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!answeredAll}
            onClick={onSubmit}
            className="rounded-xl bg-[#0e9aa7] hover:bg-[#0b8591] text-white px-4 py-2.5 text-xs sm:text-sm font-bold disabled:opacity-40 cursor-pointer"
          >
            Corregir evaluación
          </button>
          {!answeredAll && (
            <span className="text-xs text-[#355070]">
              Respondidas: {Object.keys(answers).length}/{questions.length}
            </span>
          )}
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white border border-[#7cd0db] p-3.5">
          <div role="status" className="space-y-0.5">
            <p className="text-sm font-bold text-[#08203e]">
              Resultado: {correctCount}/{questions.length} ({Math.round((correctCount / questions.length) * 100)} %) · Nota referencial: {grade.toFixed(1)}
            </p>
            <p className={`text-xs font-semibold ${passed ? 'text-emerald-800' : 'text-amber-800'}`}>
              {passed
                ? 'Logro referencial alcanzado (escala chilena 1,0–7,0 · aprobación 60 % = 4,0).'
                : 'Aún bajo el umbral referencial (60 % = 4,0). Revisa las explicaciones y reintenta.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#081b33] text-white px-3.5 py-2 text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reintentar
          </button>
        </div>
      )}
    </section>
  );
}

type MultiUnitView =
  | { kind: 'chapter'; unitIdx: number; chapterIdx: number }
  | { kind: 'unit-eval'; unitIdx: number }
  | { kind: 'final-exam' };

export function UniversityPharmacyTrack() {
  const [selectedSem, setSelectedSem] = useState(1);
  const [selectedCode, setSelectedCode] = useState('QF-101');
  const [view, setView] = useState<MultiUnitView>({ kind: 'chapter', unitIdx: 0, chapterIdx: 0 });
  const [quizAnswers, setQuizAnswers] = useState<Record<string, Record<number, number>>>({});
  const [quizFinished, setQuizFinished] = useState<Record<string, boolean>>({});

  const semesterObj =
    UNIVERSITY_SEMESTERS.find(s => s.semester === selectedSem) ?? UNIVERSITY_SEMESTERS[0];
  const allSubjects = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  const subject: UniversitySubject =
    allSubjects.find(item => item.code === selectedCode) ?? semesterObj.subjects[0];

  const developedCount = allSubjects.filter(s => s.status === 'desarrollado').length;
  const indexOnlyCount = allSubjects.filter(s => s.status === 'indice').length;

  const hasUnits = Boolean(subject.units && subject.units.length > 0);
  const units = subject.units ?? [];
  const flatChapters = units.flatMap((u, uIdx) =>
    u.chapters.map((c, cIdx) => ({ unitIdx: uIdx, chapterIdx: cIdx, unit: u, chapter: c })),
  );

  function resetSubjectView() {
    setView({ kind: 'chapter', unitIdx: 0, chapterIdx: 0 });
  }

  function handleSelectSemester(num: number) {
    setSelectedSem(num);
    const sem = UNIVERSITY_SEMESTERS.find(s => s.semester === num);
    if (sem?.subjects[0]) {
      setSelectedCode(sem.subjects[0].code);
      resetSubjectView();
    }
  }

  function handleSelectSubject(code: string) {
    setSelectedCode(code);
    resetSubjectView();
  }

  function getAnswers(key: string): Record<number, number> {
    return quizAnswers[key] ?? {};
  }

  function setAnswer(key: string, idx: number, optIdx: number) {
    setQuizAnswers(prev => ({
      ...prev,
      [key]: { ...(prev[key] ?? {}), [idx]: optIdx },
    }));
  }

  function finishQuiz(key: string) {
    setQuizFinished(prev => ({ ...prev, [key]: true }));
  }

  function retryQuiz(key: string) {
    setQuizAnswers(prev => ({ ...prev, [key]: {} }));
    setQuizFinished(prev => ({ ...prev, [key]: false }));
  }

  const singleQuizKey = `${subject.code}-single`;
  const activeUnitIdx = view.kind === 'final-exam' ? 0 : Math.min(view.unitIdx, Math.max(0, units.length - 1));
  const activeUnit = units[activeUnitIdx];

  return (
    <section
      id="ruta-quimica-farmacia"
      aria-label="Ruta universitaria Química y Farmacia"
      className="space-y-5 text-[#08203e]"
    >
      {/* Clear separation banner */}
      <div className="rounded-2xl border-2 border-[#08203e]/20 bg-white p-4 sm:p-6 shadow-2xs space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0e9aa7]">
              <FlaskConical className="w-4 h-4" />
              Nivel Universitario · Independiente de TENS en Farmacia
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-display text-[#08203e]">
              {UNIVERSITY_TRACK_META.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#355070] max-w-3xl leading-relaxed">
              {UNIVERSITY_TRACK_META.referenceNote}
            </p>
          </div>
          <a
            href={UNIVERSITY_TRACK_META.referenceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#cde6ea] bg-[#eef9fb] px-3 py-2 text-xs font-bold text-[#08203e] hover:bg-[#d5eff4] shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#0e9aa7]" />
            <span>Malla de referencia (U. de Chile)</span>
          </a>
        </div>

        {/* Honest development status counters */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#cde6ea]/80 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 font-semibold text-emerald-900">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            {developedCount} asignaturas con clase profunda y evaluación
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 border border-amber-200 px-2.5 py-1 font-semibold text-amber-900">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            {indexOnlyCount} asignaturas en índice estructural (pendientes de redacción)
          </span>
        </div>
      </div>

      {/* Semester selector */}
      <div className="overflow-x-auto pb-1">
        <div className="flex gap-1.5 min-w-max">
          {UNIVERSITY_SEMESTERS.map(sem => {
            const active = sem.semester === selectedSem;
            const hasDev = sem.subjects.some(s => s.status === 'desarrollado');
            return (
              <button
                key={sem.semester}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectSemester(sem.semester)}
                className={`rounded-xl px-3 py-2 text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#071e46] border-[#071e46] text-white'
                    : hasDev
                    ? 'bg-[#eef9fb] border-[#7cd0db] text-[#08203e] hover:bg-[#d5eff4]'
                    : 'bg-white border-[#cde6ea] text-[#355070] hover:bg-[#f8fafc]'
                }`}
              >
                Sem {sem.semester}
                {hasDev ? ' · ★' : ''}
              </button>
            );
          })}
        </div>
      </div>

      {/* Two-column desktop layout, stacked on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <aside className="lg:col-span-4 space-y-2 min-w-0">
          <div className="px-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0e9aa7]">
              {semesterObj.label} · {semesterObj.cycle}
            </p>
          </div>
          {semesterObj.subjects.map(item => {
            const active = item.code === subject.code;
            const unitCount = item.units?.length ?? 0;
            return (
              <button
                key={item.code}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectSubject(item.code)}
                className={`w-full text-left rounded-2xl border p-3.5 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#eef9fb] border-[#18a8bc] ring-1 ring-[#18a8bc]/30'
                    : 'bg-white border-[#cde6ea] hover:border-[#7cd0db]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-[#0e9aa7]">
                    {item.code}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      item.status === 'desarrollado'
                        ? 'bg-emerald-100 text-emerald-900'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {item.status === 'desarrollado' ? 'Desarrollado' : 'Índice estructural'}
                  </span>
                </div>
                <p className="text-sm font-bold text-[#08203e] mt-1 leading-snug">
                  {item.title}
                </p>
                <p className="text-[11px] text-[#355070] mt-0.5">
                  {item.area}
                  {unitCount > 0 ? ` · ${unitCount} unidades (16 sem.)` : ''}
                </p>
              </button>
            );
          })}
        </aside>

        <article className="lg:col-span-8 rounded-3xl border-2 border-[#7cd0db] bg-white p-4 sm:p-7 space-y-5 min-w-0 break-words">
          <div className="space-y-1.5 border-b border-[#cde6ea] pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold text-[#0e9aa7]">{subject.code}</span>
              <span className="text-slate-300">·</span>
              <span className="text-xs font-semibold text-[#355070]">{subject.area}</span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  subject.status === 'desarrollado'
                    ? 'bg-emerald-100 text-emerald-900'
                    : 'bg-amber-100 text-amber-900'
                }`}
              >
                {subject.status === 'desarrollado'
                  ? hasUnits
                    ? `Curso semestral desarrollado (${units.length} unidades · ${flatChapters.length} capítulos)`
                    : 'Contenido desarrollado (clase + evaluación)'
                  : 'Pendiente de redacción completa (solo índice)'}
              </span>
            </div>
            <h4 className="text-xl sm:text-2xl font-bold font-display text-[#08203e]">
              {subject.title}
            </h4>
            <p className="text-sm text-[#355070] leading-relaxed">{subject.summary}</p>
          </div>

          {subject.status === 'desarrollado' && hasUnits ? (
            <div className="space-y-5 min-w-0">
              {/* Objectives overview */}
              <div className="rounded-2xl border border-[#cde6ea] bg-[#f8fafc] p-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
                  Objetivos del semestre (16 semanas)
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#1f3652]">
                  {subject.objectives.map(obj => (
                    <li key={obj}>{obj}</li>
                  ))}
                </ul>
              </div>

              {/* Unit selector */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#08203e]">
                    <Layers className="w-3.5 h-3.5 text-[#0e9aa7]" />
                    Unidades del curso
                  </p>
                  {subject.finalExam && subject.finalExam.length > 0 && (
                    <button
                      type="button"
                      aria-pressed={view.kind === 'final-exam'}
                      onClick={() => setView({ kind: 'final-exam' })}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold border transition-colors cursor-pointer ${
                        view.kind === 'final-exam'
                          ? 'bg-[#071e46] border-[#071e46] text-white'
                          : 'bg-[#eef9fb] border-[#18a8bc] text-[#08203e] hover:bg-[#d5eff4]'
                      }`}
                    >
                      <ClipboardCheck className="w-3.5 h-3.5" />
                      Evaluación final semestral ({subject.finalExam.length})
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {units.map((u, uIdx) => {
                    const isUnitActive = view.kind !== 'final-exam' && activeUnitIdx === uIdx;
                    return (
                      <button
                        key={u.unitNumber}
                        type="button"
                        aria-pressed={isUnitActive}
                        onClick={() => setView({ kind: 'chapter', unitIdx: uIdx, chapterIdx: 0 })}
                        className={`text-left rounded-2xl border p-3 transition-colors cursor-pointer ${
                          isUnitActive
                            ? 'bg-[#071e46] border-[#071e46] text-white'
                            : 'bg-white border-[#cde6ea] text-[#08203e] hover:border-[#18a8bc] hover:bg-[#f8fafc]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                          <span className={isUnitActive ? 'text-[#7cd0db]' : 'text-[#0e9aa7]'}>
                            Unidad {u.unitNumber}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 ${
                              isUnitActive ? 'text-slate-200' : 'text-[#355070]'
                            }`}
                          >
                            <Calendar className="w-3 h-3" />
                            {u.weeks}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-bold mt-1 leading-snug">{u.title}</p>
                        <p
                          className={`text-[11px] mt-0.5 ${
                            isUnitActive ? 'text-slate-200' : 'text-[#355070]'
                          }`}
                        >
                          {u.chapters.length} capítulos · Evaluación ({u.evaluation.length} preg.)
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active unit chapters + unit evaluation pills */}
              {view.kind !== 'final-exam' && activeUnit && (
                <div className="rounded-2xl border border-[#cde6ea] bg-[#eef9fb]/60 p-3.5 sm:p-4 space-y-3">
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#0e9aa7]">
                      Unidad {activeUnit.unitNumber} · {activeUnit.weeks}
                    </p>
                    <p className="text-xs sm:text-sm text-[#355070] leading-relaxed">
                      {activeUnit.summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeUnit.chapters.map((ch, cIdx) => {
                      const active =
                        view.kind === 'chapter' &&
                        view.unitIdx === activeUnitIdx &&
                        view.chapterIdx === cIdx;
                      return (
                        <button
                          key={ch.title}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setView({ kind: 'chapter', unitIdx: activeUnitIdx, chapterIdx: cIdx })
                          }
                          className={`text-left rounded-xl px-3 py-2 text-xs font-bold border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0e9aa7] border-[#0e9aa7] text-white'
                              : 'bg-white border-[#cde6ea] text-[#08203e] hover:border-[#0e9aa7]'
                          }`}
                        >
                          Cap. {cIdx + 1}: {ch.title}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      aria-pressed={
                        view.kind === 'unit-eval' && view.unitIdx === activeUnitIdx
                      }
                      onClick={() => setView({ kind: 'unit-eval', unitIdx: activeUnitIdx })}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold border transition-colors cursor-pointer ${
                        view.kind === 'unit-eval' && view.unitIdx === activeUnitIdx
                          ? 'bg-[#071e46] border-[#071e46] text-white'
                          : 'bg-white border-[#18a8bc] text-[#08203e] hover:bg-[#d5eff4]'
                      }`}
                    >
                      <Award className="w-3.5 h-3.5 shrink-0" />
                      Evaluación Unidad {activeUnit.unitNumber} ({activeUnit.evaluation.length})
                    </button>
                  </div>
                </div>
              )}

              {/* Active content area */}
              {view.kind === 'final-exam' && subject.finalExam ? (
                <EvaluationBlock
                  title={`Evaluación final semestral · ${subject.code} (${subject.finalExam.length} preguntas)`}
                  subtitle="Integra las 4 unidades del semestre (16 semanas). Escala chilena referencial 1,0–7,0 con exigencia del 60 % (4,0)."
                  quizKey={`${subject.code}-final`}
                  questions={subject.finalExam}
                  answers={getAnswers(`${subject.code}-final`)}
                  finished={Boolean(quizFinished[`${subject.code}-final`])}
                  onSelect={(i, opt) => setAnswer(`${subject.code}-final`, i, opt)}
                  onSubmit={() => finishQuiz(`${subject.code}-final`)}
                  onRetry={() => retryQuiz(`${subject.code}-final`)}
                />
              ) : view.kind === 'unit-eval' && activeUnit ? (
                <EvaluationBlock
                  title={`Evaluación Unidad ${activeUnit.unitNumber} · ${activeUnit.title}`}
                  subtitle={`${activeUnit.weeks} · ${activeUnit.evaluation.length} preguntas con corrección razonada.`}
                  quizKey={`${subject.code}-u${activeUnit.unitNumber}`}
                  questions={activeUnit.evaluation}
                  answers={getAnswers(`${subject.code}-u${activeUnit.unitNumber}`)}
                  finished={Boolean(quizFinished[`${subject.code}-u${activeUnit.unitNumber}`])}
                  onSelect={(i, opt) => setAnswer(`${subject.code}-u${activeUnit.unitNumber}`, i, opt)}
                  onSubmit={() => finishQuiz(`${subject.code}-u${activeUnit.unitNumber}`)}
                  onRetry={() => retryQuiz(`${subject.code}-u${activeUnit.unitNumber}`)}
                />
              ) : (() => {
                const chapterIdx =
                  view.kind === 'chapter'
                    ? Math.min(view.chapterIdx, activeUnit.chapters.length - 1)
                    : 0;
                const chapter = activeUnit.chapters[chapterIdx];
                const prefix = `qf-${subject.code}-u${activeUnit.unitNumber}-c${chapterIdx + 1}-`;
                const globalPos = flatChapters.findIndex(
                  fc => fc.unitIdx === activeUnitIdx && fc.chapterIdx === chapterIdx,
                );
                const prevItem = globalPos > 0 ? flatChapters[globalPos - 1] : null;
                const nextItem =
                  globalPos >= 0 && globalPos < flatChapters.length - 1
                    ? flatChapters[globalPos + 1]
                    : null;

                return (
                  <div className="space-y-5 min-w-0">
                    <div className="border-l-4 border-[#0e9aa7] pl-3.5 py-0.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#0e9aa7]">
                        Unidad {activeUnit.unitNumber} ({activeUnit.weeks}) · Capítulo {chapterIdx + 1} de {activeUnit.chapters.length}
                      </p>
                      <h5 className="text-lg sm:text-xl font-bold text-[#08203e] leading-snug">
                        {chapter.title}
                      </h5>
                    </div>

                    <StudyLesson lesson={chapter.lesson} prefix={prefix} />

                    {/* Repaso y fuentes */}
                    <div
                      id={prefix + 'clase-repaso'}
                      tabIndex={-1}
                      className="scroll-mt-24 rounded-2xl bg-[#f8fafc] border border-[#cde6ea] p-4 space-y-3"
                    >
                      <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                        <div className="rounded-xl bg-white border border-[#cde6ea] p-3">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#0e9aa7]">
                            Idea clave
                          </p>
                          <p className="mt-1 text-[#08203e] leading-relaxed">
                            {chapter.lesson.takeaway}
                          </p>
                        </div>
                        <div className="rounded-xl bg-white border border-[#cde6ea] p-3">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#0e9aa7]">
                            Recomendación de estudio
                          </p>
                          <p className="mt-1 text-[#08203e] leading-relaxed">
                            {chapter.lesson.feedback}
                          </p>
                        </div>
                      </div>
                      <div className="space-y-1.5 pt-1">
                        <h6 className="text-xs font-bold uppercase tracking-wider text-[#08203e]">
                          Bibliografía específica y enlaces verificables
                        </h6>
                        {chapter.lesson.sources.map(([label, url]) => (
                          <a
                            key={url}
                            href={url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 text-xs sm:text-sm text-[#0e9aa7] hover:text-[#08203e] underline underline-offset-2 break-all"
                          >
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                            <span>{label}</span>
                          </a>
                        ))}
                      </div>
                    </div>

                    {/* Chapter / Unit evaluation navigation */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#cde6ea]">
                      {prevItem ? (
                        <button
                          type="button"
                          onClick={() =>
                            setView({
                              kind: 'chapter',
                              unitIdx: prevItem.unitIdx,
                              chapterIdx: prevItem.chapterIdx,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#cde6ea] bg-white hover:bg-[#f8fafc] px-3.5 py-2 text-xs font-bold text-[#08203e] cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4 shrink-0" />
                          Capítulo anterior
                        </button>
                      ) : (
                        <span />
                      )}

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setView({ kind: 'unit-eval', unitIdx: activeUnitIdx })}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#18a8bc] bg-[#eef9fb] hover:bg-[#d5eff4] px-3.5 py-2 text-xs font-bold text-[#08203e] cursor-pointer"
                        >
                          <Award className="w-3.5 h-3.5 shrink-0 text-[#0e9aa7]" />
                          Evaluar Unidad {activeUnit.unitNumber}
                        </button>
                        {nextItem ? (
                          <button
                            type="button"
                            onClick={() =>
                              setView({
                                kind: 'chapter',
                                unitIdx: nextItem.unitIdx,
                                chapterIdx: nextItem.chapterIdx,
                              })
                            }
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0e9aa7] hover:bg-[#0b8591] px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
                          >
                            Siguiente capítulo
                            <ChevronRight className="w-4 h-4 shrink-0" />
                          </button>
                        ) : (
                          subject.finalExam && (
                            <button
                              type="button"
                              onClick={() => setView({ kind: 'final-exam' })}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-[#071e46] hover:bg-[#0b2a5f] px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
                            >
                              <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
                              Ir a Evaluación final
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          ) : subject.status === 'desarrollado' && subject.lessons?.[0] ? (
            <>
              <StudyLesson
                lesson={subject.lessons[0]}
                prefix={`qf-${subject.code}-`}
              />

              {/* Sources */}
              <div
                id={`qf-${subject.code}-clase-repaso`}
                tabIndex={-1}
                className="scroll-mt-24 rounded-2xl bg-[#f8fafc] border border-[#cde6ea] p-4 space-y-2"
              >
                <h5 className="text-xs font-bold uppercase tracking-wider text-[#08203e]">
                  Fuentes de consulta verificables
                </h5>
                <div className="space-y-1.5">
                  {subject.lessons[0].sources.map(([label, url]) => (
                    <a
                      key={url}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs sm:text-sm text-[#0e9aa7] hover:text-[#08203e] underline underline-offset-2"
                    >
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      <span>{label}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Quiz */}
              {subject.quiz && subject.quiz.length > 0 && (
                <EvaluationBlock
                  title={`Evaluación formativa · ${subject.code} (${subject.quiz.length} preguntas)`}
                  quizKey={singleQuizKey}
                  questions={subject.quiz}
                  answers={getAnswers(singleQuizKey)}
                  finished={Boolean(quizFinished[singleQuizKey])}
                  onSelect={(i, opt) => setAnswer(singleQuizKey, i, opt)}
                  onSubmit={() => finishQuiz(singleQuizKey)}
                  onRetry={() => retryQuiz(singleQuizKey)}
                />
              )}
            </>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-950 leading-relaxed">
                <strong>Estado transparente:</strong> esta asignatura se encuentra actualmente en etapa de <strong>índice estructural</strong>. Se presentan sus objetivos formativos y ejes temáticos de referencia; aún requiere redacción completa de clases, ejemplos, casos y evaluaciones antes de considerarse desarrollada.
              </div>
              <div className="space-y-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
                  Resultados de aprendizaje propuestos
                </h5>
                <ul className="list-disc pl-5 space-y-1 text-sm text-[#1f3652]">
                  {subject.objectives.map(obj => (
                    <li key={obj}>{obj}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
                  Ejes temáticos de la unidad
                </h5>
                <div className="grid sm:grid-cols-2 gap-2">
                  {subject.topics.map(topic => (
                    <div
                      key={topic}
                      className="flex items-center gap-2 rounded-xl border border-[#cde6ea] bg-[#f8fafc] px-3 py-2 text-xs sm:text-sm font-medium text-[#08203e]"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-[#0e9aa7] shrink-0" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
