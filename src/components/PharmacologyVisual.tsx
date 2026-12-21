import React, { useState } from 'react';
import {
  PD_MODE_INFO,
  PHARM_VISUAL_META,
  PK_SCENARIOS,
  computeAccumulationModel,
  computeAntagonismCurve,
  computeBatemanModel,
  computeHillEffect,
  computeOneCompartmentIV,
  computePEC50,
  evaluatePkScenario,
  type PdModelMode,
  type PharmacologyVisualKey,
} from '../data/curriculum/pharmacologyVisuals';

function fmt(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return '—';
  return value.toFixed(digits);
}

export function PharmacologyVisual({ model }: { model: PharmacologyVisualKey }) {
  const meta = PHARM_VISUAL_META[model];

  // 1. One-compartment IV state
  const [ivDose, setIvDose] = useState(200);
  const [vd, setVd] = useState(40);
  const [cl, setCl] = useState(4);
  const [semiLog, setSemiLog] = useState(false);

  // 2. Bioavailability & AUC state
  const [evDose, setEvDose] = useState(400);
  const [bioF, setBioF] = useState(0.5);
  const [ka, setKa] = useState(1.2);

  // 3. Accumulation & steady state
  const [accDose, setAccDose] = useState(200);
  const [tHalfInput, setTHalfInput] = useState(8);
  const [tau, setTau] = useState(8);

  // 4. Hill EC50 / Emax state
  const [eMax, setEMax] = useState(100);
  const [ec50, setEc50] = useState(10);
  const [hillN, setHillN] = useState(1);
  const [showRef, setShowRef] = useState(true);

  // 5. Agonism / Antagonism comparator
  const [pdMode, setPdMode] = useState<PdModelMode>('competitive');
  const [inhibRatio, setInhibRatio] = useState(3);

  // 6. PK variability & interactions scenario
  const [scenarioId, setScenarioId] = useState<string>('baseline');

  return (
    <section
      aria-label={meta.title}
      className="rounded-2xl border border-[#7cd0db] bg-[#f8fafc] p-4 sm:p-5 space-y-4"
    >
      <header className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
          Simulador interactivo · Farmacología general (datos simulados)
        </p>
        <h5 className="text-base sm:text-lg font-bold text-[#08203e]">{meta.title}</h5>
        <p className="text-xs sm:text-sm text-[#355070]">{meta.subtitle}</p>
      </header>

      {/* 1. One-compartment IV */}
      {model === 'pk_one_compartment' && (() => {
        const res = computeOneCompartmentIV(ivDose, vd, cl);
        const tMaxPlot = Math.min(72, Math.max(24, Math.ceil(res.tHalf * 5)));
        const w = 440;
        const h = 190;
        const padL = 48;
        const padR = 16;
        const padT = 16;
        const padB = 30;
        const sx = (t: number) => padL + (t / tMaxPlot) * (w - padL - padR);
        const minLog = Math.max(0.05, res.c0 * 0.01);
        const sy = (c: number) => {
          if (semiLog) {
            const safeC = Math.max(minLog, c);
            const frac = (Math.log10(safeC) - Math.log10(minLog)) / (Math.log10(Math.max(minLog * 10, res.c0)) - Math.log10(minLog));
            return h - padB - Math.min(1, Math.max(0, frac)) * (h - padT - padB);
          }
          return h - padB - (c / Math.max(1e-6, res.c0)) * (h - padT - padB);
        };
        const pts: string[] = [];
        for (let i = 0; i <= 60; i++) {
          const t = (i / 60) * tMaxPlot;
          pts.push(`${sx(t).toFixed(1)},${sy(res.concAt(t)).toFixed(1)}`);
        }
        const halfMarks = [1, 2, 3].filter(n => n * res.tHalf <= tMaxPlot);

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label htmlFor="pk-dose" className="space-y-1">
                <span className="font-semibold text-[#08203e]">Dosis IV: {ivDose} mg</span>
                <input id="pk-dose" type="range" min={50} max={1000} step={50} value={ivDose} onChange={e => setIvDose(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label htmlFor="pk-vd" className="space-y-1">
                <span className="font-semibold text-[#08203e]">V_d: {vd} L</span>
                <input id="pk-vd" type="range" min={10} max={120} step={5} value={vd} onChange={e => setVd(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label htmlFor="pk-cl" className="space-y-1">
                <span className="font-semibold text-[#08203e]">CL: {cl} L/h</span>
                <input id="pk-cl" type="range" min={1} max={20} step={0.5} value={cl} onChange={e => setCl(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setSemiLog(false)} className={`rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${!semiLog ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-[#08203e] border-slate-300'}`}>
                Escala lineal
              </button>
              <button type="button" onClick={() => setSemiLog(true)} className={`rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${semiLog ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-[#08203e] border-slate-300'}`}>
                Escala semilogarítmica
              </button>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto max-w-[540px] mx-auto" role="img" aria-label="Curva concentración-tiempo monocompartimental IV">
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#94a3b8" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#94a3b8" strokeWidth="1.2" />
                {halfMarks.map(n => {
                  const tx = sx(n * res.tHalf);
                  const cy = sy(res.concAt(n * res.tHalf));
                  return (
                    <g key={n}>
                      <line x1={tx} y1={cy} x2={tx} y2={h - padB} stroke="#cbd5e1" strokeDasharray="3 3" />
                      <circle cx={tx} cy={cy} r="3.5" fill="#0e9aa7" />
                      <text x={tx} y={h - padB + 12} textAnchor="middle" fontSize="9" fill="#475569">{n}t½</text>
                    </g>
                  );
                })}
                <polyline points={pts.join(' ')} fill="none" stroke="#0f766e" strokeWidth="2.4" />
                <text x={padL - 6} y={padT + 4} textAnchor="end" fontSize="9" fill="#475569">{fmt(res.c0, 1)}</text>
                <text x={padL - 6} y={h - padB} textAnchor="end" fontSize="9" fill="#475569">{semiLog ? fmt(minLog, 2) : '0'}</text>
                <text x={w - padR} y={h - 6} textAnchor="end" fontSize="9" fill="#475569">Tiempo (h, máx {tMaxPlot})</text>
                <text x={12} y={padT + 14} fontSize="9" fill="#475569" transform={`rotate(-90 12 ${h / 2})`} textAnchor="middle">mg/L</text>
              </svg>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">C₀ inicial</strong>{fmt(res.c0, 2)} mg/L</div>
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">k_e</strong>{fmt(res.ke, 3)} h⁻¹</div>
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">Vida media (t½)</strong>{fmt(res.tHalf, 2)} h</div>
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">AUC₀₋∞</strong>{fmt(res.aucInf, 1)} mg·h/L</div>
            </div>
          </div>
        );
      })()}

      {/* 2. Bioavailability & AUC */}
      {model === 'bioavailability_auc' && (() => {
        const res = computeBatemanModel({ ivDoseMg: 200, evDoseMg: evDose, F: bioF, ka, vdL: 40, clLh: 4 });
        const tMaxPlot = 24;
        const maxY = Math.max(res.concIV(0), res.cMax, 1) * 1.1;
        const w = 440;
        const h = 190;
        const padL = 46;
        const padR = 16;
        const padT = 16;
        const padB = 30;
        const sx = (t: number) => padL + (t / tMaxPlot) * (w - padL - padR);
        const sy = (c: number) => h - padB - (c / maxY) * (h - padT - padB);
        const ivPts: string[] = [];
        const evPts: string[] = [];
        for (let i = 0; i <= 60; i++) {
          const t = (i / 60) * tMaxPlot;
          ivPts.push(`${sx(t).toFixed(1)},${sy(res.concIV(t)).toFixed(1)}`);
          evPts.push(`${sx(t).toFixed(1)},${sy(res.concEV(t)).toFixed(1)}`);
        }
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label htmlFor="f-evdose" className="space-y-1">
                <span className="font-semibold text-[#08203e]">Dosis extravascular: {evDose} mg</span>
                <input id="f-evdose" type="range" min={100} max={800} step={50} value={evDose} onChange={e => setEvDose(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label htmlFor="f-val" className="space-y-1">
                <span className="font-semibold text-[#08203e]">Biodisponibilidad (F): {fmt(bioF * 100, 0)} %</span>
                <input id="f-val" type="range" min={0.1} max={1.0} step={0.05} value={bioF} onChange={e => setBioF(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label htmlFor="f-ka" className="space-y-1">
                <span className="font-semibold text-[#08203e]">Constante k_a: {fmt(ka, 2)} h⁻¹</span>
                <input id="f-ka" type="range" min={0.2} max={3.0} step={0.1} value={ka} onChange={e => setKa(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto max-w-[540px] mx-auto" role="img" aria-label="Comparación de curvas IV y extravascular para biodisponibilidad">
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#94a3b8" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#94a3b8" strokeWidth="1.2" />
                <polyline points={ivPts.join(' ')} fill="none" stroke="#1e293b" strokeWidth="2" strokeDasharray="5 4" />
                <polyline points={evPts.join(' ')} fill="none" stroke="#0f766e" strokeWidth="2.5" />
                <text x={w - padR} y={padT + 10} textAnchor="end" fontSize="9" fill="#1e293b">-- IV ref. (200 mg)</text>
                <text x={w - padR} y={padT + 22} textAnchor="end" fontSize="9" fill="#0f766e">— Extravascular ({evDose} mg)</text>
                <text x={padL - 5} y={padT + 4} textAnchor="end" fontSize="9" fill="#475569">{fmt(maxY, 1)}</text>
                <text x={w - padR} y={h - 6} textAnchor="end" fontSize="9" fill="#475569">Tiempo (0–24 h)</text>
              </svg>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">AUC IV (200 mg)</strong>{fmt(res.aucIV, 1)} mg·h/L</div>
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">AUC EV ({evDose} mg)</strong>{fmt(res.aucEV, 1)} mg·h/L</div>
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">C_max / t_max</strong>{fmt(res.cMax, 2)} mg/L · {fmt(res.tMax, 2)} h</div>
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">F recalculada</strong>{fmt(res.fRecovered * 100, 1)} %</div>
            </div>
          </div>
        );
      })()}

      {/* 3. Accumulation & steady state */}
      {model === 'accumulation_steady_state' && (() => {
        const res = computeAccumulationModel(accDose, tHalfInput, tau, 40);
        const dosesShown = 8;
        const tEnd = tau * dosesShown;
        const maxY = Math.max(res.cssMax * 1.15, 1);
        const w = 440;
        const h = 190;
        const padL = 46;
        const padR = 16;
        const padT = 16;
        const padB = 30;
        const sx = (t: number) => padL + (t / tEnd) * (w - padL - padR);
        const sy = (c: number) => h - padB - (c / maxY) * (h - padT - padB);
        const pts: string[] = [];
        for (let d = 0; d < dosesShown; d++) {
          const t0 = d * tau;
          for (let j = 0; j <= 12; j++) {
            const t = t0 + (j / 12) * tau * 0.999;
            pts.push(`${sx(t).toFixed(1)},${sy(res.concAt(t)).toFixed(1)}`);
          }
        }
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label htmlFor="acc-dose" className="space-y-1">
                <span className="font-semibold text-[#08203e]">Dosis por toma: {accDose} mg</span>
                <input id="acc-dose" type="range" min={100} max={600} step={50} value={accDose} onChange={e => setAccDose(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label htmlFor="acc-thalf" className="space-y-1">
                <span className="font-semibold text-[#08203e]">Vida media (t½): {tHalfInput} h</span>
                <input id="acc-thalf" type="range" min={2} max={24} step={1} value={tHalfInput} onChange={e => setTHalfInput(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label htmlFor="acc-tau" className="space-y-1">
                <span className="font-semibold text-[#08203e]">Intervalo (τ): {tau} h</span>
                <input id="acc-tau" type="range" min={4} max={24} step={2} value={tau} onChange={e => setTau(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto max-w-[540px] mx-auto" role="img" aria-label="Acumulación plasmática en dosis múltiples">
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#94a3b8" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#94a3b8" strokeWidth="1.2" />
                <line x1={padL} y1={sy(res.cssAvg)} x2={w - padR} y2={sy(res.cssAvg)} stroke="#0e9aa7" strokeDasharray="4 4" strokeWidth="1.2" />
                <polyline points={pts.join(' ')} fill="none" stroke="#0f766e" strokeWidth="2.1" />
                <text x={w - padR} y={sy(res.cssAvg) - 4} textAnchor="end" fontSize="9" fill="#0e9aa7">C_ss,avg = {fmt(res.cssAvg, 2)} mg/L</text>
                <text x={padL - 5} y={padT + 4} textAnchor="end" fontSize="9" fill="#475569">{fmt(maxY, 1)}</text>
                <text x={w - padR} y={h - 6} textAnchor="end" fontSize="9" fill="#475569">8 dosis (0–{tEnd} h)</text>
              </svg>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">Índice R_ac</strong>{fmt(res.rAc, 2)}×</div>
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">C_ss,max / C_ss,min</strong>{fmt(res.cssMax, 2)} / {fmt(res.cssMin, 2)} mg/L</div>
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">Tiempo ~97 % SS (5t½)</strong>{fmt(res.time97SS, 0)} h</div>
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">% SS en dosis 3</strong>{fmt(res.fractionSSAfterDoses(3) * 100, 1)} %</div>
            </div>
          </div>
        );
      })()}

      {/* 4. Hill EC50 / Emax */}
      {model === 'concentration_response_ec50' && (() => {
        const w = 440;
        const h = 190;
        const padL = 44;
        const padR = 16;
        const padT = 16;
        const padB = 30;
        const logMin = -2; // 0.01 nM
        const logMax = 3; // 1000 nM
        const sx = (logC: number) => padL + ((logC - logMin) / (logMax - logMin)) * (w - padL - padR);
        const sy = (eff: number) => h - padB - (eff / 100) * (h - padT - padB);
        const mainPts: string[] = [];
        const refPts: string[] = [];
        for (let i = 0; i <= 60; i++) {
          const logC = logMin + (i / 60) * (logMax - logMin);
          const c = Math.pow(10, logC);
          mainPts.push(`${sx(logC).toFixed(1)},${sy(computeHillEffect(c, eMax, ec50, hillN)).toFixed(1)}`);
          refPts.push(`${sx(logC).toFixed(1)},${sy(computeHillEffect(c, 100, 10, 1)).toFixed(1)}`);
        }
        const ec50X = sx(Math.log10(ec50));
        const ec50Y = sy(eMax / 2);

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label htmlFor="hill-emax" className="space-y-1">
                <span className="font-semibold text-[#08203e]">E_max: {eMax} %</span>
                <input id="hill-emax" type="range" min={20} max={100} step={5} value={eMax} onChange={e => setEMax(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label htmlFor="hill-ec50" className="space-y-1">
                <span className="font-semibold text-[#08203e]">EC₅₀: {ec50} nM</span>
                <input id="hill-ec50" type="range" min={1} max={100} step={1} value={ec50} onChange={e => setEc50(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label htmlFor="hill-n" className="space-y-1">
                <span className="font-semibold text-[#08203e]">Pendiente Hill (n): {fmt(hillN, 1)}</span>
                <input id="hill-n" type="range" min={0.5} max={3.0} step={0.1} value={hillN} onChange={e => setHillN(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <label className="inline-flex items-center gap-2 text-xs text-[#08203e] cursor-pointer">
              <input type="checkbox" checked={showRef} onChange={e => setShowRef(e.target.checked)} className="accent-teal-700" />
              Mostrar fármaco de referencia (E_max = 100 %, EC₅₀ = 10 nM, n = 1)
            </label>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto max-w-[540px] mx-auto" role="img" aria-label="Curva concentración-respuesta modelo de Hill">
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#94a3b8" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#94a3b8" strokeWidth="1.2" />
                {showRef && <polyline points={refPts.join(' ')} fill="none" stroke="#64748b" strokeWidth="1.8" strokeDasharray="5 4" />}
                <polyline points={mainPts.join(' ')} fill="none" stroke="#0f766e" strokeWidth="2.5" />
                <circle cx={ec50X} cy={ec50Y} r="4" fill="#0e9aa7" />
                <line x1={padL} y1={ec50Y} x2={ec50X} y2={ec50Y} stroke="#cbd5e1" strokeDasharray="3 3" />
                <line x1={ec50X} y1={ec50Y} x2={ec50X} y2={h - padB} stroke="#cbd5e1" strokeDasharray="3 3" />
                {[-2, -1, 0, 1, 2, 3].map(lg => (
                  <text key={lg} x={sx(lg)} y={h - padB + 12} textAnchor="middle" fontSize="9" fill="#475569">
                    {lg < 0 ? Math.pow(10, lg).toString() : String(Math.pow(10, lg))}
                  </text>
                ))}
                <text x={padL - 5} y={padT + 4} textAnchor="end" fontSize="9" fill="#475569">100%</text>
                <text x={padL - 5} y={sy(50) + 3} textAnchor="end" fontSize="9" fill="#475569">50%</text>
                <text x={w - padR} y={h - 5} textAnchor="end" fontSize="9" fill="#475569">Concentración (nM, log₁₀)</text>
              </svg>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">pEC₅₀ (-log₁₀ EC₅₀ M)</strong>{fmt(computePEC50(ec50), 2)}</div>
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">Efecto en C = EC₅₀</strong>{fmt(computeHillEffect(ec50, eMax, ec50, hillN), 1)} %</div>
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">Comparación potencia</strong>{ec50 < 10 ? 'Mayor potencia que ref.' : ec50 > 10 ? 'Menor potencia que ref.' : 'Igual potencia que ref.'}</div>
            </div>
          </div>
        );
      })()}

      {/* 5. Agonism / Antagonism comparator */}
      {model === 'agonism_antagonism_compare' && (() => {
        const info = PD_MODE_INFO[pdMode];
        const w = 440;
        const h = 190;
        const padL = 44;
        const padR = 16;
        const padT = 16;
        const padB = 30;
        const logMin = -1;
        const logMax = 4;
        const sx = (logC: number) => padL + ((logC - logMin) / (logMax - logMin)) * (w - padL - padR);
        const sy = (eff: number) => h - padB - (eff / 100) * (h - padT - padB);
        const basePts: string[] = [];
        const modPts: string[] = [];
        for (let i = 0; i <= 60; i++) {
          const c = Math.pow(10, logMin + (i / 60) * (logMax - logMin));
          basePts.push(`${sx(Math.log10(c)).toFixed(1)},${sy(computeHillEffect(c, 100, 10, 1)).toFixed(1)}`);
          modPts.push(`${sx(Math.log10(c)).toFixed(1)},${sy(computeAntagonismCurve({ mode: pdMode, concNm: c, inhibitorRatio: inhibRatio }).effect).toFixed(1)}`);
        }
        const summaryPoint = computeAntagonismCurve({ mode: pdMode, concNm: 10, inhibitorRatio: inhibRatio });
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {(['competitive', 'noncompetitive', 'partial_agonist'] as PdModelMode[]).map(m => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPdMode(m)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    pdMode === m
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-300 bg-white text-[#08203e] hover:bg-teal-50'
                  }`}
                >
                  {PD_MODE_INFO[m].label}
                </button>
              ))}
            </div>
            <label htmlFor="pd-ratio" className="block text-xs space-y-1 max-w-xs">
              <span className="font-semibold text-[#08203e]">Razón [modulador]/K_i: {inhibRatio}</span>
              <input id="pd-ratio" type="range" min={0} max={10} step={0.5} value={inhibRatio} onChange={e => setInhibRatio(Number(e.target.value))} className="w-full accent-teal-700" />
            </label>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto max-w-[540px] mx-auto" role="img" aria-label="Comparador de agonismo y antagonismo">
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#94a3b8" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#94a3b8" strokeWidth="1.2" />
                <polyline points={basePts.join(' ')} fill="none" stroke="#1e293b" strokeWidth="2" strokeDasharray="5 4" />
                <polyline points={modPts.join(' ')} fill="none" stroke="#0f766e" strokeWidth="2.5" />
                <text x={w - padR} y={padT + 10} textAnchor="end" fontSize="9" fill="#1e293b">-- Agonista solo (EC₅₀=10 nM)</text>
                <text x={w - padR} y={padT + 22} textAnchor="end" fontSize="9" fill="#0f766e">— Con modulador ([I]/K_i={inhibRatio})</text>
                <text x={padL - 5} y={padT + 4} textAnchor="end" fontSize="9" fill="#475569">100%</text>
                <text x={w - padR} y={h - 5} textAnchor="end" fontSize="9" fill="#475569">Agonista (nM, 0,1–10.000)</text>
              </svg>
            </div>
            <div className="rounded-xl border border-teal-200 bg-white p-3 space-y-1.5 text-xs text-[#1f3652]">
              <p><strong>Ecuación:</strong> {info.equation}</p>
              <p>{info.description}</p>
              <p><strong>Parámetros aparentes:</strong> E_max,ap = {fmt(summaryPoint.eMaxApp, 1)} % · EC₅₀,ap = {fmt(summaryPoint.ec50App, 1)} nM · Efecto en [A]=10 nM: {fmt(summaryPoint.effect, 1)} %.</p>
            </div>
          </div>
        );
      })()}

      {/* 6. PK variability & interaction scenarios */}
      {model === 'pk_variability_interactions' && (() => {
        const sc = PK_SCENARIOS.find(s => s.id === scenarioId) ?? PK_SCENARIOS[0];
        const ev = evaluatePkScenario(sc);
        const w = 440;
        const h = 185;
        const padL = 46;
        const padR = 16;
        const padT = 16;
        const padB = 30;
        const tEnd = 48;
        const maxY = Math.max(ev.base.cssMax, ev.sim.cssMax, 3) * 1.15;
        const sx = (t: number) => padL + (t / tEnd) * (w - padL - padR);
        const sy = (c: number) => h - padB - (c / maxY) * (h - padT - padB);
        const bPts: string[] = [];
        const sPts: string[] = [];
        for (let d = 0; d < 4; d++) {
          const t0 = d * 12;
          for (let j = 0; j <= 12; j++) {
            const t = t0 + (j / 12) * 11.99;
            bPts.push(`${sx(t).toFixed(1)},${sy(ev.base.concAt(t)).toFixed(1)}`);
            sPts.push(`${sx(t).toFixed(1)},${sy(ev.sim.concAt(t)).toFixed(1)}`);
          }
        }
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {PK_SCENARIOS.map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScenarioId(item.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    item.id === sc.id
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-300 bg-white text-[#08203e] hover:bg-teal-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto max-w-[540px] mx-auto" role="img" aria-label="Comparación de escenarios farmacocinéticos simulados">
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#94a3b8" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#94a3b8" strokeWidth="1.2" />
                <polyline points={bPts.join(' ')} fill="none" stroke="#64748b" strokeWidth="1.8" strokeDasharray="5 4" />
                <polyline points={sPts.join(' ')} fill="none" stroke="#0f766e" strokeWidth="2.4" />
                <text x={w - padR} y={padT + 10} textAnchor="end" fontSize="9" fill="#64748b">-- Referencia basal</text>
                <text x={w - padR} y={padT + 22} textAnchor="end" fontSize="9" fill="#0f766e">— {sc.label}</text>
                <text x={w - padR} y={h - 6} textAnchor="end" fontSize="9" fill="#475569">4 dosis cada 12 h (0–48 h)</text>
              </svg>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">CL simulado</strong>{fmt(ev.cl, 2)} L/h (base 5,0)</div>
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">t½ simulada</strong>{fmt(ev.tHalf, 2)} h (base {fmt(ev.base.cl > 0 ? (Math.LN2 * 40) / 5 : 0, 2)})</div>
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">AUC₀₋∞ / razón</strong>{fmt(ev.simAuc, 1)} mg·h/L ({fmt(ev.aucRatio, 2)}×)</div>
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">C_ss,avg</strong>{fmt(ev.sim.cssAvg, 2)} mg/L</div>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
              <strong>{sc.riskTag}:</strong> {sc.summary}
            </div>
          </div>
        );
      })()}

      <p className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] leading-relaxed text-[#475569]">
        {meta.disclaimer}
      </p>
    </section>
  );
}
