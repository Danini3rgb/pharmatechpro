import React from 'react';
import type { Lesson } from '../data/curriculum/lessons';
import type { Supplement } from '../data/curriculum/studySupplements';
import { StudyCurve } from './StudyCurve';

function SelfCheck({ prompt, solution }: {prompt: string; solution: string}) {
  return <div className="rounded-xl border border-slate-200 bg-white p-4">
    <p className="font-semibold">{prompt}</p>
    <details className="mt-3">
      <summary className="cursor-pointer font-bold text-teal-800">Ver respuesta razonada</summary>
      <p className="mt-2 border-l-2 border-teal-500 pl-3 leading-relaxed">{solution}</p>
    </details>
  </div>;
}

export function StudyLesson({ lesson, prefix }: {lesson: Lesson; prefix: string}) {
  const jump = (id: string) => {
    const target = document.getElementById(prefix + id);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({block: 'start'});
  };
  return <>
    <nav aria-label="Ir a una parte de la clase" className="flex flex-wrap gap-2 text-sm font-semibold text-teal-900">
      {lesson.curve && <button type="button" className="rounded-lg border border-teal-300 px-3 py-2 bg-white hover:bg-teal-50" onClick={() => jump('clase-grafico')}>Gráfico interactivo</button>}
      {[[ 'clase-ejemplos', 'Ejemplos resueltos' ], [ 'clase-practica', 'Ejercicios' ], [ 'clase-repaso', 'Repaso y fuentes' ]].map(([id,label]) =>
        <button type="button" className="rounded-lg border border-teal-300 px-3 py-2 bg-white hover:bg-teal-50" key={id} onClick={() => jump(id)}>{label}</button>)}
    </nav>
    <header className="space-y-3">
      <h5 className="text-xs font-bold uppercase tracking-wider text-teal-800">Al terminar podrás</h5>
      <p className="font-medium">{lesson.goal}</p>
      <p className="rounded-xl bg-slate-900 p-5 leading-relaxed text-white">{lesson.opening}</p>
    </header>
    {lesson.sections.map(([heading,...paragraphs]) =>
      <section key={heading} className="space-y-3 pt-3">
        <h5 className="text-lg font-bold">{heading}</h5>
        {paragraphs.map((text,i) => <p key={i} className="leading-7">{text}</p>)}
      </section>)}
    {lesson.curve && <div id={prefix + 'clase-grafico'} tabIndex={-1} className="scroll-mt-24"><StudyCurve key={lesson.curve} model={lesson.curve}/></div>}
    {lesson.table && <table className="w-full table-fixed border-collapse bg-white text-left text-sm [overflow-wrap:anywhere]">
      <caption className="text-left font-bold text-base pb-2">{lesson.table.caption}</caption>
      <thead className="bg-slate-900 text-white"><tr>
        {lesson.table.rows[0].map(header => <th key={header} scope="col" className="p-2 sm:p-3">{header}</th>)}
      </tr></thead>
      <tbody>{lesson.table.rows.slice(1).map(([label, ...data]) =>
        <tr key={label} className="border border-slate-200 align-top even:bg-slate-100">
          <th scope="row" className="p-2 sm:p-3 text-teal-900">{label}</th>
          {data.map((value,i) => <td key={i} className="p-2 sm:p-3">{value}</td>)}
        </tr>)}</tbody>
    </table>}
    {lesson.examples.map(([title,steps],i) =>
      <section key={title} className="rounded-xl border border-teal-200 bg-teal-50 p-4 sm:p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-teal-800">Ejemplo resuelto {i+1}</p>
        <h5 id={i === 0 ? prefix + 'clase-ejemplos' : undefined} tabIndex={-1} className="mt-1 scroll-mt-36 font-bold text-lg">{title}</h5>
        <ol className="mt-3 list-decimal space-y-3 pl-5 marker:font-bold marker:text-teal-800">
          {steps.map((step,j) => <li key={j} className="pl-1 leading-relaxed">{step}</li>)}
        </ol>
      </section>)}
    <section className="space-y-3 pt-3">
      <h5 id={prefix + 'clase-practica'} tabIndex={-1} className="scroll-mt-24 font-bold text-lg">Pon a prueba lo aprendido</h5>
      <p>Responde con tus palabras antes de consultar la solución.</p>
      {lesson.practice.map(([prompt,solution]) => <SelfCheck key={prompt} prompt={prompt} solution={solution}/>)}
    </section>
  </>;
}

export function StudyExtras({ extras }: {extras: Supplement[]}) {
  return <>{extras.map((item,i) =>
    <section key={i} className="space-y-2 rounded-xl border border-blue-100 bg-blue-50 p-4 leading-relaxed">
      <h5 className="font-bold">{item.title}</h5>
      {item.text && <p>{item.text}</p>}
      {'task' in item ? <SelfCheck prompt={item.task} solution={item.solution}/> : <p>{item.application}</p>}
    </section>)}</>;
}
