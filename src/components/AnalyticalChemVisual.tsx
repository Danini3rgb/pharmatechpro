import React, { useState } from 'react';
import {
  ANALYTICAL_VISUAL_META,
  ICH_PROFILES,
  computeBeerLambert,
  computeBlankEffect,
  computeCalibrationModel,
  computeChromatogram,
  computeUncertaintyModel,
  type AnalyticalVisualKey,
} from '../data/curriculum/analyticalChemVisuals';

export function AnalyticalChemVisual({ model }: { model: AnalyticalVisualKey }) {
  const meta = ANALYTICAL_VISUAL_META[model];

  // Calibration state
  const [noisePct, setNoisePct] = useState(18);
  const [curvPct, setCurvPct] = useState(0);

  // Precision / bias / uncertainty state
  const [bias, setBias] = useState(1.2);
  const [sd, setSd] = useState(0.9);
  const [replicates, setReplicates] = useState(6);
  const [coverageK, setCoverageK] = useState(2);

  // Blank effect state
  const [trueConc, setTrueConc] = useState(8);
  const [blankAu, setBlankAu] = useState(0.06);
  const [subtractBlank, setSubtractBlank] = useState(true);

  // Beer-Lambert state
  const [concMm, setConcMm] = useState(0.06);
  const [epsilon, setEpsilon] = useState(12000);
  const [pathCm, setPathCm] = useState(1.0);
  const [strayPct, setStrayPct] = useState(0.5);

  // Chromatogram state
  const [platesN, setPlatesN] = useState(3600);
  const [alpha, setAlpha] = useState(1.12);
  const [k1, setK1] = useState(2.5);

  // ICH checker state
  const [ichId, setIchId] = useState<'assay' | 'impurity' | 'dissolution'>('assay');
  const [expRsd, setExpRsd] = useState(1.2);
  const [expRec, setExpRec] = useState(99.6);

  return (
    <section className="rounded-2xl border border-[#7cd0db] bg-[#f8fafc] p-4 sm:p-5 space-y-4">
      <header className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
          Simulador interactivo de química analítica
        </p>
        <h5 className="text-base sm:text-lg font-bold text-[#08203e]">{meta.title}</h5>
        <p className="text-xs sm:text-sm text-[#355070]">{meta.subtitle}</p>
      </header>

      {model === 'calibration_residuals' && (() => {
        const res = computeCalibrationModel(noisePct, curvPct);
        const w = 320;
        const h = 155;
        const padL = 38;
        const padR = 14;
        const padT = 12;
        const padB = 26;
        const maxY = Math.max(1.1, ...res.points.map(p => p.y), ...res.points.map(p => p.yHat));
        const sx = (x: number) => padL + (x / 40) * (w - padL - padR);
        const sy = (y: number) => h - padB - (y / maxY) * (h - padT - padB);
        const rMax = Math.max(0.05, ...res.points.map(p => Math.abs(p.residual)));
        const rsy = (r: number) => 45 - (r / rMax) * 32;

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <label className="space-y-1 block">
                <span className="font-semibold text-[#08203e]">Ruido aleatorio: {noisePct}%</span>
                <input type="range" min={0} max={90} value={noisePct} onChange={e => setNoisePct(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold text-[#08203e]">Curvatura (no linealidad): {curvPct}%</span>
                <input type="range" min={0} max={90} value={curvPct} onChange={e => setCurvPct(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 bg-white p-2">
                <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Curva de calibración lineal">
                  <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                  <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                  <line x1={sx(0)} y1={sy(res.intercept)} x2={sx(40)} y2={sy(res.intercept + res.slope * 40)} stroke="#0e9aa7" strokeWidth="2.2" />
                  {res.points.map(p => (
                    <circle key={p.x} cx={sx(p.x)} cy={sy(p.y)} r="4.5" fill="#08203e" />
                  ))}
                  <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="10" fill="#355070">Concentración (mg/L)</text>
                  <text x="11" y={h / 2} textAnchor="middle" fontSize="10" fill="#355070" transform={`rotate(-90 11 ${h / 2})`}>Absorbancia</text>
                </svg>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-2 flex flex-col justify-between">
                <svg viewBox="0 0 320 92" className="w-full h-auto" role="img" aria-label="Gráfico de residuos">
                  <line x1="36" y1="45" x2="306" y2="45" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 3" />
                  {res.points.map(p => (
                    <g key={p.x}>
                      <line x1={sx(p.x)} y1="45" x2={sx(p.x)} y2={rsy(p.residual)} stroke="#f59e0b" strokeWidth="2" />
                      <circle cx={sx(p.x)} cy={rsy(p.residual)} r="4" fill="#b45309" />
                    </g>
                  ))}
                  <text x="171" y="86" textAnchor="middle" fontSize="10" fill="#355070">Residuos (yᵢ − ŷᵢ) vs. concentración</text>
                </svg>
                <p className="text-xs text-[#1f3652] px-1">{res.patternHint}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>m:</strong> {res.slope.toFixed(4)} AU·L/mg</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>b:</strong> {res.intercept.toFixed(4)} AU</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>R²:</strong> {res.r2.toFixed(4)}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>LOD:</strong> {res.lod.toFixed(2)} mg/L</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>LOQ:</strong> {res.loq.toFixed(2)} mg/L</div>
            </div>
          </div>
        );
      })()}

      {model === 'precision_bias_uncertainty' && (() => {
        const res = computeUncertaintyModel(bias, sd, replicates, coverageK);
        const cx = 100;
        const cy = 90;
        const scale = 16; // px per unit
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <label className="space-y-1 block">
                <span className="font-semibold">Sesgo: {bias > 0 ? `+${bias.toFixed(1)}` : bias.toFixed(1)} %</span>
                <input type="range" min={-3} max={3} step={0.2} value={bias} onChange={e => setBias(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Desv. estándar s: {sd.toFixed(1)} %</span>
                <input type="range" min={0.2} max={3} step={0.1} value={sd} onChange={e => setSd(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Réplicas n: {replicates}</span>
                <input type="range" min={2} max={12} step={1} value={replicates} onChange={e => setReplicates(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Factor k: {coverageK}</span>
                <select value={coverageK} onChange={e => setCoverageK(Number(e.target.value))} className="w-full rounded border border-slate-300 bg-white px-2 py-1 text-xs">
                  <option value={1}>k = 1 (~68%)</option>
                  <option value={2}>k = 2 (~95%)</option>
                </select>
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-3 items-center">
              <div className="rounded-xl border border-slate-200 bg-white p-2 flex justify-center">
                <svg viewBox="0 0 200 180" className="w-48 h-40" role="img" aria-label="Diana de exactitud y precisión">
                  <circle cx={cx} cy={cy} r="68" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
                  <circle cx={cx} cy={cy} r="44" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.2" />
                  <circle cx={cx} cy={cy} r="18" fill="#ccfbf1" stroke="#0e9aa7" strokeWidth="1.6" />
                  <line x1={cx - 72} y1={cy} x2={cx + 72} y2={cy} stroke="#cbd5e1" strokeDasharray="3 3" />
                  <line x1={cx} y1={cy - 72} x2={cx} y2={cy + 72} stroke="#cbd5e1" strokeDasharray="3 3" />
                  {res.shots.map((pt, i) => (
                    <circle key={i} cx={Math.max(12, Math.min(188, cx + pt.dx * scale))} cy={Math.max(12, Math.min(168, cy + pt.dy * scale))} r="4" fill="#08203e" />
                  ))}
                  <circle cx={cx} cy={cy} r="3" fill="#0e9aa7" />
                </svg>
              </div>
              <div className="space-y-2 text-xs sm:text-sm">
                <p className="rounded-lg border border-teal-200 bg-teal-50 px-3 py-2 font-semibold text-teal-950">{res.classification}</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg border border-slate-200 bg-white p-2.5"><strong>Error estándar (s/√n):</strong> ±{res.sem.toFixed(2)} %</div>
                  <div className="rounded-lg border border-slate-200 bg-white p-2.5"><strong>Incertidumbre U = k·u:</strong> ±{res.expandedU.toFixed(2)} %</div>
                </div>
                <p className="text-xs text-[#355070]">Nota: aumentar <em>n</em> de 3 a 12 reduce a la mitad la incertidumbre aleatoria (√12 / √3 = 2), pero no corrige un sesgo sistemático de {bias > 0 ? `+${bias.toFixed(1)}` : bias.toFixed(1)}%.</p>
              </div>
            </div>
          </div>
        );
      })()}

      {model === 'blank_signal_effect' && (() => {
        const res = computeBlankEffect(trueConc, blankAu);
        const reportedConc = subtractBlank ? res.cTrue : res.cUncorrected;
        const reportedErr = subtractBlank ? 0 : res.relBiasPct;
        const maxSig = Math.max(0.8, res.grossSignal * 1.15);
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label className="space-y-1 block">
                <span className="font-semibold">Conc. real: {trueConc.toFixed(1)} mg/L</span>
                <input type="range" min={1} max={30} step={0.5} value={trueConc} onChange={e => setTrueConc(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Señal del blanco: {blankAu.toFixed(3)} AU</span>
                <input type="range" min={0} max={0.2} step={0.005} value={blankAu} onChange={e => setBlankAu(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <div className="flex items-end gap-1.5">
                <button type="button" onClick={() => setSubtractBlank(true)} className={`flex-1 rounded-lg border px-2 py-1.5 font-semibold cursor-pointer ${subtractBlank ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-slate-300 bg-white'}`}>Con corrección</button>
                <button type="button" onClick={() => setSubtractBlank(false)} className={`flex-1 rounded-lg border px-2 py-1.5 font-semibold cursor-pointer ${!subtractBlank ? 'border-rose-700 bg-rose-700 text-white' : 'border-slate-300 bg-white'}`}>Sin blanco</button>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <svg viewBox="0 0 360 95" className="w-full h-auto" role="img" aria-label="Comparación de señal bruta, blanco y neta">
                <text x="8" y="25" fontSize="11" fontWeight="600" fill="#355070">Señal bruta</text>
                <rect x="96" y="13" width={(res.grossSignal / maxSig) * 230} height="16" rx="4" fill="#64748b" />
                <text x={102 + (res.grossSignal / maxSig) * 230} y="25" fontSize="10.5" fontWeight="700" fill="#08203e">{res.grossSignal.toFixed(3)}</text>

                <text x="8" y="52" fontSize="11" fontWeight="600" fill="#b45309">Blanco</text>
                <rect x="96" y="40" width={(res.blankSignal / maxSig) * 230} height="16" rx="4" fill="#f59e0b" />
                <text x={102 + (res.blankSignal / maxSig) * 230} y="52" fontSize="10.5" fontWeight="700" fill="#92400e">{res.blankSignal.toFixed(3)}</text>

                <text x="8" y="79" fontSize="11" fontWeight="600" fill="#0e9aa7">Señal neta</text>
                <rect x="96" y="67" width={(res.netSignal / maxSig) * 230} height="16" rx="4" fill="#0e9aa7" />
                <text x={102 + (res.netSignal / maxSig) * 230} y="79" fontSize="10.5" fontWeight="700" fill="#0f766e">{res.netSignal.toFixed(3)}</text>
              </svg>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>Conc. real:</strong> {res.cTrue.toFixed(2)} mg/L</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>Conc. reportada:</strong> {reportedConc.toFixed(2)} mg/L</div>
              <div className={`rounded-lg border p-2 font-bold ${reportedErr > 5 ? 'border-rose-300 bg-rose-50 text-rose-900' : 'border-emerald-300 bg-emerald-50 text-emerald-900'}`}>
                Sesgo relativo: +{reportedErr.toFixed(1)}%
              </div>
            </div>
          </div>
        );
      })()}

      {model === 'beer_lambert_limits' && (() => {
        const concM = concMm / 1000;
        const res = computeBeerLambert(concM, epsilon, pathCm, strayPct);
        const maxC = 0.2; // mM
        const w = 340;
        const h = 155;
        const padL = 38;
        const padR = 14;
        const padT = 12;
        const padB = 26;
        const maxA = Math.max(1.8, epsilon * pathCm * (maxC / 1000));
        const sx = (c: number) => padL + (c / maxC) * (w - padL - padR);
        const sy = (a: number) => h - padB - (Math.min(a, maxA) / maxA) * (h - padT - padB);
        const idealPath = Array.from({ length: 41 }, (_, i) => {
          const c = (maxC * i) / 40;
          const pt = computeBeerLambert(c / 1000, epsilon, pathCm, strayPct);
          return `${i === 0 ? 'M' : 'L'}${sx(c).toFixed(1)},${sy(pt.aIdeal).toFixed(1)}`;
        }).join(' ');
        const appPath = Array.from({ length: 41 }, (_, i) => {
          const c = (maxC * i) / 40;
          const pt = computeBeerLambert(c / 1000, epsilon, pathCm, strayPct);
          return `${i === 0 ? 'M' : 'L'}${sx(c).toFixed(1)},${sy(pt.aApparent).toFixed(1)}`;
        }).join(' ');

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <label className="space-y-1 block">
                <span className="font-semibold">Conc. c: {concMm.toFixed(2)} mM</span>
                <input type="range" min={0.01} max={0.2} step={0.005} value={concMm} onChange={e => setConcMm(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">ε: {epsilon.toLocaleString('es-CL')} L/mol·cm</span>
                <input type="range" min={4000} max={20000} step={1000} value={epsilon} onChange={e => setEpsilon(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Paso b: {pathCm.toFixed(1)} cm</span>
                <input type="range" min={0.5} max={2.0} step={0.5} value={pathCm} onChange={e => setPathCm(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Luz parásita: {strayPct.toFixed(1)}%</span>
                <input type="range" min={0} max={2.0} step={0.1} value={strayPct} onChange={e => setStrayPct(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Ley de Beer-Lambert ideal vs aparente">
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <path d={idealPath} fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />
                <path d={appPath} fill="none" stroke="#0e9aa7" strokeWidth="2.5" />
                <circle cx={sx(concMm)} cy={sy(res.aApparent)} r="4.5" fill="#08203e" />
                <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="10" fill="#355070">Concentración (mM) · Punteada: ideal · Continua: con luz parásita</text>
              </svg>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>A ideal:</strong> {res.aIdeal.toFixed(3)}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>A aparente:</strong> {res.aApparent.toFixed(3)}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>Transmitancia:</strong> {res.tApparentPct.toFixed(1)}%</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>Desviación:</strong> {res.deviationPct.toFixed(1)}%</div>
            </div>
            <p className="text-xs font-medium text-[#1f3652]">{res.zoneLabel}</p>
          </div>
        );
      })()}

      {model === 'chromatogram_resolution' && (() => {
        const res = computeChromatogram(platesN, alpha, k1);
        const w = 360;
        const h = 155;
        const padL = 28;
        const padR = 14;
        const padT = 14;
        const padB = 28;
        const tMax = res.samples[res.samples.length - 1].t;
        const maxY = Math.max(1.05, ...res.samples.map(s => s.sum));
        const sx = (t: number) => padL + (t / tMax) * (w - padL - padR);
        const sy = (y: number) => h - padB - (y / maxY) * (h - padT - padB);
        const sumPath = res.samples.map((s, i) => `${i === 0 ? 'M' : 'L'}${sx(s.t).toFixed(1)},${sy(s.sum).toFixed(1)}`).join(' ');
        const p1Path = res.samples.map((s, i) => `${i === 0 ? 'M' : 'L'}${sx(s.t).toFixed(1)},${sy(s.y1).toFixed(1)}`).join(' ');
        const p2Path = res.samples.map((s, i) => `${i === 0 ? 'M' : 'L'}${sx(s.t).toFixed(1)},${sy(s.y2).toFixed(1)}`).join(' ');

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label className="space-y-1 block">
                <span className="font-semibold">Platos teóricos N: {platesN.toLocaleString('es-CL')}</span>
                <input type="range" min={400} max={10000} step={200} value={platesN} onChange={e => setPlatesN(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Selectividad α: {alpha.toFixed(2)}</span>
                <input type="range" min={1.03} max={1.35} step={0.01} value={alpha} onChange={e => setAlpha(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Factor k₁: {k1.toFixed(1)}</span>
                <input type="range" min={0.5} max={5.0} step={0.1} value={k1} onChange={e => setK1(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Cromatograma simulado de dos picos">
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={sx(res.t0)} y1={padT} x2={sx(res.t0)} y2={h - padB} stroke="#94a3b8" strokeDasharray="3 3" />
                <path d={p1Path} fill="none" stroke="#0e9aa7" strokeWidth="1.4" strokeDasharray="4 3" />
                <path d={p2Path} fill="none" stroke="#b45309" strokeWidth="1.4" strokeDasharray="4 3" />
                <path d={sumPath} fill="none" stroke="#08203e" strokeWidth="2.2" />
                <text x={sx(res.t0)} y={padT + 9} textAnchor="middle" fontSize="9.5" fill="#475569">t₀</text>
                <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="10" fill="#355070">Tiempo de retención (min) · t₀ = 1,0 min</text>
              </svg>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>tR1 / tR2:</strong> {res.tR1.toFixed(2)} / {res.tR2.toFixed(2)} min</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>w₁ / w₂:</strong> {res.w1.toFixed(2)} / {res.w2.toFixed(2)} min</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>Resolución Rₛ:</strong> {res.rs.toFixed(2)}</div>
              <div className={`rounded-lg border p-2 font-bold ${res.rs >= 1.5 ? 'border-emerald-300 bg-emerald-50 text-emerald-900' : res.rs >= 1.0 ? 'border-amber-300 bg-amber-50 text-amber-900' : 'border-rose-300 bg-rose-50 text-rose-900'}`}>
                {res.rs >= 1.5 ? 'Basal (≥ 1,5)' : res.rs >= 1.0 ? 'Parcial' : 'Coelución'}
              </div>
            </div>
            <p className="text-xs font-medium text-[#1f3652]">{res.quality}</p>
          </div>
        );
      })()}

      {model === 'validation_ich_checker' && (() => {
        const prof = ICH_PROFILES.find(p => p.id === ichId) ?? ICH_PROFILES[0];
        const rsdOk = expRsd <= prof.maxRsdPct;
        const recOk = expRec >= prof.recoveryMin && expRec <= prof.recoveryMax;
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {ICH_PROFILES.map(p => (
                <button key={p.id} type="button" onClick={() => setIchId(p.id)} className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${ichId === p.id ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e] hover:bg-teal-50'}`}>
                  {p.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1 block">
                <span className="font-semibold">%RSD experimental: {expRsd.toFixed(1)}% (meta referencial ≤ {prof.maxRsdPct.toFixed(1)}%)</span>
                <input type="range" min={0.2} max={7.0} step={0.1} value={expRsd} onChange={e => setExpRsd(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Recuperación media: {expRec.toFixed(1)}% (rango {prof.recoveryMin}–{prof.recoveryMax}%)</span>
                <input type="range" min={85} max={115} step={0.2} value={expRec} onChange={e => setExpRec(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-2 text-xs sm:text-sm">
              <p><strong>Intervalo típico ICH Q2(R2):</strong> {prof.typicalRange}</p>
              <p><strong>Parámetros críticos:</strong> {prof.keyParams}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className={`rounded-md border px-2.5 py-1 text-xs font-bold ${rsdOk ? 'border-emerald-300 bg-emerald-50 text-emerald-900' : 'border-rose-300 bg-rose-50 text-rose-900'}`}>
                  Precisión (%RSD): {rsdOk ? 'Cumple rango referencial' : 'Excede límite referencial'}
                </span>
                <span className={`rounded-md border px-2.5 py-1 text-xs font-bold ${recOk ? 'border-emerald-300 bg-emerald-50 text-emerald-900' : 'border-rose-300 bg-rose-50 text-rose-900'}`}>
                  Exactitud (recuperación): {recOk ? 'Cumple rango referencial' : 'Fuera de rango referencial'}
                </span>
              </div>
            </div>
          </div>
        );
      })()}

      <p className="text-xs italic text-[#475569]">{meta.note}</p>
    </section>
  );
}
