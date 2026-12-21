import React from 'react';
import type { Lesson } from '../data/curriculum/lessons';
import type { Supplement } from '../data/curriculum/studySupplements';
import { StudyCurve } from './StudyCurve';
import { PhysicsInteractiveChart } from './PhysicsInteractiveChart';
import { CellBiologyVisual } from './CellBiologyVisual';
import { StatisticsInteractiveChart } from './StatisticsInteractiveChart';
import { CellPhysiologyVisual } from './CellPhysiologyVisual';
import { OrganicChemVisual } from './OrganicChemVisual';
import { AnalyticalChemVisual } from './AnalyticalChemVisual';
import { PhysicalChemVisual } from './PhysicalChemVisual';
import { SystemsPhysiologyVisual } from './SystemsPhysiologyVisual';
import { BiochemistryVisual } from './BiochemistryVisual';
import { SpectroHeteroVisual } from './SpectroHeteroVisual';
import { PharmacologyVisual } from './PharmacologyVisual';
import { BotanyVisual } from './BotanyVisual';
import { FarmacoquimicaVisual } from './FarmacoquimicaVisual';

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
  const navItems: [string, string][] = [
    ...(lesson.farmacoquimicaVisual ? [['clase-grafico', 'Esquema interactivo'] as [string, string]] : []),
    ...(lesson.curve || lesson.physicsChart || lesson.cellVisual || lesson.statChart || lesson.physioVisual || lesson.organicVisual || lesson.analyticalVisual || lesson.physChemVisual || lesson.systemsPhysioVisual || lesson.biochemVisual || lesson.spectroVisual || lesson.pharmacologyVisual || lesson.botanyVisual
      ? [['clase-grafico', lesson.cellVisual || lesson.physioVisual || lesson.organicVisual || lesson.systemsPhysioVisual || lesson.biochemVisual || lesson.spectroVisual || lesson.botanyVisual ? 'Esquema interactivo' : 'Gráfico interactivo'] as [string, string]]
      : []),
    ['clase-ejemplos', 'Ejemplos resueltos'],
    ...(lesson.applicationCase ? [['clase-caso', 'Caso aplicado'] as [string, string]] : []),
    ...(lesson.commonErrors?.length ? [['clase-errores', 'Errores frecuentes'] as [string, string]] : []),
    ['clase-practica', 'Ejercicios'],
    ['clase-repaso', 'Repaso y fuentes'],
  ];
  return <>
    <nav aria-label="Ir a una parte de la clase" className="flex flex-wrap gap-2 text-xs sm:text-sm font-semibold text-teal-900">
      {navItems.map(([id, label]) =>
        <button type="button" className="rounded-lg border border-teal-300 px-3 py-1.5 bg-white hover:bg-teal-50 cursor-pointer" key={id} onClick={() => jump(id)}>{label}</button>)}
    </nav>
    <header className="space-y-3">
      <h5 className="text-xs font-bold uppercase tracking-wider text-teal-800">Al terminar podrás</h5>
      <p className="font-medium text-sm sm:text-base">{lesson.goal}</p>
      <p className="rounded-xl bg-slate-900 p-4 sm:p-5 text-sm sm:text-base leading-relaxed text-white">{lesson.opening}</p>
    </header>
    {lesson.sections.map(([heading,...paragraphs]) =>
      <section key={heading} className="space-y-3 pt-3">
        <h5 className="text-base sm:text-lg font-bold text-[#08203e]">{heading}</h5>
        {paragraphs.map((text,i) => <p key={i} className="text-sm sm:text-base leading-7 text-[#1f3652]">{text}</p>)}
      </section>)}
    {lesson.curve && <div id={prefix + 'clase-grafico'} tabIndex={-1} className="scroll-mt-24"><StudyCurve key={lesson.curve} model={lesson.curve}/></div>}
    {lesson.physicsChart && <div id={prefix + 'clase-grafico'} tabIndex={-1} className="scroll-mt-24"><PhysicsInteractiveChart key={lesson.physicsChart} model={lesson.physicsChart}/></div>}
    {lesson.cellVisual && <div id={prefix + 'clase-grafico'} tabIndex={-1} className="scroll-mt-24"><CellBiologyVisual key={lesson.cellVisual} model={lesson.cellVisual}/></div>}
    {lesson.statChart && <div id={prefix + 'clase-grafico'} tabIndex={-1} className="scroll-mt-24"><StatisticsInteractiveChart key={lesson.statChart} model={lesson.statChart}/></div>}
    {lesson.physioVisual && <div id={prefix + 'clase-grafico'} tabIndex={-1} className="scroll-mt-24"><CellPhysiologyVisual key={lesson.physioVisual} model={lesson.physioVisual}/></div>}
    {lesson.organicVisual && <div id={prefix + 'clase-grafico'} tabIndex={-1} className="scroll-mt-24"><OrganicChemVisual key={lesson.organicVisual} model={lesson.organicVisual}/></div>}
    {lesson.analyticalVisual && <div id={prefix + 'clase-grafico'} tabIndex={-1} className="scroll-mt-24"><AnalyticalChemVisual key={lesson.analyticalVisual} model={lesson.analyticalVisual}/></div>}
    {lesson.physChemVisual && <div id={prefix + 'clase-grafico'} tabIndex={-1} className="scroll-mt-24"><PhysicalChemVisual key={lesson.physChemVisual} model={lesson.physChemVisual}/></div>}
    {lesson.systemsPhysioVisual && <div id={prefix + 'clase-grafico'} tabIndex={-1} className="scroll-mt-24"><SystemsPhysiologyVisual key={lesson.systemsPhysioVisual} model={lesson.systemsPhysioVisual}/></div>}
    {lesson.biochemVisual && <div id={prefix + 'clase-grafico'} tabIndex={-1} className="scroll-mt-24"><BiochemistryVisual key={lesson.biochemVisual} model={lesson.biochemVisual}/></div>}
    {lesson.spectroVisual && <div id={prefix + 'clase-grafico'} tabIndex={-1} className="scroll-mt-24"><SpectroHeteroVisual key={lesson.spectroVisual} model={lesson.spectroVisual}/></div>}
    {lesson.pharmacologyVisual && <div id={prefix + 'clase-grafico'} tabIndex={-1} className="scroll-mt-24"><PharmacologyVisual key={lesson.pharmacologyVisual} model={lesson.pharmacologyVisual}/></div>}
    {lesson.botanyVisual && <div id={prefix + 'clase-grafico'} tabIndex={-1} className="scroll-mt-24"><BotanyVisual key={lesson.botanyVisual} model={lesson.botanyVisual}/></div>}
    {lesson.farmacoquimicaVisual && <div id={prefix + 'clase-grafico'} tabIndex={-1} className="scroll-mt-24"><FarmacoquimicaVisual key={lesson.farmacoquimicaVisual} model={lesson.farmacoquimicaVisual}/></div>}
    {lesson.table && <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full min-w-[460px] border-collapse bg-white text-left text-xs sm:text-sm [overflow-wrap:anywhere]">
        <caption className="text-left font-bold text-sm sm:text-base px-3 pt-3 pb-2 text-[#08203e]">{lesson.table.caption}</caption>
        <thead className="bg-slate-900 text-white"><tr>
          {lesson.table.rows[0].map(header => <th key={header} scope="col" className="p-2.5 sm:p-3">{header}</th>)}
        </tr></thead>
        <tbody>{lesson.table.rows.slice(1).map(([label, ...data]) =>
          <tr key={label} className="border-t border-slate-200 align-top even:bg-slate-50">
            <th scope="row" className="p-2.5 sm:p-3 text-teal-900 font-semibold">{label}</th>
            {data.map((value,i) => <td key={i} className="p-2.5 sm:p-3 text-[#1f3652]">{value}</td>)}
          </tr>)}</tbody>
      </table>
    </div>}
    {lesson.examples.map(([title,steps],i) =>
      <section key={title} className="rounded-xl border border-teal-200 bg-teal-50 p-4 sm:p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-teal-800">Ejemplo resuelto {i+1}</p>
        <h5 id={i === 0 ? prefix + 'clase-ejemplos' : undefined} tabIndex={-1} className="mt-1 scroll-mt-36 font-bold text-base sm:text-lg text-[#08203e]">{title}</h5>
        <ol className="mt-3 list-decimal space-y-2.5 pl-5 marker:font-bold marker:text-teal-800 text-sm sm:text-base">
          {steps.map((step,j) => <li key={j} className="pl-1 leading-relaxed text-[#1f3652]">{step}</li>)}
        </ol>
      </section>)}
    {lesson.applicationCase && (
      <section id={prefix + 'clase-caso'} tabIndex={-1} className="scroll-mt-24 rounded-xl border border-[#7cd0db] bg-[#eef6fa] p-4 sm:p-5 space-y-2.5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">Caso de aplicación</p>
        <h5 className="font-bold text-base sm:text-lg text-[#08203e]">{lesson.applicationCase.title}</h5>
        <div className="space-y-2 text-sm leading-relaxed text-[#1f3652]">
          <p><strong className="text-[#08203e]">Contexto: </strong>{lesson.applicationCase.context}</p>
          <p><strong className="text-[#08203e]">Análisis técnico: </strong>{lesson.applicationCase.analysis}</p>
          <p className="rounded-lg bg-white/80 border border-[#cde6ea] p-3"><strong className="text-[#0e9aa7]">Conducta formativa recomendada: </strong>{lesson.applicationCase.decision}</p>
        </div>
      </section>
    )}
    {lesson.commonErrors && lesson.commonErrors.length > 0 && (
      <section id={prefix + 'clase-errores'} tabIndex={-1} className="scroll-mt-24 rounded-xl border border-amber-200 bg-amber-50/80 p-4 sm:p-5 space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-900">Errores frecuentes y cómo reconocerlos</p>
        <ul className="space-y-2.5">
          {lesson.commonErrors.map(([err, spot], i) => (
            <li key={i} className="rounded-lg bg-white border border-amber-200/80 p-3 text-sm leading-relaxed">
              <p className="font-bold text-amber-950">{err}</p>
              <p className="text-slate-700 mt-1"><strong className="text-amber-900">Cómo detectarlo: </strong>{spot}</p>
            </li>
          ))}
        </ul>
      </section>
    )}
    <section className="space-y-3 pt-3">
      <h5 id={prefix + 'clase-practica'} tabIndex={-1} className="scroll-mt-24 font-bold text-base sm:text-lg text-[#08203e]">Pon a prueba lo aprendido</h5>
      <p className="text-sm text-[#355070]">Responde con tus palabras antes de consultar la solución.</p>
      {lesson.practice.map(([prompt,solution]) => <SelfCheck key={prompt} prompt={prompt} solution={solution}/>)}
    </section>
    {lesson.unitSummary && (
      <section className="rounded-xl border border-[#cde6ea] bg-[#f8fafc] p-4 sm:p-5 space-y-1.5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">Resumen de aprendizaje</p>
        <p className="text-sm leading-relaxed text-[#08203e]">{lesson.unitSummary}</p>
      </section>
    )}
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
