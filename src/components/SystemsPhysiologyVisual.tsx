import React, { useState } from 'react';
import {
  ENDOCRINE_STATES,
  RAAS_SCENARIOS,
  SYS_PHYSIO_META,
  computeGlucoseCurve,
  computeHemodynamics,
  computeRenalBalance,
  computeVentilation,
  type SystemsPhysioVisualKey,
} from '../data/curriculum/systemsPhysiologyVisuals';

export function SystemsPhysiologyVisual({ model }: { model: SystemsPhysioVisualKey }) {
  const meta = SYS_PHYSIO_META[model];

  // Hemodynamics
  const [hr, setHr] = useState(72);
  const [edv, setEdv] = useState(120);
  const [esv, setEsv] = useState(50);
  const [svr, setSvr] = useState(18);

  // Ventilation
  const [rr, setRr] = useState(14);
  const [vt, setVt] = useState(500);
  const [paco2, setPaco2] = useState(40);

  // Renal
  const [pGc, setPGc] = useState(55);
  const [piGc, setPiGc] = useState(30);
  const [uConc, setUConc] = useState(100);
  const [vFlow, setVFlow] = useState(1.0);

  // RAAS & Endocrine
  const [raasId, setRaasId] = useState<string>('normal');
  const [endoId, setEndoId] = useState<string>('normal');

  // Glucose curve
  const [glProfile, setGlProfile] = useState<'normal' | 'resistance' | 'fasting'>('normal');
  const [glLoad, setGlLoad] = useState<'low' | 'mid' | 'high'>('mid');

  return (
    <section className="rounded-2xl border border-[#7cd0db] bg-[#f8fafc] p-4 sm:p-5 space-y-4">
      <header className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
          Diagrama interactivo de fisiología de sistemas
        </p>
        <h5 className="text-base sm:text-lg font-bold text-[#08203e]">{meta.title}</h5>
        <p className="text-xs sm:text-sm text-[#355070]">{meta.subtitle}</p>
      </header>

      {model === 'cardiac_output_hemodynamics' && (() => {
        const res = computeHemodynamics(hr, edv, esv, svr);
        // Schematic ventricular volume curve (0..800 ms)
        const w = 360;
        const h = 135;
        const padL = 38;
        const padR = 14;
        const padT = 14;
        const padB = 26;
        const sy = (v: number) => h - padB - ((v - 20) / 150) * (h - padT - padB);
        const volPts = `M${padL},${sy(res.edvMl).toFixed(1)} L${padL + 38},${sy(res.edvMl).toFixed(1)} L${padL + 110},${sy(res.esvMl).toFixed(1)} L${padL + 150},${sy(res.esvMl).toFixed(1)} L${padL + 225},${sy(res.edvMl * 0.9).toFixed(1)} L${padL + 295},${sy(res.edvMl).toFixed(1)}`;

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <label className="space-y-1 block">
                <span className="font-semibold">FC: {hr} lpm</span>
                <input type="range" min={45} max={160} step={1} value={hr} onChange={e => setHr(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">VFD: {edv} mL</span>
                <input type="range" min={80} max={160} step={5} value={edv} onChange={e => setEdv(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">VFS: {esv} mL</span>
                <input type="range" min={25} max={90} step={5} value={esv} onChange={e => setEsv(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">RVS: {svr} URP</span>
                <input type="range" min={10} max={30} step={1} value={svr} onChange={e => setSvr(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Curva conceptual de volumen ventricular durante el ciclo cardíaco">
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <path d={volPts} fill="none" stroke="#0e9aa7" strokeWidth="2.5" />
                <text x={padL + 16} y={sy(res.edvMl) - 4} fontSize="9" fill="#08203e">Cont. isov.</text>
                <text x={padL + 75} y={sy(res.esvMl) + 12} fontSize="9" fill="#08203e">Eyección → Relaj.</text>
                <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="10" fill="#355070">Ciclo cardíaco (esquema de volumen ventricular izquierdo)</text>
              </svg>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>VS:</strong> {res.svMl.toFixed(0)} mL</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>FE:</strong> {res.efPct.toFixed(1)}%</div>
              <div className="rounded-lg border border-teal-200 bg-teal-50 p-2"><strong>GC:</strong> {res.coLMin.toFixed(2)} L/min</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>PAM est.:</strong> {res.mapMmHg.toFixed(0)} mmHg</div>
            </div>
            <p className="text-xs font-medium text-[#1f3652]">{res.summary}</p>
          </div>
        );
      })()}

      {model === 'pulmonary_ventilation_vq' && (() => {
        const res = computeVentilation(rr, vt, 150, paco2);
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label className="space-y-1 block">
                <span className="font-semibold">FR: {rr} resp/min</span>
                <input type="range" min={6} max={32} step={1} value={rr} onChange={e => setRr(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">Volumen corriente V_T: {vt} mL</span>
                <input type="range" min={250} max={900} step={25} value={vt} onChange={e => setVt(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">P_aCO₂: {paco2} mmHg</span>
                <input type="range" min={25} max={70} step={1} value={paco2} onChange={e => setPaco2(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <svg viewBox="0 0 360 92" className="w-full h-auto" role="img" aria-label="Comparación entre ventilación minuto y ventilación alveolar">
                <text x="8" y="26" fontSize="11" fontWeight="600" fill="#355070">V_E total</text>
                <rect x="92" y="13" width={Math.min(220, res.veLMin * 14)} height="18" rx="4" fill="#64748b" />
                <text x={98 + Math.min(220, res.veLMin * 14)} y="26" fontSize="10.5" fontWeight="700" fill="#08203e">{res.veLMin.toFixed(2)} L/min</text>

                <text x="8" y="56" fontSize="11" fontWeight="600" fill="#0e9aa7">V_A alveolar</text>
                <rect x="92" y="43" width={Math.min(220, res.vaLMin * 14)} height="18" rx="4" fill="#0e9aa7" />
                <text x={98 + Math.min(220, res.vaLMin * 14)} y="56" fontSize="10.5" fontWeight="700" fill="#0f766e">{res.vaLMin.toFixed(2)} L/min</text>

                <text x="180" y="83" textAnchor="middle" fontSize="10" fill="#475569">Espacio muerto fijo V_D = 150 mL · Eficiencia alveolar: {res.effPct.toFixed(1)}%</text>
              </svg>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>V_E:</strong> {res.veLMin.toFixed(2)} L/min</div>
              <div className="rounded-lg border border-teal-200 bg-teal-50 p-2"><strong>V_A:</strong> {res.vaLMin.toFixed(2)} L/min</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>P_AO₂ est.:</strong> {res.pAO2.toFixed(1)} mmHg</div>
            </div>
          </div>
        );
      })()}

      {model === 'renal_gfr_clearance' && (() => {
        const res = computeRenalBalance(pGc, piGc, 15, 12.5, uConc, 1.0, vFlow);
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <label className="space-y-1 block">
                <span className="font-semibold">P_CG: {pGc} mmHg</span>
                <input type="range" min={35} max={70} step={1} value={pGc} onChange={e => setPGc(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">π_CG: {piGc} mmHg</span>
                <input type="range" min={20} max={40} step={1} value={piGc} onChange={e => setPiGc(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">U (orina): {uConc} mg/dL</span>
                <input type="range" min={20} max={200} step={5} value={uConc} onChange={e => setUConc(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="space-y-1 block">
                <span className="font-semibold">V̇ orina: {vFlow.toFixed(1)} mL/min</span>
                <input type="range" min={0.4} max={2.5} step={0.1} value={vFlow} onChange={e => setVFlow(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>PNF:</strong> {res.nfpMmHg.toFixed(1)} mmHg</div>
              <div className="rounded-lg border border-teal-200 bg-teal-50 p-2"><strong>TFG est.:</strong> {res.gfrMlMin.toFixed(1)} mL/min</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>Cl = U·V̇/P:</strong> {res.clearanceMlMin.toFixed(1)} mL/min</div>
            </div>
            <p className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm text-[#1f3652]">
              <strong>Manejo tubular inferido (P = 1,0 mg/dL):</strong> {res.handling}.
            </p>
          </div>
        );
      })()}

      {model === 'raas_feedback_axis' && (() => {
        const sc = RAAS_SCENARIOS.find(s => s.id === raasId) ?? RAAS_SCENARIOS[0];
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {RAAS_SCENARIOS.map(s => (
                <button key={s.id} type="button" onClick={() => setRaasId(s.id)} className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${raasId === s.id ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e] hover:bg-teal-50'}`}>
                  {s.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2.5"><strong>Renina:</strong> {sc.renin}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2.5"><strong>Angiotensina II:</strong> {sc.angII}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2.5"><strong>Aldosterona:</strong> {sc.aldosterone}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2.5"><strong>ADH:</strong> {sc.adh}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2.5"><strong>Excreción Na⁺/agua:</strong> {sc.naExcretion}</div>
              <div className="rounded-lg border border-teal-200 bg-teal-50 p-2.5"><strong>Efecto PA:</strong> {sc.bpEffect}</div>
            </div>
            <p className="text-xs sm:text-sm text-[#1f3652]">{sc.note}</p>
          </div>
        );
      })()}

      {model === 'endocrine_feedback_loop' && (() => {
        const st = ENDOCRINE_STATES.find(s => s.id === endoId) ?? ENDOCRINE_STATES[0];
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {ENDOCRINE_STATES.map(s => (
                <button key={s.id} type="button" onClick={() => setEndoId(s.id)} className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${endoId === s.id ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e] hover:bg-teal-50'}`}>
                  {s.label}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <svg viewBox="0 0 380 100" className="w-full h-auto" role="img" aria-label="Eje hipotálamo hipófisis glándula periférica">
                <rect x="10" y="24" width="104" height="44" rx="8" fill="#e0f2fe" stroke="#08203e" strokeWidth="1.5" />
                <text x="62" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#08203e">Hipotálamo</text>
                <text x="62" y="57" textAnchor="middle" fontSize="8.8" fill="#334155">{st.hypothalamus}</text>

                <line x1="114" y1="46" x2="138" y2="46" stroke="#0e9aa7" strokeWidth="2" />
                <rect x="138" y="24" width="104" height="44" rx="8" fill="#ccfbf1" stroke="#08203e" strokeWidth="1.5" />
                <text x="190" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#08203e">Adenohipófisis</text>
                <text x="190" y="57" textAnchor="middle" fontSize="8.8" fill="#334155">{st.pituitary}</text>

                <line x1="242" y1="46" x2="266" y2="46" stroke="#0e9aa7" strokeWidth="2" />
                <rect x="266" y="24" width="104" height="44" rx="8" fill="#fef3c7" stroke="#08203e" strokeWidth="1.5" />
                <text x="318" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#08203e">Glándula diana</text>
                <text x="318" y="57" textAnchor="middle" fontSize="8.8" fill="#334155">{st.gland}</text>

                <path d="M318,68 L318,86 L62,86 L62,68" fill="none" stroke="#be123c" strokeWidth="1.6" strokeDasharray="4 3" />
                <text x="190" y="96" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="#be123c">Retroalimentación negativa (−): {st.axisRole}</text>
              </svg>
            </div>
            <p className="text-xs sm:text-sm text-[#1f3652]">{st.explanation}</p>
          </div>
        );
      })()}

      {model === 'glucose_insulin_curve' && (() => {
        const res = computeGlucoseCurve(glProfile, glLoad);
        const w = 360;
        const h = 150;
        const padL = 40;
        const padR = 14;
        const padT = 14;
        const padB = 26;
        const sx = (t: number) => padL + (t / 180) * (w - padL - padR);
        const sy = (g: number) => h - padB - ((g - 60) / 190) * (h - padT - padB);
        const path = res.points.map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.t).toFixed(1)},${sy(Math.min(245, p.mgDl)).toFixed(1)}`).join(' ');

        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2 items-center text-xs">
              <button type="button" onClick={() => setGlProfile('normal')} className={`rounded-lg border px-2.5 py-1.5 font-semibold cursor-pointer ${glProfile === 'normal' ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-slate-300 bg-white'}`}>Respuesta fisiológica</button>
              <button type="button" onClick={() => setGlProfile('resistance')} className={`rounded-lg border px-2.5 py-1.5 font-semibold cursor-pointer ${glProfile === 'resistance' ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-slate-300 bg-white'}`}>Resistencia insulina</button>
              <button type="button" onClick={() => setGlProfile('fasting')} className={`rounded-lg border px-2.5 py-1.5 font-semibold cursor-pointer ${glProfile === 'fasting' ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-slate-300 bg-white'}`}>Ayuno prolongado</button>
              <select value={glLoad} onChange={e => setGlLoad(e.target.value as 'low' | 'mid' | 'high')} className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs">
                <option value="low">Carga baja</option>
                <option value="mid">Carga media</option>
                <option value="high">Carga alta</option>
              </select>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Curva conceptual de glucosa en el tiempo">
                <line x1={padL} y1={sy(100)} x2={w - padR} y2={sy(100)} stroke="#94a3b8" strokeDasharray="3 3" />
                <line x1={padL} y1={sy(140)} x2={w - padR} y2={sy(140)} stroke="#cbd5e1" strokeDasharray="3 3" />
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <path d={path} fill="none" stroke="#0e9aa7" strokeWidth="2.5" />
                <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="10" fill="#355070">Tiempo (min) · Referencia basal ~70–100 mg/dL</text>
                <text x="12" y={h / 2} textAnchor="middle" fontSize="10" fill="#355070" transform={`rotate(-90 12 ${h / 2})`}>mg/dL</text>
              </svg>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>Pico simulado:</strong> {res.peakMgDl.toFixed(0)} mg/dL</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>Valor a 180 min:</strong> {res.endMgDl.toFixed(0)} mg/dL</div>
            </div>
          </div>
        );
      })()}

      <p className="text-xs italic text-[#475569]">{meta.note}</p>
    </section>
  );
}
