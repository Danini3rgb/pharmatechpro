import React, { useState } from 'react';
import { FARMA_VISUALS, ionizedFraction, idealLogD, occupancy, rmse, type FarmacoquimicaVisualKey } from '../data/curriculum/farmacoquimicaVisuals';

export function FarmacoquimicaVisual({ model }: { model: FarmacoquimicaVisualKey }) {
  const [ph, setPh] = useState(7);
  const [pka, setPka] = useState(6);
  const [base, setBase] = useState(false);
  const [value, setValue] = useState(50);
  const [second, setSecond] = useState(20);
  const [choice, setChoice] = useState(0);
  const meta = FARMA_VISUALS[model];
  const range = (label: string, n: number, min: number, max: number, step: number, set: (v: number) => void) =>
    <label className="block text-sm font-semibold">{label} · {n}<input className="block w-full accent-teal-700" type="range" min={min} max={max} step={step} value={n} onChange={e => set(Number(e.target.value))} /></label>;
  const select = (options: string[]) => <label className="block text-sm font-semibold">Escenario<select className="mt-1 block w-full rounded border p-2" value={choice} onChange={e => setChoice(Number(e.target.value))}>{options.map((o,i) => <option key={o} value={i}>{o}</option>)}</select></label>;
  const fraction = ionizedFraction(ph, pka, base);
  let body: React.ReactNode;
  if (model === 'ionization' || model === 'partition') {
    const logP = value / 10;
    body = <>{select(['Ácido monoprótico','Base monoprótica']) /* selection handled separately below */}</>;
    body = <><label className="block text-sm font-semibold">Tipo<select className="block w-full rounded border p-2" value={base ? 1 : 0} onChange={e => setBase(e.target.value === '1')}><option value={0}>Ácido monoprótico</option><option value={1}>Base monoprótica</option></select></label>
      {range('pH', ph, 0, 14, 0.1, setPh)}{range('pKa', pka, 0, 14, 0.1, setPka)}
      {model === 'partition' && range('logP × 10', value, 0, 50, 1, setValue)}
      <p aria-live="polite">Ionizada: {(fraction*100).toFixed(1)} % · Neutra: {((1-fraction)*100).toFixed(1)} %</p>
      <svg viewBox="0 0 300 30" role="img" aria-label="Proporción de especies ionizadas y neutras"><rect width="300" height="30" rx="5" fill="#99f6e4"/><rect width={300*fraction} height="30" rx="5" fill="#0f766e"/></svg>
      {model === 'partition' && <p>logP = {logP.toFixed(1)} · logD ideal = {idealLogD(logP,ph,pka,base).toFixed(2)}</p>}</>;
  } else if (model === 'binding') {
    const theta = occupancy(value, second);
    body = <>{range('Ligando libre (nM)',value,0,100,1,setValue)}{range('Kd (nM)',second,1,100,1,setSecond)}
      <svg viewBox="0 0 300 30" role="img" aria-label="Ocupación de la diana"><rect width="300" height="30" rx="5" fill="#ccfbf1"/><rect width={300*theta} height="30" rx="5" fill="#0f766e"/></svg>
      <p aria-live="polite">Ocupación: {(theta*100).toFixed(1)} %</p></>;
  } else if (model === 'stereochemistry') {
    body = <>{range('Fracción R (%)',value,0,100,1,setValue)}<p aria-live="polite">R: {value} % · S: {100-value} % · ee: {Math.abs(2*value-100)} % {value === 50 ? '(racémica)' : value > 50 ? '(R)' : '(S)'}</p>
      <svg viewBox="0 0 300 40" role="img" aria-label="Composición de la mezcla"><rect width={3*value} height="40" fill="#0f766e"/><rect x={3*value} width={300-3*value} height="40" fill="#7dd3fc"/></svg></>;
  } else if (model === 'qsar') {
    const residuals = choice === 0 ? [0.1,-0.1,0.2] : choice === 1 ? [1,-0.5,1.5] : [0.8,-0.9,0.7];
    body = <>{select(['Entrenamiento','Prueba externa','Extrapolación'])}<p>Residuos: {residuals.join(' · ')}</p><p aria-live="polite">RMSE = {rmse(residuals).toFixed(3)}</p><svg viewBox="0 0 300 90" role="img" aria-label="Magnitudes de residuos simulados">{residuals.map((r,i) => <rect key={i} x={25+i*95} y={80-Math.abs(r)*45} width="55" height={Math.abs(r)*45} fill="#0f766e"/>)}</svg></>;
  } else {
    body = <>{select(['Predicción computacional','Ensayo bioquímico','Estudio clínico'])}<p aria-live="polite">{['Prioriza hipótesis dentro del dominio del modelo.','Mide actividad bajo condiciones definidas.','Evalúa desenlaces en una población y diseño determinados.'][choice]}</p></>;
  }
  return <section className="space-y-3 rounded-xl border border-teal-200 bg-teal-50 p-4" aria-label={meta.title}>
    <p className="text-xs font-bold text-teal-900">Recurso interactivo · datos educativos simulados</p>
    <h5 className="font-bold text-slate-900">{meta.title}</h5><p className="text-sm">{meta.note}</p>{body}
  </section>;
}
