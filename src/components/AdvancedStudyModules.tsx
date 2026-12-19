import React, {useState} from 'react';
import {ADVANCED_MODULES} from '../data/curriculum/advancedModules';
import {StudyLesson} from './StudyLesson';

export function AdvancedStudyModules() {
  const [moduleIndex,setModuleIndex]=useState<number|null>(null);
  const [chapter,setChapter]=useState(0);
  const selected=moduleIndex===null ? null : ADVANCED_MODULES[moduleIndex];
  const prefix=React.useId();
  return <section id="modulos-avanzados" className="mt-6 scroll-mt-24 space-y-4" aria-label="Módulos de estudio avanzado">
    <h3 className="text-lg font-bold text-slate-900">Módulos de estudio avanzado</h3>
    <p className="text-sm text-slate-600">Tres módulos complementarios con seis clases cada uno. Material educativo sujeto a revisión profesional independiente.</p>
    <div className="grid gap-3 md:grid-cols-3">
      {ADVANCED_MODULES.map((m,i)=><button type="button" key={m.code} aria-pressed={moduleIndex===i}
        onClick={()=>{setModuleIndex(i);setChapter(0);}} className={'rounded-xl border p-4 text-left '+(moduleIndex===i?'border-teal-700 bg-teal-50':'border-slate-200 bg-white hover:bg-teal-50')}>
        <span className="text-xs font-bold text-teal-800">{m.code} · 6 clases</span>
        <span className="mt-1 block font-bold text-slate-900">{m.title}</span><span className="mt-1 block text-sm text-slate-600">{m.scope}</span>
      </button>)}
    </div>
    {selected && <article key={selected.code} className="space-y-4 rounded-2xl border-2 border-teal-200 bg-white p-4 sm:p-6">
      <h4 className="text-xl font-bold">{selected.title}</h4>
      <label className="flex flex-wrap items-center gap-2 font-semibold">Clase
        <select value={chapter} onChange={e=>setChapter(Number(e.target.value))} className="max-w-full rounded-lg border border-teal-300 p-2">
          {selected.lessons.map((l,i)=><option key={i} value={i}>{l.goal.split(' · ')[0]}</option>)}
        </select>
      </label>
      <StudyLesson key={chapter} lesson={selected.lessons[chapter]} prefix={prefix+'-advanced-'}/>
      <section><h5 className="font-bold">Fuentes de consulta</h5>{selected.sources.map(([label,url])=><a key={url} href={url} target="_blank" rel="noreferrer" className="block text-sm text-teal-800 underline">{label}</a>)}</section>
      <div className="flex gap-3"><button type="button" disabled={chapter===0} onClick={()=>setChapter(chapter - 1)} className="rounded-lg border px-3 py-2 disabled:opacity-40">Anterior</button>
        <button type="button" disabled={chapter===selected.lessons.length-1} onClick={()=>setChapter(chapter+1)} className="rounded-lg bg-teal-800 px-3 py-2 text-white disabled:opacity-40">Siguiente</button></div>
    </article>}
  </section>;
}
