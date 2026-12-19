import React, { useState } from 'react';
import { STUDY_CURVES, curveValues, type CurveKey } from '../data/curriculum/studyCurves';

const format = new Intl.NumberFormat('es-CL', { maximumFractionDigits: 2 });
const colors = ['#0f766e', '#6d28d9'];

export function StudyCurve({ model }: { model: CurveKey }) {
  const curve = STUDY_CURVES[model];
  const [at, setAt] = useState(curve.start);
  const maximum = curve.paths[0][curve.paths[0].length - 1][0];
  const x = (v: number) => 36 + 300 * v / maximum;
  const y = (v: number) => 172 - 144 * v / curve.top;
  const values = curveValues(curve, at);
  const description = values.map((v,i) => curve.names[i] + ' ' + format.format(v)).join(', ');
  return <figure className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5 space-y-3">
    <figcaption className="font-bold text-slate-900">{curve.title}</figcaption>
    <p className="text-sm leading-6">{curve.question}</p>
    <svg className="block w-full" viewBox="0 0 354 202" role="img" aria-label={curve.y + ' según ' + curve.x + '. ' + description}>
      <text x="3" y="12" fontSize="11" fill="#334155">{curve.y}</text>
      {[0,1,2,3,4].map(i => <g key={i}>
        <line x1={36} x2={336} y1={y(i * curve.top / 4)} y2={y(i * curve.top / 4)} stroke="#cbd5e1"/>
        <text x="30" y={y(i * curve.top / 4) + 4} textAnchor="end" fontSize="11" fill="#475569">{i * curve.top / 4}</text>
      </g>)}
      {Array.from({length: maximum === 10 ? 6 : 7}, (_, i) => i * maximum / (maximum === 10 ? 5 : 6)).map(v =>
        <text key={v} x={x(v)} y="190" textAnchor="middle" fontSize="11" fill="#475569">{v}</text>)}
      <line x1={x(at)} x2={x(at)} y1="22" y2="172" stroke="#334155" strokeDasharray="2 3"/>
      {curve.paths.map((points, i) => <g key={curve.names[i]}>
        <polyline points={points.map(([u,v]) => x(u) + ',' + y(v)).join(' ')} fill="none" stroke={colors[i]} strokeWidth="2.5" strokeDasharray={i ? '6 3' : undefined}/>
        {model === 'exposure' && points.map(([u,v]) => <circle key={u} cx={x(u)} cy={y(v)} r="2.8" fill={colors[i]}/>)}
        <circle cx={x(at)} cy={y(values[i])} r={i ? 3 : 6} fill={colors[i]} stroke="white" strokeWidth="1.2"/>
      </g>)}
    </svg>
    <label className="block text-sm font-semibold">{curve.x} · {at}
      <input type="range" className="block w-full h-9 accent-teal-700" min={0} max={maximum} step={curve.step}
        value={at} aria-valuetext={at + '. ' + description} onChange={e => setAt(Number(e.currentTarget.value))}/>
    </label>
    <div className="grid grid-cols-2 gap-2 text-sm" aria-live="polite">
      {values.map((v,i) => <div key={curve.names[i]} className="rounded-lg bg-slate-50 p-2" style={{ color: colors[i] }}>
        <span aria-hidden="true" className="mr-1 inline-block w-4 align-middle border-t-2" style={{borderTopStyle: i ? 'dashed' : 'solid'}}/>
        {curve.names[i]}<strong className="block text-lg">{format.format(v)}</strong>
      </div>)}
    </div>
    <p className="text-xs text-slate-600">Simulación educativa con valores ficticios.</p>
  </figure>;
}
