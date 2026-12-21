import React, { useState } from 'react';
import {
  AMINO_ACIDS,
  ATP_BALANCE_MODELS,
  BIOCHEM_META,
  METABOLIC_STATES,
  PATHWAY_NODES,
  computeInhibition,
  computeMichaelisMenten,
  computeNetChargeAtPH,
  computeTitrationCurve,
  type BiochemVisualKey,
  type InhibitionType,
} from '../data/curriculum/biochemistryVisuals';

export function BiochemistryVisual({ model }: { model: BiochemVisualKey }) {
  const meta = BIOCHEM_META[model];

  // Titration state
  const [aaId, setAaId] = useState<string>('glycine');
  const [probePh, setProbePh] = useState(7.4);

  // Michaelis-Menten state
  const [vMax, setVMax] = useState(100);
  const [kM, setKM] = useState(8);
  const [sConc, setSConc] = useState(8);

  // Inhibition state
  const [inhType, setInhType] = useState<InhibitionType>('competitive');
  const [alpha, setAlpha] = useState(3.0);
  const [alphaPrime, setAlphaPrime] = useState(2.0);

  // ATP balance state
  const [atpId, setAtpId] = useState<string>('glucose_malate');

  // Pathway node state
  const [nodeId, setNodeId] = useState<string>('pfk1');

  // Fed/fasting state
  const [stateId, setStateId] = useState<string>('fed');

  return (
    <section className="rounded-2xl border border-[#7cd0db] bg-[#f8fafc] p-4 sm:p-5 space-y-4">
      <header className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
          Diagrama interactivo de bioquímica
        </p>
        <h5 className="text-base sm:text-lg font-bold text-[#08203e]">{meta.title}</h5>
        <p className="text-xs sm:text-sm text-[#355070]">{meta.subtitle}</p>
      </header>

      {model === 'amino_acid_titration' && (() => {
        const aa = AMINO_ACIDS.find(a => a.id === aaId) ?? AMINO_ACIDS[0];
        const curve = computeTitrationCurve(aa);
        const chargeNow = computeNetChargeAtPH(aa, probePh);
        const w = 360;
        const h = 155;
        const padL = 38;
        const padR = 14;
        const padT = 14;
        const padB = 26;
        const sx = (eq: number) => padL + (eq / curve.maxEq) * (w - padL - padR);
        const sy = (ph: number) => h - padB - ((ph - 0) / 14) * (h - padT - padB);
        const dPath = curve.samples
          .map((pt, i) => `${i === 0 ? 'M' : 'L'}${sx(pt.eqOH).toFixed(1)},${sy(pt.pH).toFixed(1)}`)
          .join(' ');
        const maxCh = aa.rType === 'basic' ? 2 : 1;
        const probeEq = maxCh - chargeNow;

        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {AMINO_ACIDS.map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAaId(item.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    aa.id === item.id
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-300 bg-white text-[#08203e] hover:bg-teal-50'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <label className="block text-xs space-y-1">
              <span className="font-semibold">pH de inspección: {probePh.toFixed(1)}</span>
              <input type="range" min={1.0} max={13.0} step={0.1} value={probePh} onChange={e => setProbePh(Number(e.target.value))} className="w-full accent-teal-700" />
            </label>
            <div className="rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label={`Curva de titulación de ${aa.name}`}>
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={padL} y1={sy(curve.pI)} x2={w - padR} y2={sy(curve.pI)} stroke="#0e9aa7" strokeDasharray="4 3" strokeWidth="1.2" />
                <path d={dPath} fill="none" stroke="#08203e" strokeWidth="2.4" />
                <circle cx={sx(Math.max(0, Math.min(curve.maxEq, probeEq)))} cy={sy(probePh)} r="4.5" fill="#d97706" />
                <text x={padL - 5} y={sy(curve.pI) + 3} textAnchor="end" fontSize="9" fill="#0e9aa7" fontWeight="bold">pI</text>
                <text x={padL - 5} y={sy(12) + 3} textAnchor="end" fontSize="8" fill="#475569">12</text>
                <text x={padL - 5} y={sy(7) + 3} textAnchor="end" fontSize="8" fill="#475569">7</text>
                <text x={padL - 5} y={sy(2) + 3} textAnchor="end" fontSize="8" fill="#475569">2</text>
                <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="10" fill="#355070">Equivalentes de OH⁻ agregados (0 a {curve.maxEq})</text>
              </svg>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>pK_a1:</strong> {aa.pKa1.toFixed(2)}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>pK_a2:</strong> {aa.pKa2.toFixed(2)}</div>
              <div className="rounded-lg border border-teal-200 bg-teal-50 p-2"><strong>pI:</strong> {curve.pI.toFixed(2)}</div>
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-2"><strong>Carga a pH {probePh.toFixed(1)}:</strong> {chargeNow >= 0 ? '+' : ''}{chargeNow.toFixed(2)}</div>
            </div>
          </div>
        );
      })()}

      {model === 'michaelis_menten_kinetics' && (() => {
        const res = computeMichaelisMenten(vMax, kM, sConc);
        const w = 360;
        const h = 155;
        const padL = 40;
        const padR = 14;
        const padT = 16;
        const padB = 26;
        const maxV = Math.max(120, vMax * 1.15);
        const sx = (s: number) => padL + (s / 50) * (w - padL - padR);
        const sy = (v: number) => h - padB - (v / maxV) * (h - padT - padB);
        const dPath = res.curve.map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.s).toFixed(1)},${sy(p.v).toFixed(1)}`).join(' ');

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <label className="block space-y-1">
                <span className="font-semibold">Vmax: {vMax} µM/min</span>
                <input type="range" min={30} max={180} step={5} value={vMax} onChange={e => setVMax(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold">Km: {kM.toFixed(1)} mM</span>
                <input type="range" min={1} max={25} step={0.5} value={kM} onChange={e => setKM(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold">[S]: {sConc.toFixed(1)} mM</span>
                <input type="range" min={0} max={50} step={0.5} value={sConc} onChange={e => setSConc(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Curva de velocidad inicial de Michaelis-Menten">
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={padL} y1={sy(vMax)} x2={w - padR} y2={sy(vMax)} stroke="#94a3b8" strokeDasharray="4 3" strokeWidth="1.1" />
                <line x1={sx(kM)} y1={h - padB} x2={sx(kM)} y2={sy(vMax / 2)} stroke="#0e9aa7" strokeDasharray="3 3" strokeWidth="1.1" />
                <path d={dPath} fill="none" stroke="#08203e" strokeWidth="2.4" />
                <circle cx={sx(sConc)} cy={sy(res.v0)} r="4.5" fill="#d97706" />
                <text x={padL - 5} y={sy(vMax) + 3} textAnchor="end" fontSize="8" fill="#475569">Vmax</text>
                <text x={sx(kM)} y={h - padB + 10} textAnchor="middle" fontSize="8" fill="#0e9aa7" fontWeight="bold">Km</text>
                <text x={w / 2} y={h - 4} textAnchor="middle" fontSize="9.5" fill="#355070">Concentración de sustrato [S] (mM)</text>
              </svg>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg border border-teal-200 bg-teal-50 p-2"><strong>v₀:</strong> {res.v0.toFixed(1)} µM/min</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>% Vmax:</strong> {res.fracVmax.toFixed(1)}%</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>k_cat (E=0,5 µM):</strong> {res.kCatMin.toFixed(0)} min⁻¹</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>k_cat/Km:</strong> {res.effMmMin.toFixed(1)} mM⁻¹·min⁻¹</div>
            </div>
            <p className="text-xs font-medium text-[#1f3652]">{res.regime}</p>
          </div>
        );
      })()}

      {model === 'enzyme_inhibition_compare' && (() => {
        const res = computeInhibition(inhType, 100, 8, alpha, alphaPrime);
        const w = 360;
        const h = 155;
        const padL = 38;
        const padR = 14;
        const padT = 14;
        const padB = 26;
        const sx = (s: number) => padL + (s / 50) * (w - padL - padR);
        const sy = (v: number) => h - padB - (v / 112) * (h - padT - padB);
        const cPath = res.curve.map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.s).toFixed(1)},${sy(p.vControl).toFixed(1)}`).join(' ');
        const iPath = res.curve.map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.s).toFixed(1)},${sy(p.vInhibited).toFixed(1)}`).join(' ');
        const tabs: [InhibitionType, string][] = [
          ['competitive', 'Competitiva'],
          ['noncompetitive', 'No competitiva'],
          ['uncompetitive', 'Acompetitiva'],
          ['mixed', 'Mixta'],
        ];

        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {tabs.map(([id, lbl]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setInhType(id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    inhType === id
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-300 bg-white text-[#08203e] hover:bg-teal-50'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <label className="block space-y-1">
                <span className="font-semibold">Factor α (unión a E): {res.a.toFixed(1)}</span>
                <input type="range" min={1} max={5} step={0.5} disabled={inhType === 'uncompetitive'} value={alpha} onChange={e => setAlpha(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold">Factor α′ (unión a ES): {res.ap.toFixed(1)}</span>
                <input type="range" min={1} max={5} step={0.5} disabled={inhType === 'competitive' || inhType === 'noncompetitive'} value={alphaPrime} onChange={e => setAlphaPrime(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Comparación de inhibición enzimática reversible">
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <path d={cPath} fill="none" stroke="#08203e" strokeWidth="2.2" />
                <path d={iPath} fill="none" stroke="#d97706" strokeWidth="2.2" strokeDasharray="5 3" />
                <text x={w - 115} y={24} fontSize="8.5" fill="#08203e" fontWeight="bold">— Sin inhibidor</text>
                <text x={w - 115} y={35} fontSize="8.5" fill="#b45309" fontWeight="bold">--- Con inhibidor</text>
                <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="9.5" fill="#355070">Concentración de sustrato [S] (mM)</text>
              </svg>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>Vmax,ctrl:</strong> 100</div>
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-2"><strong>Vmax,ap:</strong> {res.vMaxApp.toFixed(1)}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>Km,ctrl:</strong> 8,0 mM</div>
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-2"><strong>Km,ap:</strong> {res.kMApp.toFixed(1)} mM</div>
            </div>
            <p className="text-xs text-[#1f3652]">
              Lineweaver-Burk: pendiente pasa de {res.slopeControl.toFixed(3)} a {res.slopeInhibited.toFixed(3)} · intercepto 1/Vmax pasa de {res.yInterceptControl.toFixed(4)} a {res.yInterceptInhibited.toFixed(4)}.
            </p>
          </div>
        );
      })()}

      {model === 'metabolic_atp_balance' && (() => {
        const m = ATP_BALANCE_MODELS.find(x => x.id === atpId) ?? ATP_BALANCE_MODELS[1];
        const barPct = Math.min(100, (m.totalAtp / 106) * 100);
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {ATP_BALANCE_MODELS.map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAtpId(item.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    m.id === item.id
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-300 bg-white text-[#08203e] hover:bg-teal-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-2.5">
              <p className="text-xs font-semibold text-[#08203e]">{m.substrate}</p>
              <svg viewBox="0 0 320 26" className="w-full h-auto" role="img" aria-label={`Balance energético neto de ${m.totalAtp} ATP`}>
                <rect x="0" y="4" width="320" height="18" rx="6" fill="#e2e8f0" />
                <rect x="0" y="4" width={(barPct / 100) * 320} height="18" rx="6" fill="#0e9aa7" />
                <text x="10" y="16" fontSize="10" fill={barPct > 18 ? '#ffffff' : '#08203e'} fontWeight="bold">
                  {m.totalAtp} ATP netos
                </text>
              </svg>
              <ul className="space-y-1 text-xs text-[#1f3652]">
                {m.breakdown.map(([step, val]) => (
                  <li key={step} className="flex justify-between gap-2 border-t border-slate-100 pt-1">
                    <span className="font-medium">{step}</span>
                    <span className="font-bold text-teal-900 text-right">{val}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#355070] pt-1">{m.limitNote}</p>
            </div>
          </div>
        );
      })()}

      {model === 'glycolysis_cac_integration' && (() => {
        const node = PATHWAY_NODES.find(n => n.id === nodeId) ?? PATHWAY_NODES[1];
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PATHWAY_NODES.map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setNodeId(item.id)}
                  className={`rounded-lg border p-2 text-left text-xs cursor-pointer ${
                    node.id === item.id
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-300 bg-white text-[#08203e] hover:bg-teal-50'
                  }`}
                >
                  <p className="font-bold">{item.label}</p>
                  <p className="opacity-80">{item.compartment}</p>
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-teal-200 bg-white p-3.5 text-xs space-y-1.5">
              <p className="font-bold text-sm text-[#08203e]">{node.enzyme}</p>
              <p><strong>Compartimento:</strong> {node.compartment}</p>
              <p><strong>Balance redox / energético:</strong> {node.energy}</p>
              <p><strong>Regulación clave:</strong> {node.regulation}</p>
            </div>
          </div>
        );
      })()}

      {model === 'fed_fasting_integration' && (() => {
        const st = METABOLIC_STATES.find(x => x.id === stateId) ?? METABOLIC_STATES[0];
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {METABOLIC_STATES.map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStateId(item.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    st.id === item.id
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-300 bg-white text-[#08203e] hover:bg-teal-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-bold text-white">{st.ratio}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2.5"><strong>Hígado:</strong> {st.liver}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2.5"><strong>Músculo esquelético:</strong> {st.muscle}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2.5"><strong>Tejido adiposo:</strong> {st.adipose}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2.5"><strong>Cerebro (SNC):</strong> {st.brain}</div>
            </div>
          </div>
        );
      })()}

      <p className="text-[11px] sm:text-xs text-[#475569] border-t border-slate-200 pt-2">
        <strong>Supuestos y límites:</strong> {meta.note}
      </p>
    </section>
  );
}
