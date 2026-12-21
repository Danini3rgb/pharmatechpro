import React, { useState } from 'react';
import {
  PHYSCHEM_VISUAL_META,
  computeArrhenius,
  computeFickProfile,
  computeGibbsExtent,
  computeNernst,
  computePhaseLever,
  computeRaoultMixture,
  type PhysChemVisualKey,
} from '../data/curriculum/physicalChemVisuals';

export function PhysicalChemVisual({ model }: { model: PhysChemVisualKey }) {
  const meta = PHYSCHEM_VISUAL_META[model];

  // Gibbs state
  const [dg0, setDg0] = useState(-3.0);
  const [gTemp, setGTemp] = useState(298);

  // Raoult state
  const [xA, setXA] = useState(0.5);
  const [pAStar, setPAStar] = useState(100);
  const [pBStar, setPBStar] = useState(40);
  const [margulesW, setMargulesW] = useState(0.0);

  // Phase lever state
  const [pTempC, setPTempC] = useState(80);
  const [zA, setZA] = useState(0.5);

  // Nernst state
  const [e0, setE0] = useState(1.1);
  const [nElec, setNElec] = useState(2);
  const [nTemp, setNTemp] = useState(298);
  const [logQ, setLogQ] = useState(0);

  // Arrhenius state
  const [eaKj, setEaKj] = useState(65);
  const [lnA, setLnA] = useState(18);
  const [aTempC, setATempC] = useState(25);

  // Fick state
  const [dVal, setDVal] = useState(2.0);
  const [tSec, setTSec] = useState(90);
  const [c0, setC0] = useState(5.0);

  return (
    <section className="rounded-2xl border border-[#7cd0db] bg-[#f8fafc] p-4 sm:p-5 space-y-4">
      <header className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
          Visualización interactiva de fisicoquímica
        </p>
        <h5 className="text-base sm:text-lg font-bold text-[#08203e]">{meta.title}</h5>
        <p className="text-xs sm:text-sm text-[#355070]">{meta.subtitle}</p>
      </header>

      {model === 'gibbs_equilibrium_composition' && (() => {
        const res = computeGibbsExtent(dg0, gTemp);
        const w = 360;
        const h = 155;
        const padL = 40;
        const padR = 16;
        const padT = 14;
        const padB = 28;
        const ys = res.curve.map(p => p.gKj);
        const yMin = Math.min(...ys) - 0.8;
        const yMax = Math.max(...ys) + 0.8;
        const sx = (xi: number) => padL + xi * (w - padL - padR);
        const sy = (g: number) => h - padB - ((g - yMin) / Math.max(0.5, yMax - yMin)) * (h - padT - padB);
        const path = res.curve.map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.xi).toFixed(1)},${sy(p.gKj).toFixed(1)}`).join(' ');

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1 block">
                <span className="font-semibold">ΔG°: {dg0 > 0 ? `+${dg0.toFixed(1)}` : dg0.toFixed(1)} kJ/mol</span>
                <input type="range" min={-10} max={10} step={0.5} value={dg0} onChange={e => setDg0(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Temperatura T: {gTemp} K ({(gTemp - 273.15).toFixed(0)} °C)</span>
                <input type="range" min={250} max={400} step={5} value={gTemp} onChange={e => setGTemp(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Curva de energía libre de Gibbs frente a composición">
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <path d={path} fill="none" stroke="#0e9aa7" strokeWidth="2.4" />
                <line x1={sx(res.xiEq)} y1={sy(res.gEqKj)} x2={sx(res.xiEq)} y2={h - padB} stroke="#08203e" strokeDasharray="3 3" />
                <circle cx={sx(res.xiEq)} cy={sy(res.gEqKj)} r="5" fill="#08203e" />
                <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="10" fill="#355070">Avance ξ (fracción de B: 0 = solo A · 1 = solo B)</text>
                <text x="12" y={h / 2} textAnchor="middle" fontSize="10" fill="#355070" transform={`rotate(-90 12 ${h / 2})`}>G (kJ/mol)</text>
              </svg>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>K = e^(−ΔG°/RT):</strong> {res.K.toFixed(2)}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>ξ_eq (frac. B):</strong> {(res.xiEq * 100).toFixed(1)}%</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>G mínimo:</strong> {res.gEqKj.toFixed(2)} kJ/mol</div>
            </div>
          </div>
        );
      })()}

      {model === 'raoult_vapor_pressure' && (() => {
        const cur = computeRaoultMixture(xA, pAStar, pBStar, margulesW);
        const w = 360;
        const h = 155;
        const padL = 38;
        const padR = 14;
        const padT = 12;
        const padB = 28;
        const maxP = Math.max(pAStar, pBStar) * Math.max(1.2, Math.exp(Math.max(0, margulesW) * 0.25) * 1.15);
        const sx = (x: number) => padL + x * (w - padL - padR);
        const sy = (p: number) => h - padB - (p / maxP) * (h - padT - padB);
        const realTotPath = Array.from({ length: 41 }, (_, i) => {
          const xx = i / 40;
          const pt = computeRaoultMixture(xx, pAStar, pBStar, margulesW);
          return `${i === 0 ? 'M' : 'L'}${sx(xx).toFixed(1)},${sy(pt.pTotReal).toFixed(1)}`;
        }).join(' ');
        const realAPath = Array.from({ length: 41 }, (_, i) => {
          const xx = i / 40;
          const pt = computeRaoultMixture(xx, pAStar, pBStar, margulesW);
          return `${i === 0 ? 'M' : 'L'}${sx(xx).toFixed(1)},${sy(pt.pAReal).toFixed(1)}`;
        }).join(' ');

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <label className="space-y-1 block">
                <span className="font-semibold">x_A: {xA.toFixed(2)}</span>
                <input type="range" min={0} max={1} step={0.05} value={xA} onChange={e => setXA(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">P_A*: {pAStar} kPa</span>
                <input type="range" min={40} max={140} step={5} value={pAStar} onChange={e => setPAStar(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">P_B*: {pBStar} kPa</span>
                <input type="range" min={10} max={80} step={5} value={pBStar} onChange={e => setPBStar(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">No ideal w: {margulesW.toFixed(1)}</span>
                <input type="range" min={-1.2} max={1.2} step={0.2} value={margulesW} onChange={e => setMargulesW(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Diagrama de presión de vapor y ley de Raoult">
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={sx(0)} y1={sy(pBStar)} x2={sx(1)} y2={sy(pAStar)} stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="4 3" />
                <path d={realTotPath} fill="none" stroke="#08203e" strokeWidth="2.3" />
                <path d={realAPath} fill="none" stroke="#0e9aa7" strokeWidth="1.8" />
                <circle cx={sx(xA)} cy={sy(cur.pTotReal)} r="4.5" fill="#08203e" />
                <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="10" fill="#355070">Fracción molar líquida x_A · Punteada: ideal · Oscura: P_total real</text>
              </svg>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>P_A:</strong> {cur.pAReal.toFixed(1)} kPa</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>P_B:</strong> {cur.pBReal.toFixed(1)} kPa</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>P_total:</strong> {cur.pTotReal.toFixed(1)} kPa</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>y_A (vapor):</strong> {cur.yAReal.toFixed(2)}</div>
            </div>
            <p className="text-xs font-medium text-[#1f3652]">{cur.deviationLabel} (γ_A = {cur.gammaA.toFixed(2)}, γ_B = {cur.gammaB.toFixed(2)}).</p>
          </div>
        );
      })()}

      {model === 'phase_lever_rule' && (() => {
        const res = computePhaseLever(pTempC, zA);
        const w = 360;
        const h = 160;
        const padL = 38;
        const padR = 16;
        const padT = 14;
        const padB = 28;
        const sx = (x: number) => padL + x * (w - padL - padR);
        const sy = (t: number) => h - padB - ((t - 65) / 35) * (h - padT - padB);
        const liqPts: string[] = [];
        const vapPts: string[] = [];
        for (let i = 0; i <= 35; i++) {
          const t = 65 + i;
          const pt = computePhaseLever(t, 0.5);
          liqPts.push(`${i === 0 ? 'M' : 'L'}${sx(pt.xA).toFixed(1)},${sy(t).toFixed(1)}`);
          vapPts.push(`${i === 0 ? 'M' : 'L'}${sx(pt.yA).toFixed(1)},${sy(t).toFixed(1)}`);
        }

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1 block">
                <span className="font-semibold">Temperatura T: {pTempC} °C</span>
                <input type="range" min={66} max={99} step={1} value={pTempC} onChange={e => setPTempC(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Composición global z_A: {zA.toFixed(2)}</span>
                <input type="range" min={0.05} max={0.95} step={0.05} value={zA} onChange={e => setZA(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Diagrama binario T-x-y y regla de la palanca">
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <path d={liqPts.join(' ')} fill="none" stroke="#0e9aa7" strokeWidth="2.2" />
                <path d={vapPts.join(' ')} fill="none" stroke="#b45309" strokeWidth="2.2" />
                <line x1={sx(res.xA)} y1={sy(pTempC)} x2={sx(res.yA)} y2={sy(pTempC)} stroke="#08203e" strokeWidth="1.8" strokeDasharray="4 2" />
                <circle cx={sx(res.xA)} cy={sy(pTempC)} r="3.5" fill="#0e9aa7" />
                <circle cx={sx(res.yA)} cy={sy(pTempC)} r="3.5" fill="#b45309" />
                <circle cx={sx(res.zA)} cy={sy(pTempC)} r="4.8" fill="#08203e" />
                <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="10" fill="#355070">Fracción molar A (turquesa: curva burbuja · ámbar: curva rocío)</text>
                <text x="12" y={h / 2} textAnchor="middle" fontSize="10" fill="#355070" transform={`rotate(-90 12 ${h / 2})`}>T (°C)</text>
              </svg>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>Estado:</strong> {res.phase.split(' ')[0]}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>x_A / y_A:</strong> {res.xA.toFixed(2)} / {res.yA.toFixed(2)}</div>
              <div className="rounded-lg border border-teal-200 bg-teal-50 p-2"><strong>Fracción L:</strong> {(res.fracL * 100).toFixed(1)}%</div>
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-2"><strong>Fracción V:</strong> {(res.fracV * 100).toFixed(1)}%</div>
            </div>
          </div>
        );
      })()}

      {model === 'nernst_cell_potential' && (() => {
        const res = computeNernst(e0, nElec, nTemp, logQ);
        const w = 360;
        const h = 150;
        const padL = 40;
        const padR = 14;
        const padT = 12;
        const padB = 26;
        const sx = (lq: number) => padL + ((lq + 6) / 12) * (w - padL - padR);
        const eMin = -0.3;
        const eMax = 1.7;
        const sy = (e: number) => h - padB - ((Math.max(eMin, Math.min(eMax, e)) - eMin) / (eMax - eMin)) * (h - padT - padB);
        const eLeft = computeNernst(e0, nElec, nTemp, -6).eV;
        const eRight = computeNernst(e0, nElec, nTemp, 6).eV;

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <label className="space-y-1 block">
                <span className="font-semibold">E°: {e0.toFixed(2)} V</span>
                <input type="range" min={0.2} max={1.5} step={0.05} value={e0} onChange={e => setE0(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Electrones n: {nElec}</span>
                <select value={nElec} onChange={e => setNElec(Number(e.target.value))} className="w-full rounded border border-slate-300 bg-white px-2 py-1 text-xs">
                  <option value={1}>n = 1</option>
                  <option value={2}>n = 2</option>
                  <option value={3}>n = 3</option>
                </select>
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">T: {nTemp} K</span>
                <input type="range" min={280} max={340} step={5} value={nTemp} onChange={e => setNTemp(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">log₁₀(Q): {logQ > 0 ? `+${logQ}` : logQ}</span>
                <input type="range" min={-6} max={6} step={1} value={logQ} onChange={e => setLogQ(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Potencial de celda según ecuación de Nernst">
                <line x1={padL} y1={sy(0)} x2={w - padR} y2={sy(0)} stroke="#94a3b8" strokeDasharray="4 3" />
                <line x1={sx(-6)} y1={sy(eLeft)} x2={sx(6)} y2={sy(eRight)} stroke="#0e9aa7" strokeWidth="2.4" />
                <circle cx={sx(logQ)} cy={sy(res.eV)} r="4.8" fill="#08203e" />
                <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="10" fill="#355070">log₁₀(Q) · Pendiente: −{res.slopeMv.toFixed(1)} mV/década</text>
              </svg>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>E celda:</strong> {res.eV.toFixed(3)} V</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>ΔG = −nFE:</strong> {res.deltaGKj.toFixed(1)} kJ/mol</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>log₁₀(K):</strong> {res.log10K.toFixed(1)}</div>
              <div className={`rounded-lg border p-2 font-bold ${res.spontaneous ? 'border-emerald-300 bg-emerald-50 text-emerald-900' : 'border-rose-300 bg-rose-50 text-rose-900'}`}>
                {res.spontaneous ? 'Espontánea (E > 0)' : 'No espontánea'}
              </div>
            </div>
          </div>
        );
      })()}

      {model === 'arrhenius_plot' && (() => {
        const res = computeArrhenius(eaKj, lnA, aTempC);
        const w = 360;
        const h = 150;
        const padL = 42;
        const padR = 14;
        const padT = 12;
        const padB = 26;
        const xMin = 2.8; // 1000/T (~84°C)
        const xMax = 3.6; // 1000/T (~5°C)
        const pts = Array.from({ length: 17 }, (_, i) => {
          const tC = 5 + i * 5;
          const pt = computeArrhenius(eaKj, lnA, tC);
          return { x: 1000 / pt.tempK, y: pt.lnK };
        });
        const yMin = Math.min(...pts.map(p => p.y)) - 0.8;
        const yMax = Math.max(...pts.map(p => p.y)) + 0.8;
        const sx = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * (w - padL - padR);
        const sy = (y: number) => h - padB - ((y - yMin) / Math.max(1, yMax - yMin)) * (h - padT - padB);
        const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join(' ');

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label className="space-y-1 block">
                <span className="font-semibold">E_a: {eaKj} kJ/mol</span>
                <input type="range" min={30} max={120} step={5} value={eaKj} onChange={e => setEaKj(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">ln A: {lnA} (s⁻¹)</span>
                <input type="range" min={10} max={28} step={1} value={lnA} onChange={e => setLnA(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">T: {aTempC} °C ({(aTempC + 273.15).toFixed(1)} K)</span>
                <input type="range" min={5} max={80} step={5} value={aTempC} onChange={e => setATempC(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Gráfico de Arrhenius ln k frente a 1000/T">
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <path d={linePath} fill="none" stroke="#0e9aa7" strokeWidth="2.4" />
                <circle cx={sx(1000 / res.tempK)} cy={sy(res.lnK)} r="4.8" fill="#08203e" />
                <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="10" fill="#355070">1000 / T (K⁻¹) · Pendiente: −E_a/(1000·R) = {res.slopeVs1000T.toFixed(2)}</text>
              </svg>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>k(T):</strong> {res.k.toExponential(2)} s⁻¹</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>Factor Q₁₀ (+10 °C):</strong> {res.q10.toFixed(2)}×</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>t₉₀ est. (orden 1):</strong> {res.t90Hours >= 24 ? `${(res.t90Hours / 24).toFixed(1)} días` : `${res.t90Hours.toFixed(1)} h`}</div>
            </div>
          </div>
        );
      })()}

      {model === 'fick_diffusion_profile' && (() => {
        const res = computeFickProfile(dVal, tSec, c0);
        const w = 360;
        const h = 150;
        const padL = 38;
        const padR = 14;
        const padT = 12;
        const padB = 26;
        const sx = (xMm: number) => padL + (xMm / 0.5) * (w - padL - padR);
        const sy = (c: number) => h - padB - (c / Math.max(1, c0 * 1.08)) * (h - padT - padB);
        const path = res.samples.map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.xMm).toFixed(1)},${sy(p.c).toFixed(1)}`).join(' ');

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label className="space-y-1 block">
                <span className="font-semibold">D: {dVal.toFixed(1)} × 10⁻¹⁰ m²/s</span>
                <input type="range" min={0.5} max={5.0} step={0.5} value={dVal} onChange={e => setDVal(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Tiempo t: {tSec} s</span>
                <input type="range" min={10} max={300} step={10} value={tSec} onChange={e => setTSec(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">C₀: {c0.toFixed(1)} mol/m³</span>
                <input type="range" min={1} max={10} step={1} value={c0} onChange={e => setC0(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Perfil de difusión según ley de Fick">
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <path d={path} fill="none" stroke="#0e9aa7" strokeWidth="2.4" />
                {res.diffLengthMm <= 0.5 && (
                  <line x1={sx(res.diffLengthMm)} y1={padT} x2={sx(res.diffLengthMm)} y2={h - padB} stroke="#b45309" strokeDasharray="3 3" />
                )}
                <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="10" fill="#355070">Distancia x (mm) · Línea ámbar: √(2Dt)</text>
              </svg>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>Longitud √(2Dt):</strong> {res.diffLengthMm.toFixed(3)} mm</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>Flujo estacionario ref. (L=0,2 mm):</strong> {res.steadyFlux.toExponential(2)} mol/(m²·s)</div>
            </div>
          </div>
        );
      })()}

      <p className="text-xs italic text-[#475569]">{meta.note}</p>
    </section>
  );
}
