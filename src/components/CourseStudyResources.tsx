import React, { useState } from 'react';
import { EXTENDED_STUDY_RESOURCES } from '../data/curriculum/extendedStudyResources';

type ResourceTab = 'weeks' | 'sections' | 'notebooks' | 'workshops';
const tabs: [ResourceTab, string][] = [
  ['weeks', 'Plan de 16 semanas'], ['sections', 'Estudio ampliado'],
  ['notebooks', 'Cuaderno de casos'], ['workshops', 'Talleres'],
];

function Answer({children}: {children: React.ReactNode}) {
  return <details className="mt-3 rounded-xl bg-teal-50 p-3 text-sm text-slate-800">
    <summary className="cursor-pointer font-semibold text-teal-900">Consultar pauta orientativa</summary>
    <div className="mt-2 whitespace-pre-line leading-6">{children}</div>
  </details>;
}

export function CourseStudyResources({courseId, title}: {courseId: string; title: string}) {
  return <Resources key={courseId} courseId={courseId} title={title}/>;
}

function Resources({courseId, title}: {courseId: string; title: string}) {
  const [tab, setTab] = useState<ResourceTab>('weeks');
  const [week, setWeek] = useState(0);
  const data = EXTENDED_STUDY_RESOURCES[courseId];
  if (!data) return null;
  const available = tabs.filter(([id]) => id !== 'notebooks' || data.notebooks.length > 0);
  const current = data.weeks[week];
  return <details className="rounded-2xl border border-teal-200 bg-white p-4 sm:p-5">
    <summary className="cursor-pointer font-bold text-slate-900">Material y actividades del ramo · {title}</summary>
    <p className="mt-3 text-sm text-slate-600">Plan orientativo de estudio, lecturas y actividades con pautas de consulta.</p>
    <div className="my-4 flex flex-wrap gap-2" aria-label="Recursos del ramo">
      {available.map(([id,label]) => <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}
        className={'rounded-xl border px-3 py-2 text-sm font-semibold ' + (tab === id ? 'border-teal-800 bg-teal-800 text-white' : 'border-teal-200 bg-white text-teal-900')}>{label}</button>)}
    </div>
    <div className="space-y-4 text-sm leading-6 text-slate-800">
      {tab === 'weeks' && <>
        <label className="flex flex-wrap items-center gap-3 font-semibold">Semana
          <select value={week} onChange={e => setWeek(Number(e.target.value))} className="rounded-lg border border-teal-300 bg-white px-3 py-2">
            {data.weeks.map(([topic],i) => <option key={i} value={i}>{i+1} · {topic}</option>)}
          </select>
        </label>
        <h4 className="text-lg font-bold">{current[0]}</h4><p>{current[1]}</p>
        <Answer><p>{current[2]}</p><p className="mt-2"><strong>Criterio</strong> {current[3]}</p></Answer>
      </>}
      {tab === 'sections' && <>
        {data.sections.map(section => <section key={section.title} className="rounded-xl border border-slate-200 p-4">
          <h4 className="text-lg font-bold">{section.title}</h4>
          {section.body.split(/\n\s*\n/).map((p,i) => <p key={i} className="mt-2 whitespace-pre-line">{p.replace(/\*\*/g,'')}</p>)}
        </section>)}
        {data.sources.map(([name,url]) => <a key={url} className="block text-teal-800 underline" href={url} target="_blank" rel="noreferrer">{name}</a>)}
      </>}
      {tab === 'notebooks' && data.notebooks.map(([name,scenario,development,questions,answers]) =>
        <section key={name} className="rounded-xl border border-slate-200 p-4"><h4 className="text-lg font-bold">{name}</h4><p>{scenario}</p><p>{development}</p>
          <ol className="list-decimal pl-5">{questions.map(q => <li key={q}>{q}</li>)}</ol>
          <Answer><ol className="list-decimal pl-5">{answers.map(a => <li key={a}>{a}</li>)}</ol></Answer>
        </section>)}
      {tab === 'workshops' && data.workshops.map(([scenario,task,answer,criterion],i) =>
        <section key={i} className="rounded-xl border border-slate-200 p-4"><h4 className="text-lg font-bold">Taller {i+1}</h4><p>{scenario}</p><p className="font-semibold">{task}</p>
          <Answer><p>{answer}</p><p className="mt-2"><strong>Criterio</strong> {criterion}</p></Answer>
        </section>)}
    </div>
  </details>;
}
