import React, { useState } from 'react';
import { STUDY_COURSES, getChapterOptions } from '../data/curriculum';
import { getCourseAssessment } from '../data/curriculum/assessment';
import { COURSE_NOTES } from '../data/curriculum/courseNotes';
import { PHARMACOLOGY_NOTES } from '../data/curriculum/pharmacologyNotes';
import { PHARMACOLOGY_APPLICATIONS } from '../data/curriculum/pharmacologyApplications';

export function CurriculumStudy() {
  const [semester, setSemester] = useState(1);
  const [courseId, setCourseId] = useState(STUDY_COURSES[0].id);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [examMode, setExamMode] = useState(false);
  const [examAnswers, setExamAnswers] = useState<Record<number, number>>({});
  const [examFinished, setExamFinished] = useState(false);
  const [completed, setCompleted] = useState<string[]>(() => {
    try {
      const value: unknown = JSON.parse(localStorage.getItem('pharmatech_curriculum_study_v1') || '[]');
      return Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : [];
    } catch { return []; }
  });
  const courses = STUDY_COURSES.filter(item => item.semester === semester);
  const course = STUDY_COURSES.find(item => item.id === courseId) || courses[0];
  const chapter = course.chapters[chapterIndex];
  const choices = getChapterOptions(course.id, chapterIndex);
  const chapterKey = course.id + ':' + chapterIndex;
  const exam = getCourseAssessment(course.id);

  function selectCourse(id: string) {
    setCourseId(id); setChapterIndex(0); setAnswer(null);
    setExamMode(false); setExamAnswers({}); setExamFinished(false);
  }
  function selectSemester(value: number) {
    setSemester(value);
    const first = STUDY_COURSES.find(item => item.semester === value);
    if (first) selectCourse(first.id);
  }
  function selectChapter(index: number) {
    setChapterIndex(index); setAnswer(null);
  }
  function markStudied() {
    const next = Array.from(new Set([...completed, chapterKey]));
    setCompleted(next);
    try { localStorage.setItem('pharmatech_curriculum_study_v1', JSON.stringify(next)); } catch { /* local storage may be unavailable */ }
  }
  if (!chapter || !choices) return null;
  return (
    <section id="ruta-estudio" className="scroll-mt-24 rounded-2xl border border-blue-200 bg-white p-4 sm:p-7 space-y-5 text-slate-900">
      <header className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-blue-700">Zona Estudiantes · Ruta de estudio</p>
        <h2 className="text-2xl sm:text-3xl font-bold">Estudia por semestre y asignatura</h2>
        <p className="text-sm text-slate-600">Cuatro semestres de estudio complementario. Los capítulos incluyen explicación, ejemplo y práctica. El avance se guarda en este navegador.</p>
        <p className="text-xs text-slate-600">Material educativo en desarrollo y sujeto a revisión profesional. No acredita prácticas, títulos ni habilitación profesional.</p>
      </header>
      <nav aria-label="Semestres" className="flex flex-wrap gap-2">
        {[1, 2, 3, 4].map(value => <button key={value} type="button" aria-pressed={semester === value}
          onClick={() => selectSemester(value)} className={semester === value ? 'rounded-lg bg-blue-700 text-white px-4 py-2 font-semibold' : 'rounded-lg bg-slate-100 px-4 py-2'}>Semestre {value}</button>)}
      </nav>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(210px,1fr)_minmax(0,3fr)] gap-5">
        <aside className="min-w-0 space-y-2">
          <h3 className="font-bold">Asignaturas del semestre</h3>
          <label className="block lg:hidden">
            <span className="sr-only">Seleccionar asignatura</span>
            <select value={course.id} onChange={event => selectCourse(event.target.value)} className="w-full rounded-lg border border-slate-300 bg-white p-3">
              {courses.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
            </select>
          </label>
          <div className="hidden lg:block space-y-2">
          {courses.map(item => <button key={item.id} type="button" aria-pressed={course.id === item.id}
            onClick={() => selectCourse(item.id)} className={'block w-full text-left rounded-lg border p-3 ' + (course.id === item.id ? 'border-blue-600 bg-blue-50' : 'border-slate-200')}>
            <span className="block font-semibold">{item.title}</span><span className="text-xs text-slate-600">{item.chapters.length} capítulos</span>
          </button>)}
          </div>
        </aside>
        <article className="space-y-4 min-w-0">
          <h3 className="text-xl font-bold">{course.title}</h3>
          <div className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={!examMode} onClick={() => setExamMode(false)} className="rounded-lg border px-3 py-2">Capítulos</button>
            <button type="button" aria-pressed={examMode} onClick={() => setExamMode(true)} className="rounded-lg border px-3 py-2">Evaluación del ramo</button>
          </div>
          {examMode ? <section className="space-y-4">
            <p className="text-sm text-slate-600">Evaluación formativa de {exam.length} preguntas sobre los capítulos de esta asignatura. El resultado se muestra solo en esta sesión.</p>
            {exam.map((item, index) => <fieldset key={index} className="rounded-lg border p-3 space-y-2">
              <legend className="font-semibold">{index + 1}. {item.question}</legend>
              {item.options.map((option, optionIndex) => <label key={option} className="flex gap-2 items-start">
                <input type="radio" name={'curriculum-exam-' + course.id + '-' + index} checked={examAnswers[index] === optionIndex}
                  disabled={examFinished} onChange={() => setExamAnswers(prev => ({ ...prev, [index]: optionIndex }))} />
                <span>{option}</span>
              </label>)}
              {examFinished && <p className="text-sm" role="status">{examAnswers[index] === item.correct ? 'Correcto. ' : 'Revisa esta respuesta. '}{item.feedback}</p>}
            </fieldset>)}
            {!examFinished ? <button type="button" disabled={Object.keys(examAnswers).length !== exam.length} onClick={() => setExamFinished(true)}
              className="rounded-lg bg-blue-700 text-white px-4 py-2 disabled:opacity-40">Finalizar evaluación</button> :
              <div><p role="status" className="font-bold">Resultado: {exam.filter((item, index) => examAnswers[index] === item.correct).length} de {exam.length}</p>
                <button type="button" onClick={() => { setExamAnswers({}); setExamFinished(false); }} className="rounded-lg border px-4 py-2">Volver a intentar</button></div>}
          </section> : <>
          <nav aria-label="Capítulos" className="flex flex-wrap gap-2">
            {course.chapters.map((item, index) => <button key={item.title} type="button" aria-pressed={chapterIndex === index}
              onClick={() => selectChapter(index)} className={'rounded-md border px-3 py-1.5 text-sm ' + (chapterIndex === index ? 'bg-blue-700 text-white border-blue-700' : 'border-slate-300')}>
              {index + 1}. {item.title}{completed.includes(course.id + ':' + index) ? ' ✓' : ''}
            </button>)}
          </nav>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-6 space-y-4">
            <h4 className="text-xl font-bold">{chapter.title}</h4>
            <div><h5 className="font-bold">Objetivo</h5>{chapter.objectives.map(value => <p key={value} className="text-sm">{value}</p>)}</div>
            {chapter.sections.map(section => <section key={section.heading} className="space-y-1">
              <h5 className="font-bold">{section.heading}</h5><p className="leading-relaxed">{section.text}</p>
            </section>)}
            {course.id.startsWith('farmacologia-') && PHARMACOLOGY_NOTES[chapter.title] && <>
              <section className="space-y-1"><h5 className="font-bold">Desarrollo del concepto</h5><p className="leading-relaxed">{PHARMACOLOGY_NOTES[chapter.title].detail}</p></section>
              <section className="space-y-1"><h5 className="font-bold">Razonamiento paso a paso</h5><p className="leading-relaxed">{PHARMACOLOGY_NOTES[chapter.title].reasoning}</p></section>
              <section className="space-y-1"><h5 className="font-bold">Aplicación farmacológica</h5><p className="leading-relaxed">{PHARMACOLOGY_APPLICATIONS[chapter.title]}</p></section>
            </>}
            {chapterIndex === 0 && COURSE_NOTES[course.id] && <>
              <section className="space-y-1"><h5 className="font-bold">Ampliación de la asignatura</h5><p className="leading-relaxed">{COURSE_NOTES[course.id].detail}</p></section>
              <section className="space-y-1"><h5 className="font-bold">Ejercicio adicional resuelto</h5><p className="leading-relaxed">{COURSE_NOTES[course.id].exercise}</p></section>
            </>}
            <div className="rounded-lg border border-blue-200 bg-blue-50 p-3"><h5 className="font-bold">Ejemplo resuelto</h5><p>{chapter.workedExample}</p></div>
            <div className="space-y-2">
              <h5 className="font-bold">Práctica</h5><p>{chapter.exercise.question}</p>
              {choices.options.map((option, index) => <button key={option} type="button" onClick={() => setAnswer(index)}
                aria-pressed={answer === index} className={'block w-full text-left rounded-md border p-2 ' + (answer === index ? 'border-blue-600 bg-blue-50' : 'border-slate-300 bg-white')}>{option}</button>)}
              {answer !== null && <p role="status" className="text-sm font-medium">{answer === choices.correct ? 'Correcto. ' : 'Revisa el ejemplo e inténtalo de nuevo. '}{answer === choices.correct ? chapter.exercise.feedback : ''}</p>}
            </div>
            <div><h5 className="font-bold">Fuentes de consulta</h5>
              {course.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="block text-sm text-blue-700 underline">{source.title}</a>)}
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={markStudied} className="rounded-lg bg-emerald-700 text-white px-3 py-2">{completed.includes(chapterKey) ? 'Estudiado' : 'Marcar como estudiado'}</button>
              <button type="button" disabled={chapterIndex === 0} onClick={() => selectChapter(chapterIndex - 1)} className="rounded-lg border px-3 py-2 disabled:opacity-40">Anterior</button>
              <button type="button" disabled={chapterIndex === course.chapters.length - 1} onClick={() => selectChapter(chapterIndex + 1)} className="rounded-lg border px-3 py-2 disabled:opacity-40">Siguiente</button>
            </div>
          </div>
          </>}
        </article>
      </div>
    </section>
  );
}
