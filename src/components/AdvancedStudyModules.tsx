import React, {useState} from 'react';
import {ADVANCED_MODULES} from '../data/curriculum/advancedModules';
import {ADVANCED_MODULE_EXAMS, calculateChileanReferenceGrade} from '../data/curriculum/unitSemesterAssessments';
import {StudyLesson} from './StudyLesson';

export function AdvancedStudyModules() {
  const [moduleIndex,setModuleIndex]=useState<number|null>(null);
  const [chapter,setChapter]=useState(0);
  const [showExam,setShowExam]=useState(false);
  const [examAnswers,setExamAnswers]=useState<Record<number,number>>({});
  const [examFinished,setExamFinished]=useState(false);
  const selected=moduleIndex===null ? null : ADVANCED_MODULES[moduleIndex];
  const prefix=React.useId();
  const moduleExam = selected ? (ADVANCED_MODULE_EXAMS[selected.code] ?? []) : [];
  const examCorrect = moduleExam.filter((q, idx) => examAnswers[idx] === q.correct).length;
  const examGrade = calculateChileanReferenceGrade(examCorrect, moduleExam.length);
  return <section id="modulos-avanzados" className="mt-6 scroll-mt-24 space-y-4" aria-label="Módulos de estudio avanzado">
    <h3 className="text-lg font-bold text-slate-900">Módulos de estudio avanzado</h3>
    <p className="text-sm text-slate-600">Tres módulos complementarios con seis clases cada uno, casos aplicados, errores frecuentes y evaluación formativa. Material educativo sujeto a revisión profesional independiente.</p>
    <div className="grid gap-3 md:grid-cols-3">
      {ADVANCED_MODULES.map((m,i)=><button type="button" key={m.code} aria-pressed={moduleIndex===i}
        onClick={()=>{setModuleIndex(i);setChapter(0);setShowExam(false);setExamAnswers({});setExamFinished(false);}} className={'rounded-xl border p-4 text-left cursor-pointer '+(moduleIndex===i?'border-teal-700 bg-teal-50':'border-slate-200 bg-white hover:bg-teal-50')}>
        <span className="text-xs font-bold text-teal-800">{m.code} · 6 clases + evaluación</span>
        <span className="mt-1 block font-bold text-slate-900">{m.title}</span><span className="mt-1 block text-sm text-slate-600">{m.scope}</span>
      </button>)}
    </div>
    {selected && <article key={selected.code} className="space-y-4 rounded-2xl border-2 border-teal-200 bg-white p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="text-xl font-bold text-[#08203e]">{selected.title}</h4>
        <div className="flex gap-2">
          <button type="button" onClick={()=>setShowExam(false)} className={`rounded-xl border px-3 py-1.5 text-xs font-bold cursor-pointer ${!showExam ? 'bg-[#0e9aa7] border-[#0e9aa7] text-white' : 'border-teal-300 bg-white text-[#08203e]'}`}>Clases</button>
          <button type="button" onClick={()=>setShowExam(true)} className={`rounded-xl border px-3 py-1.5 text-xs font-bold cursor-pointer ${showExam ? 'bg-[#081b33] border-[#081b33] text-white' : 'border-teal-300 bg-white text-[#08203e]'}`}>Evaluación ({moduleExam.length})</button>
        </div>
      </div>
      {!showExam ? (
        <>
          <label className="flex flex-wrap items-center gap-2 font-semibold text-sm">Clase
            <select value={chapter} onChange={e=>setChapter(Number(e.target.value))} className="max-w-full rounded-lg border border-teal-300 p-2">
              {selected.lessons.map((l,i)=><option key={i} value={i}>{l.goal.split(' · ')[0]}</option>)}
            </select>
          </label>
          <StudyLesson key={chapter} lesson={selected.lessons[chapter]} prefix={prefix+'-advanced-'}/>
          <section><h5 className="font-bold text-sm">Fuentes de consulta</h5>{selected.sources.map(([label,url])=><a key={url} href={url} target="_blank" rel="noreferrer" className="block text-sm text-teal-800 underline">{label}</a>)}</section>
          <div className="flex gap-3"><button type="button" disabled={chapter===0} onClick={()=>setChapter(chapter - 1)} className="rounded-lg border px-3 py-2 text-sm disabled:opacity-40 cursor-pointer">Anterior</button>
            <button type="button" disabled={chapter===selected.lessons.length-1} onClick={()=>setChapter(chapter+1)} className="rounded-lg bg-teal-800 px-3 py-2 text-sm text-white disabled:opacity-40 cursor-pointer">Siguiente</button></div>
        </>
      ) : (
        <section className="space-y-4">
          <p className="text-xs sm:text-sm text-[#355070]">Evaluación formativa interna de {selected.code}. Escala referencial 1.0 a 7.0 (60 % = 4.0).</p>
          {moduleExam.map((q, idx) => (
            <fieldset key={q.id} className="rounded-xl border border-[#cde6ea] bg-[#f8fafc] p-4 space-y-2">
              <legend className="text-xs sm:text-sm font-bold text-[#08203e] px-1">
                {idx + 1}. [{q.domain}] {q.question}
              </legend>
              <div className="space-y-1.5">
                {q.options.map((opt, optIdx) => {
                  const checked = examAnswers[idx] === optIdx;
                  return (
                    <label key={opt} className={`flex items-start gap-2 rounded-lg border p-2.5 text-xs sm:text-sm cursor-pointer ${checked ? 'border-[#18a8bc] bg-[#eef9fb] font-medium' : 'border-[#cde6ea] bg-white'}`}>
                      <input type="radio" name={`adv-exam-${selected.code}-${idx}`} checked={checked} disabled={examFinished} onChange={()=>setExamAnswers(prev=>({...prev,[idx]:optIdx}))} className="mt-0.5 accent-[#0e9aa7]" />
                      <span>{opt}</span>
                    </label>
                  );
                })}
              </div>
              {examFinished && (
                <p role="status" className={`rounded-lg px-3 py-2 text-xs font-medium ${examAnswers[idx] === q.correct ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-amber-50 text-amber-950 border border-amber-200'}`}>
                  {examAnswers[idx] === q.correct ? 'Correcto. ' : 'Revisa esta respuesta. '}{q.explanation}
                </p>
              )}
            </fieldset>
          ))}
          {!examFinished ? (
            <button type="button" disabled={Object.keys(examAnswers).length !== moduleExam.length} onClick={()=>setExamFinished(true)} className="rounded-xl bg-[#0e9aa7] text-white px-4 py-2 text-xs font-bold disabled:opacity-40 cursor-pointer">Finalizar evaluación</button>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#eef9fb] border border-[#7cd0db] p-3.5">
              <p role="status" className="text-sm font-bold text-[#08203e]">Resultado: {examCorrect}/{moduleExam.length} · Nota referencial: {examGrade.toFixed(1)}</p>
              <button type="button" onClick={()=>{setExamAnswers({});setExamFinished(false);}} className="rounded-lg bg-[#081b33] text-white px-3 py-1.5 text-xs font-bold cursor-pointer">Reintentar</button>
            </div>
          )}
        </section>
      )}
    </article>}
  </section>;
}
