import React, { useState } from 'react';
import {
  AUTONOMIC_RECEPTORS,
  COAG_DRUGS,
  CURVE_MODES,
  DIURETIC_SITES,
  HEMODYNAMIC_PRESETS,
  RAAS_STATES,
  SYS_PHARM_VISUAL_META,
  computeCurveComparison,
  computeHemodynamics,
  hillResponse,
  type CurveMode,
  type HemodynamicInputs,
  type RaasBlockadeId,
  type SystemsPharmVisualKey,
} from '../data/curriculum/systemsPharmVisuals';

function fmt(n: number, d = 1): string {
  return Number.isFinite(n) ? n.toFixed(d) : '—';
}

export function SystemsPharmVisual({ model }: { model: SystemsPharmVisualKey }) {
  const meta = SYS_PHARM_VISUAL_META[model];

  // 1. Autonomic receptors
  const [receptorId, setReceptorId] = useState<string>('beta1');

  // 2. Concentration-response curves
  const [curveMode, setCurveMode] = useState<CurveMode>('competitive_antagonist');
  const [potencyFactor, setPotencyFactor] = useState<number>(6);
  const [partialAlpha, setPartialAlpha] = useState<number>(0.55);
  const [hillN, setHillN] = useState<number>(1.0);

  // 3. RAAS pathway
  const [raasId, setRaasId] = useState<RaasBlockadeId>('acei');

  // 4. Hemodynamics
  const [hemo, setHemo] = useState<HemodynamicInputs>(HEMODYNAMIC_PRESETS[0].inputs);
  const [hemoPresetId, setHemoPresetId] = useState<string>('basal');

  // 5. Nephron diuretics
  const [siteId, setSiteId] = useState<'proximal' | 'loop' | 'dct' | 'collecting' | 'osmotic'>('loop');

  // 6. Coagulation cascade
  const [coagId, setCoagId] = useState<string>('none');

  return (
    <section
      aria-label={meta.title}
      className="rounded-2xl border border-[#7cd0db] bg-[#f8fafc] p-4 sm:p-5 space-y-4"
    >
      <header className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
          {meta.badge}
        </p>
        <h5 className="text-base sm:text-lg font-bold text-[#08203e]">{meta.title}</h5>
        <p className="text-xs sm:text-sm text-[#355070]">{meta.subtitle}</p>
      </header>

      {/* 1. Receptores autonómicos y órganos */}
      {model === 'autonomic_receptors_organs' && (() => {
        const current = AUTONOMIC_RECEPTORS.find(r => r.id === receptorId) ?? AUTONOMIC_RECEPTORS[0];
        const isSymp = current.system.startsWith('Simpático');
        const isPara = current.system.startsWith('Parasimpático');
        const accent = isSymp ? '#0f766e' : isPara ? '#1d4ed8' : '#7c3aed';
        const soft = isSymp ? '#ccfbf1' : isPara ? '#dbeafe' : '#ede9fe';

        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Seleccionar receptor autonómico">
              {AUTONOMIC_RECEPTORS.map(r => (
                <button
                  key={r.id}
                  type="button"
                  role="tab"
                  aria-selected={receptorId === r.id}
                  onClick={() => setReceptorId(r.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold cursor-pointer transition ${
                    receptorId === r.id
                      ? 'bg-[#08203e] text-white border-[#08203e]'
                      : 'bg-white text-[#1f3652] border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {r.name}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
              <svg
                viewBox="0 0 380 210"
                className="w-full h-auto rounded-xl border border-slate-200 bg-white"
                role="img"
                aria-label={`Esquema de señalización del receptor ${current.name}`}
              >
                {/* Membrana */}
                <rect x="0" y="64" width="380" height="14" fill="#e2e8f0" />
                <text x="12" y="58" fontSize="9.5" fill="#475569" fontWeight="600">
                  Medio extracelular (ligando endógeno o fármaco)
                </text>
                <text x="12" y="92" fontSize="9.5" fill="#475569" fontWeight="600">
                  Citosol / señalización intracelular
                </text>

                {/* Receptor box */}
                <rect x="135" y="42" width="110" height="44" rx="10" fill={accent} />
                <text x="190" y="68" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">
                  Receptor {current.name}
                </text>

                {/* Arrow to coupling */}
                <line x1="190" y1="86" x2="190" y2="108" stroke={accent} strokeWidth="2.5" />
                <polygon points="184,104 196,104 190,113" fill={accent} />

                {/* Coupling box */}
                <rect x="30" y="114" width="320" height="36" rx="8" fill={soft} stroke={accent} strokeWidth="1.2" />
                <text x="190" y="129" textAnchor="middle" fontSize="10.5" fill="#08203e" fontWeight="700">
                  {current.coupling}
                </text>
                <text x="190" y="143" textAnchor="middle" fontSize="9.5" fill="#1f3652">
                  {current.secondMessenger}
                </text>

                {/* Arrow to effector */}
                <line x1="190" y1="150" x2="190" y2="168" stroke={accent} strokeWidth="2.5" />
                <polygon points="184,164 196,164 190,173" fill={accent} />

                {/* Effector organs summary */}
                <rect x="16" y="174" width="348" height="28" rx="7" fill="#08203e" />
                <text x="190" y="192" textAnchor="middle" fontSize="9.5" fill="#f8fafc" fontWeight="600">
                  {current.organs.join(' · ')}
                </text>
              </svg>

              <div className="rounded-xl border border-slate-200 bg-white p-3.5 text-xs sm:text-sm space-y-2">
                <p className="font-bold text-[#08203e]">{current.system}</p>
                <p className="text-[#1f3652]">
                  <strong className="text-[#08203e]">Respuesta fisiológica: </strong>
                  {current.effect}
                </p>
                <p className="text-[#1f3652]">
                  <strong className="text-teal-800">Agonista ejemplo: </strong>
                  {current.agonistExample}
                </p>
                <p className="text-[#1f3652]">
                  <strong className="text-indigo-800">Antagonista ejemplo: </strong>
                  {current.antagonistExample}
                </p>
                <p className="rounded-lg bg-amber-50 border border-amber-200 p-2 text-xs text-amber-950">
                  <strong>Nota de seguridad educativa: </strong>
                  {current.safetyNote}
                </p>
              </div>
            </div>
          </div>
        );
      })()}

      {/* 2. Curvas concentración–respuesta */}
      {model === 'conc_response_curves' && (() => {
        const modeMeta = CURVE_MODES.find(m => m.id === curveMode) ?? CURVE_MODES[0];
        const cmp = computeCurveComparison({
          mode: curveMode,
          potencyFactor,
          partialAlpha,
          hillN,
        });

        const w = 440;
        const h = 210;
        const padL = 44;
        const padR = 16;
        const padT = 18;
        const padB = 34;
        const minExp = -1; // 0.1 nM
        const maxExp = 4; // 10000 nM
        const sx = (exp: number) => padL + ((exp - minExp) / (maxExp - minExp)) * (w - padL - padR);
        const sy = (e: number) => h - padB - (Math.max(0, Math.min(100, e)) / 100) * (h - padT - padB);

        const basePts: string[] = [];
        const modPts: string[] = [];
        for (let i = 0; i <= 80; i++) {
          const exp = minExp + (i / 80) * (maxExp - minExp);
          const c = Math.pow(10, exp);
          basePts.push(`${sx(exp).toFixed(1)},${sy(hillResponse(c, cmp.baseEMax, cmp.baseEC50, cmp.hillN)).toFixed(1)}`);
          modPts.push(`${sx(exp).toFixed(1)},${sy(hillResponse(c, cmp.modEMax, cmp.modEC50, cmp.hillN)).toFixed(1)}`);
        }

        const baseHalfX = sx(Math.log10(cmp.baseEC50));
        const modHalfX = sx(Math.min(maxExp, Math.max(minExp, Math.log10(cmp.modEC50))));

        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Modo farmacodinámico">
              {CURVE_MODES.map(m => (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={curveMode === m.id}
                  onClick={() => setCurveMode(m.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    curveMode === m.id
                      ? 'bg-teal-800 text-white border-teal-800'
                      : 'bg-white text-[#1f3652] border-slate-300 hover:bg-teal-50'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label htmlFor="qf602-factor" className="space-y-1">
                <span className="font-semibold text-[#08203e]">
                  {curveMode === 'competitive_antagonist'
                    ? `Razón [Antag]/Ki: ${potencyFactor}`
                    : curveMode === 'selectivity_window'
                      ? `Razón de selectividad: ${potencyFactor}×`
                      : `Factor de afinidad/potencia: ${potencyFactor}`}
                </span>
                <input
                  id="qf602-factor"
                  type="range"
                  min={1}
                  max={25}
                  step={1}
                  value={potencyFactor}
                  onChange={e => setPotencyFactor(Number(e.target.value))}
                  className="w-full accent-teal-700"
                />
              </label>

              <label htmlFor="qf602-alpha" className="space-y-1">
                <span className="font-semibold text-[#08203e]">
                  {curveMode === 'noncompetitive_antagonist'
                    ? `Fracción de receptores activos: ${Math.round(partialAlpha * 100)} %`
                    : `Eficacia intrínseca relativa (α): ${partialAlpha.toFixed(2)}`}
                </span>
                <input
                  id="qf602-alpha"
                  type="range"
                  min={0.2}
                  max={0.95}
                  step={0.05}
                  value={partialAlpha}
                  onChange={e => setPartialAlpha(Number(e.target.value))}
                  className="w-full accent-teal-700"
                  disabled={curveMode === 'competitive_antagonist' || curveMode === 'selectivity_window'}
                />
              </label>

              <label htmlFor="qf602-hill" className="space-y-1">
                <span className="font-semibold text-[#08203e]">Pendiente de Hill (n): {hillN.toFixed(1)}</span>
                <input
                  id="qf602-hill"
                  type="range"
                  min={0.6}
                  max={2.0}
                  step={0.1}
                  value={hillN}
                  onChange={e => setHillN(Number(e.target.value))}
                  className="w-full accent-teal-700"
                />
              </label>
            </div>

            <svg
              viewBox={`0 0 ${w} ${h}`}
              className="w-full h-auto rounded-xl border border-slate-200 bg-white"
              role="img"
              aria-label={`Curvas log concentración-respuesta: ${modeMeta.label}`}
            >
              {/* Grid lines */}
              {[0, 25, 50, 75, 100].map(val => (
                <g key={val}>
                  <line x1={padL} y1={sy(val)} x2={w - padR} y2={sy(val)} stroke="#e2e8f0" strokeDasharray={val === 50 ? '4 3' : undefined} />
                  <text x={padL - 6} y={sy(val) + 3} textAnchor="end" fontSize="9.5" fill="#475569">{val}%</text>
                </g>
              ))}
              {[-1, 0, 1, 2, 3, 4].map(exp => (
                <g key={exp}>
                  <line x1={sx(exp)} y1={padT} x2={sx(exp)} y2={h - padB} stroke="#f1f5f9" />
                  <text x={sx(exp)} y={h - padB + 14} textAnchor="middle" fontSize="9.5" fill="#475569">
                    {exp < 0 ? '0,1' : Math.pow(10, exp)}
                  </text>
                </g>
              ))}
              <text x={(padL + w - padR) / 2} y={h - 4} textAnchor="middle" fontSize="10" fill="#08203e" fontWeight="600">
                Concentración simulada (nM, escala log₁₀)
              </text>

              {/* Base curve */}
              <polyline fill="none" stroke="#08203e" strokeWidth="2.5" points={basePts.join(' ')} />
              {/* Compared curve */}
              <polyline fill="none" stroke="#0e9aa7" strokeWidth="2.5" strokeDasharray="6 3" points={modPts.join(' ')} />

              {/* EC50 markers */}
              <circle cx={baseHalfX} cy={sy(cmp.baseEMax / 2)} r="4" fill="#08203e" />
              <circle cx={modHalfX} cy={sy(cmp.modEMax / 2)} r="4" fill="#0e9aa7" />

              {/* Legend */}
              <line x1={padL + 6} y1={12} x2={padL + 22} y2={12} stroke="#08203e" strokeWidth="2.5" />
              <text x={padL + 26} y={15} fontSize="9.5" fill="#08203e" fontWeight="600">Agonista completo basal</text>
              <line x1={padL + 150} y1={12} x2={padL + 166} y2={12} stroke="#0e9aa7" strokeWidth="2.5" strokeDasharray="5 2" />
              <text x={padL + 170} y={15} fontSize="9.5" fill="#0e9aa7" fontWeight="700">{cmp.modLabel}</text>
            </svg>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                <p className="text-slate-500">EC50 basal</p>
                <p className="font-bold text-[#08203e]">{fmt(cmp.baseEC50, 1)} nM</p>
              </div>
              <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                <p className="text-slate-500">EC50 aparente</p>
                <p className="font-bold text-teal-800">{fmt(cmp.modEC50, 1)} nM ({fmt(cmp.shiftRatio, 1)}×)</p>
              </div>
              <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                <p className="text-slate-500">Emax comparado</p>
                <p className="font-bold text-teal-800">{fmt(cmp.modEMax, 0)} %</p>
              </div>
              <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                <p className="text-slate-500">pEC50 comparado</p>
                <p className="font-bold text-[#08203e]">{fmt(cmp.modPEC50, 2)}</p>
              </div>
            </div>
            <p className="text-xs text-[#1f3652] bg-white border border-slate-200 rounded-lg p-2.5">
              <strong>Interpretación: </strong>
              {modeMeta.mechanism} {modeMeta.ec50Effect} {modeMeta.emaxEffect}
            </p>
          </div>
        );
      })()}

      {/* 3. Sistema Renina–Angiotensina–Aldosterona (SRAA) */}
      {model === 'raas_pathway' && (() => {
        const st = RAAS_STATES.find(s => s.id === raasId) ?? RAAS_STATES[0];
        const isBlocked = (node: string) => st.targetNode === node;
        const boxFill = (node: string, normal: string) => (isBlocked(node) ? '#fee2e2' : normal);
        const boxStroke = (node: string, normal: string) => (isBlocked(node) ? '#dc2626' : normal);

        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Seleccionar bloqueo del SRAA">
              {RAAS_STATES.map(s => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={raasId === s.id}
                  onClick={() => setRaasId(s.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    raasId === s.id
                      ? 'bg-[#08203e] text-white border-[#08203e]'
                      : 'bg-white text-[#1f3652] border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <svg
              viewBox="0 0 460 205"
              className="w-full h-auto rounded-xl border border-slate-200 bg-white"
              role="img"
              aria-label={`Diagrama del sistema renina-angiotensina con ${st.label}`}
            >
              {/* Angiotensinógeno -> Ang I -> Ang II -> AT1 -> Aldosterona */}
              <rect x="14" y="22" width="112" height="36" rx="8" fill="#f1f5f9" stroke="#64748b" />
              <text x="70" y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#08203e">Angiotensinógeno</text>
              <text x="70" y="50" textAnchor="middle" fontSize="8.5" fill="#475569">(hepático)</text>

              <line x1="126" y1="40" x2="162" y2="40" stroke="#0f766e" strokeWidth="2" />
              <polygon points="158,36 166,40 158,44" fill="#0f766e" />

              <rect x="166" y="22" width="90" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" />
              <text x="211" y="38" textAnchor="middle" fontSize="10" fontWeight="700" fill="#08203e">Angiotensina I</text>
              <text x="211" y="50" textAnchor="middle" fontSize="8.5" fill="#0369a1">Nivel: {st.angI}</text>

              <line x1="256" y1="40" x2="294" y2="40" stroke="#0f766e" strokeWidth="2" />
              <polygon points="290,36 298,40 290,44" fill="#0f766e" />

              <rect x="298" y="22" width="96" height="36" rx="8" fill="#ccfbf1" stroke="#0f766e" />
              <text x="346" y="38" textAnchor="middle" fontSize="10" fontWeight="700" fill="#08203e">Angiotensina II</text>
              <text x="346" y="50" textAnchor="middle" fontSize="8.5" fill="#115e59">Nivel: {st.angII}</text>

              {/* Renina (below arrow 1) */}
              <rect x="108" y="76" width="84" height="34" rx="7" fill={boxFill('renin_enz', '#fef3c7')} stroke={boxStroke('renin_enz', '#d97706')} strokeWidth={isBlocked('renin_enz') ? 2.2 : 1.2} />
              <text x="150" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#08203e">Renina</text>
              <text x="150" y="103" textAnchor="middle" fontSize="8" fill="#7c2d12">{isBlocked('renin_enz') ? 'BLOQUEADA' : 'enzima limitante'}</text>
              <line x1="145" y1="76" x2="145" y2="44" stroke={boxStroke('renin_enz', '#d97706')} strokeDasharray="3 2" />

              {/* β1 release node */}
              <rect x="14" y="76" width="78" height="34" rx="7" fill={boxFill('renin_release', '#f1f5f9')} stroke={boxStroke('renin_release', '#64748b')} strokeWidth={isBlocked('renin_release') ? 2.2 : 1.2} />
              <text x="53" y="91" textAnchor="middle" fontSize="9" fontWeight="700" fill="#08203e">Estímulo β1</text>
              <text x="53" y="103" textAnchor="middle" fontSize="7.8" fill="#334155">{isBlocked('renin_release') ? 'BLOQUEADO' : 'yuxtaglomerular'}</text>
              <line x1="92" y1="93" x2="108" y2="93" stroke="#64748b" />

              {/* ECA + Bradicinina */}
              <rect x="234" y="76" width="82" height="34" rx="7" fill={boxFill('ace', '#fef3c7')} stroke={boxStroke('ace', '#d97706')} strokeWidth={isBlocked('ace') ? 2.2 : 1.2} />
              <text x="275" y="91" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#08203e">ECA</text>
              <text x="275" y="103" textAnchor="middle" fontSize="7.8" fill="#7c2d12">{isBlocked('ace') ? 'BLOQUEADA' : 'endotelio pulmonar'}</text>
              <line x1="275" y1="76" x2="275" y2="44" stroke={boxStroke('ace', '#d97706')} strokeDasharray="3 2" />

              <rect x="210" y="138" width="128" height="34" rx="7" fill={st.bradykinin === '↑↑' ? '#ffedd5' : '#f8fafc'} stroke={st.bradykinin === '↑↑' ? '#ea580c' : '#94a3b8'} />
              <text x="274" y="153" textAnchor="middle" fontSize="9" fontWeight="700" fill="#08203e">Bradicinina: {st.bradykinin}</text>
              <text x="274" y="165" textAnchor="middle" fontSize="7.8" fill="#475569">↑ con IECA → tos / angioedema</text>
              <line x1="275" y1="110" x2="275" y2="138" stroke="#94a3b8" strokeDasharray="3 2" />

              {/* AT1 -> Vasoconstricción / Aldosterona */}
              <line x1="346" y1="58" x2="346" y2="76" stroke="#0f766e" strokeWidth="2" />
              <rect x="336" y="76" width="110" height="34" rx="7" fill={boxFill('at1', '#dbeafe')} stroke={boxStroke('at1', '#1d4ed8')} strokeWidth={isBlocked('at1') ? 2.2 : 1.2} />
              <text x="391" y="91" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#08203e">Receptor AT1</text>
              <text x="391" y="103" textAnchor="middle" fontSize="7.8" fill="#1e3a8a">{isBlocked('at1') ? 'BLOQUEADO (ARA-II)' : 'vasoconstricción'}</text>

              <line x1="391" y1="110" x2="391" y2="136" stroke="#1d4ed8" strokeWidth="2" />
              <rect x="346" y="138" width="100" height="44" rx="7" fill={boxFill('aldosterone', '#ede9fe')} stroke={boxStroke('aldosterone', '#7c3aed')} strokeWidth={isBlocked('aldosterone') ? 2.2 : 1.2} />
              <text x="396" y="154" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#08203e">Aldosterona</text>
              <text x="396" y="166" textAnchor="middle" fontSize="8" fill="#4c1d95">Nivel: {st.aldosterone}</text>
              <text x="396" y="177" textAnchor="middle" fontSize="7.5" fill="#4c1d95">{isBlocked('aldosterone') ? 'MR bloqueado' : 'Na⁺/H₂O ↑ · K⁺ ↓'}</text>

              {/* Potassium badge */}
              <rect x="14" y="138" width="180" height="44" rx="8" fill={st.potassium === 'Normal' ? '#f1f5f9' : '#fef2f2'} stroke={st.potassium === 'Normal' ? '#94a3b8' : '#dc2626'} />
              <text x="104" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#08203e">Potasio sérico: {st.potassium}</text>
              <text x="104" y="171" textAnchor="middle" fontSize="8" fill="#334155">Fármaco: {st.drugExample}</text>
            </svg>

            <div className="rounded-xl border border-slate-200 bg-white p-3.5 text-xs sm:text-sm space-y-1.5">
              <p>
                <strong className="text-[#08203e]">Sitio de acción: </strong>
                {st.blockedStep}
              </p>
              <p>
                <strong className="text-teal-800">Tendencia hemodinámica: </strong>
                {st.bpTrend}
              </p>
              <p className="text-amber-950 bg-amber-50 border border-amber-200 rounded-lg p-2 text-xs">
                <strong>Seguridad educativa: </strong>
                {st.keySafety}
              </p>
            </div>
          </div>
        );
      })()}

      {/* 4. Hemodinámica cardiovascular */}
      {model === 'cardio_hemodynamics' && (() => {
        const res = computeHemodynamics(hemo);
        const basal = computeHemodynamics(HEMODYNAMIC_PRESETS[0].inputs);
        const applyPreset = (id: string) => {
          const p = HEMODYNAMIC_PRESETS.find(x => x.id === id);
          if (p) {
            setHemoPresetId(id);
            setHemo(p.inputs);
          }
        };
        const barPct = (val: number, max: number) => Math.min(100, Math.max(8, (val / max) * 100));

        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5" aria-label="Perfiles farmacológicos hemodinámicos">
              {HEMODYNAMIC_PRESETS.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => applyPreset(p.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    hemoPresetId === p.id
                      ? 'bg-teal-800 text-white border-teal-800'
                      : 'bg-white text-[#1f3652] border-slate-300 hover:bg-teal-50'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <label htmlFor="hemo-hr" className="space-y-1">
                <span className="font-semibold text-[#08203e]">Frecuencia (FC): {hemo.hr} lpm</span>
                <input id="hemo-hr" type="range" min={45} max={130} step={1} value={hemo.hr} onChange={e => { setHemoPresetId('custom'); setHemo({ ...hemo, hr: Number(e.target.value) }); }} className="w-full accent-teal-700" />
              </label>
              <label htmlFor="hemo-pre" className="space-y-1">
                <span className="font-semibold text-[#08203e]">Precarga relativa: {hemo.preload.toFixed(2)}×</span>
                <input id="hemo-pre" type="range" min={0.7} max={1.3} step={0.02} value={hemo.preload} onChange={e => { setHemoPresetId('custom'); setHemo({ ...hemo, preload: Number(e.target.value) }); }} className="w-full accent-teal-700" />
              </label>
              <label htmlFor="hemo-aft" className="space-y-1">
                <span className="font-semibold text-[#08203e]">Poscarga (RVP): {hemo.afterload.toFixed(2)}×</span>
                <input id="hemo-aft" type="range" min={0.65} max={1.45} step={0.02} value={hemo.afterload} onChange={e => { setHemoPresetId('custom'); setHemo({ ...hemo, afterload: Number(e.target.value) }); }} className="w-full accent-teal-700" />
              </label>
              <label htmlFor="hemo-con" className="space-y-1">
                <span className="font-semibold text-[#08203e]">Contractilidad: {hemo.contractility.toFixed(2)}×</span>
                <input id="hemo-con" type="range" min={0.7} max={1.35} step={0.02} value={hemo.contractility} onChange={e => { setHemoPresetId('custom'); setHemo({ ...hemo, contractility: Number(e.target.value) }); }} className="w-full accent-teal-700" />
              </label>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                <p className="text-slate-500">Volumen sistólico (VS)</p>
                <p className="font-bold text-[#08203e]">{fmt(res.svMl, 1)} mL</p>
              </div>
              <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                <p className="text-slate-500">Gasto cardíaco (GC)</p>
                <p className="font-bold text-teal-800">{fmt(res.coLMin, 2)} L/min</p>
              </div>
              <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                <p className="text-slate-500">PAM estimada</p>
                <p className="font-bold text-[#08203e]">{fmt(res.mapMmHg, 0)} mmHg</p>
              </div>
              <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                <p className="text-slate-500">Índice demanda O₂</p>
                <p className="font-bold text-indigo-800">{fmt(res.o2DemandIndex, 2)} (basal {fmt(basal.o2DemandIndex, 2)})</p>
              </div>
            </div>

            <svg viewBox="0 0 440 120" className="w-full h-auto rounded-xl border border-slate-200 bg-white" role="img" aria-label="Comparación visual de GC, PAM y demanda de oxígeno">
              {[
                { label: 'Gasto cardíaco (máx 10 L/min)', pct: barPct(res.coLMin, 10), color: '#0e9aa7', val: `${fmt(res.coLMin, 2)} L/min`, y: 20 },
                { label: 'PAM estimada (máx 150 mmHg)', pct: barPct(res.mapMmHg, 150), color: '#08203e', val: `${fmt(res.mapMmHg, 0)} mmHg`, y: 55 },
                { label: 'Demanda miocárdica O₂ (máx 16)', pct: barPct(res.o2DemandIndex, 16), color: '#6366f1', val: `${fmt(res.o2DemandIndex, 2)}`, y: 90 },
              ].map(row => (
                <g key={row.label}>
                  <text x="14" y={row.y - 5} fontSize="9.5" fill="#334155" fontWeight="600">{row.label}</text>
                  <rect x="14" y={row.y} width="330" height="16" rx="5" fill="#e2e8f0" />
                  <rect x="14" y={row.y} width={3.3 * row.pct} height="16" rx="5" fill={row.color} />
                  <text x="354" y={row.y + 12} fontSize="10" fill="#08203e" fontWeight="700">{row.val}</text>
                </g>
              ))}
            </svg>
            <p className="text-xs text-[#355070]">
              Modelo educativo simplificado: PAM = GC × RVP; GC = FC × VS.{' '}
              {HEMODYNAMIC_PRESETS.find(p => p.id === hemoPresetId)?.note ?? 'Ajuste manual personalizado.'}
            </p>
          </div>
        );
      })()}

      {/* 5. Nefrona y sitios de acción de diuréticos */}
      {model === 'nephron_diuretics' && (() => {
        const site = DIURETIC_SITES.find(s => s.id === siteId) ?? DIURETIC_SITES[2];
        const segColor = (id: string) => (siteId === id ? '#0e9aa7' : '#cbd5e1');
        const segText = (id: string) => (siteId === id ? '#08203e' : '#475569');

        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Seleccionar sitio de acción de diuréticos">
              {DIURETIC_SITES.map(s => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={siteId === s.id}
                  onClick={() => setSiteId(s.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    siteId === s.id
                      ? 'bg-[#08203e] text-white border-[#08203e]'
                      : 'bg-white text-[#1f3652] border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {s.drugClass}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
              <svg viewBox="0 0 360 220" className="w-full h-auto rounded-xl border border-slate-200 bg-white" role="img" aria-label={`Nefrona resaltando ${site.segment}`}>
                {/* Glomérulo */}
                <circle cx="46" cy="54" r="22" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
                <text x="46" y="57" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#7f1d1d">Glomérulo</text>

                {/* TCP */}
                <path d="M68,54 C100,26 128,82 150,54" fill="none" stroke={segColor('proximal')} strokeWidth="14" strokeLinecap="round" onClick={() => setSiteId('proximal')} className="cursor-pointer" />
                <text x="110" y="26" textAnchor="middle" fontSize="9" fontWeight="700" fill={segText('proximal')}>TCP (AC / NHE3)</text>

                {/* Asa descendente (osmotic) */}
                <path d="M150,54 L150,170 C150,194 196,194 196,170" fill="none" stroke={segColor('osmotic')} strokeWidth="12" strokeLinecap="round" onClick={() => setSiteId('osmotic')} className="cursor-pointer" />
                <text x="108" y="138" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={segText('osmotic')}>Rama desc.</text>
                <text x="108" y="149" textAnchor="middle" fontSize="7.8" fill={segText('osmotic')}>(osmóticos)</text>

                {/* Asa ascendente gruesa (loop) */}
                <path d="M196,170 L196,60" fill="none" stroke={segColor('loop')} strokeWidth="14" strokeLinecap="round" onClick={() => setSiteId('loop')} className="cursor-pointer" />
                <text x="234" y="128" fontSize="8.5" fontWeight="700" fill={segText('loop')}>Asa gruesa</text>
                <text x="234" y="139" fontSize="8" fill={segText('loop')}>NKCC2 (asa)</text>

                {/* TCD */}
                <path d="M196,60 C220,28 258,76 286,54" fill="none" stroke={segColor('dct')} strokeWidth="14" strokeLinecap="round" onClick={() => setSiteId('dct')} className="cursor-pointer" />
                <text x="246" y="26" textAnchor="middle" fontSize="9" fontWeight="700" fill={segText('dct')}>TCD (NCC)</text>

                {/* Túbulo colector */}
                <path d="M286,54 L310,188" fill="none" stroke={segColor('collecting')} strokeWidth="14" strokeLinecap="round" onClick={() => setSiteId('collecting')} className="cursor-pointer" />
                <text x="315" y="100" fontSize="8" fontWeight="700" fill={segText('collecting')}>Colector</text>
                <text x="315" y="111" fontSize="7.5" fill={segText('collecting')}>MR/ENaC</text>

                {/* Indicator bar for Na+ excretion */}
                <text x="18" y="208" fontSize="8.5" fill="#334155" fontWeight="600">Potencia natriurética relativa (simulada):</text>
                <rect x="200" y="199" width="140" height="11" rx="4" fill="#e2e8f0" />
                <rect x="200" y="199" width={Math.min(140, (site.naExcretionPct / 25) * 140)} height="11" rx="4" fill="#0e9aa7" />
              </svg>

              <div className="rounded-xl border border-slate-200 bg-white p-3.5 text-xs sm:text-sm space-y-2">
                <p className="font-bold text-[#08203e]">{site.segment}</p>
                <p><strong className="text-teal-800">Ejemplos: </strong>{site.examples}</p>
                <p><strong className="text-[#08203e]">Diana molecular: </strong>{site.target}</p>
                <p><strong className="text-[#08203e]">Natriuresis educativa: </strong>{site.naExcretionLabel}</p>
                <p><strong className="text-[#08203e]">Electrolitos: </strong>{site.electrolytes}</p>
                <p><strong className="text-[#08203e]">Ácido–base: </strong>{site.acidBase}</p>
                <p className="rounded-lg bg-amber-50 border border-amber-200 p-2 text-xs text-amber-950">
                  <strong>Riesgos y vigilancia: </strong>{site.adverseEffects}
                </p>
              </div>
            </div>
          </div>
        );
      })()}

      {/* 6. Cascada de coagulación */}
      {model === 'coagulation_cascade' && (() => {
        const drug = COAG_DRUGS.find(d => d.id === coagId) ?? COAG_DRUGS[0];
        const hit = (id: string) => drug.targetNodes.includes(id);
        const fill = (id: string, base: string) => (hit(id) ? '#fee2e2' : base);
        const stroke = (id: string, base: string) => (hit(id) ? '#dc2626' : base);
        const sw = (id: string) => (hit(id) ? 2.4 : 1.2);

        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Seleccionar antitrombótico">
              {COAG_DRUGS.map(d => (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={coagId === d.id}
                  onClick={() => setCoagId(d.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    coagId === d.id
                      ? 'bg-[#08203e] text-white border-[#08203e]'
                      : 'bg-white text-[#1f3652] border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <svg viewBox="0 0 460 220" className="w-full h-auto rounded-xl border border-slate-200 bg-white" role="img" aria-label={`Cascada de coagulación destacando ${drug.label}`}>
              {/* Hemostasia primaria */}
              <rect x="14" y="16" width="120" height="44" rx="8" fill={fill('platelets', '#fef9c3')} stroke={stroke('platelets', '#ca8a04')} strokeWidth={sw('platelets')} />
              <text x="74" y="34" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#08203e">Plaquetas</text>
              <text x="74" y="47" textAnchor="middle" fontSize="8" fill="#713f12">TXA2 · P2Y12 · GP IIb/IIIa</text>

              {/* Vía intrínseca */}
              <rect x="160" y="16" width="126" height="44" rx="8" fill={fill('ix', '#e0f2fe')} stroke={stroke('ix', '#0284c7')} strokeWidth={sw('ix')} />
              <text x="223" y="33" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#08203e">Vía intrínseca</text>
              <text x="223" y="46" textAnchor="middle" fontSize="8" fill="#0369a1">XIIa → XIa → IXa/VIIIa</text>

              {/* Vía extrínseca */}
              <rect x="314" y="16" width="132" height="44" rx="8" fill={fill('vii', '#ede9fe')} stroke={stroke('vii', '#7c3aed')} strokeWidth={sw('vii')} />
              <text x="380" y="33" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#08203e">Vía extrínseca</text>
              <text x="380" y="46" textAnchor="middle" fontSize="8" fill="#4c1d95">Factor tisular + VIIa</text>

              {/* Arrows into Factor Xa */}
              <line x1="223" y1="60" x2="275" y2="86" stroke="#334155" strokeWidth="1.6" />
              <line x1="380" y1="60" x2="320" y2="86" stroke="#334155" strokeWidth="1.6" />

              {/* Factor Xa */}
              <rect x="220" y="86" width="160" height="36" rx="8" fill={fill('xa', hit('x_prot') ? '#fee2e2' : '#ccfbf1')} stroke={stroke('xa', hit('x_prot') ? '#dc2626' : '#0f766e')} strokeWidth={hit('xa') || hit('x_prot') ? 2.4 : 1.2} />
              <text x="300" y="102" textAnchor="middle" fontSize="10" fontWeight="800" fill="#08203e">Factor Xa (+ Va)</text>
              <text x="300" y="114" textAnchor="middle" fontSize="8" fill="#115e59">Vía común (depend. vit. K)</text>

              <line x1="300" y1="122" x2="300" y2="140" stroke="#0f766e" strokeWidth="2" />

              {/* Trombina IIa */}
              <rect x="220" y="140" width="160" height="32" rx="8" fill={fill('iia', hit('ii_prot') ? '#fee2e2' : '#ccfbf1')} stroke={stroke('iia', hit('ii_prot') ? '#dc2626' : '#0f766e')} strokeWidth={hit('iia') || hit('ii_prot') ? 2.4 : 1.2} />
              <text x="300" y="159" textAnchor="middle" fontSize="10" fontWeight="800" fill="#08203e">Trombina (Factor IIa)</text>

              <line x1="220" y1="156" x2="170" y2="156" stroke="#0f766e" strokeWidth="2" />
              <line x1="74" y1="60" x2="74" y2="136" stroke="#ca8a04" strokeWidth="1.5" strokeDasharray="3 2" />

              {/* Fibrina / Coágulo */}
              <rect x="14" y="136" width="154" height="44" rx="8" fill={fill('fibrin', '#f1f5f9')} stroke={stroke('fibrin', '#334155')} strokeWidth={sw('fibrin')} />
              <text x="91" y="154" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#08203e">Fibrina estable (Ia)</text>
              <text x="91" y="168" textAnchor="middle" fontSize="8" fill="#334155">{hit('fibrin') ? 'Lisis por plasmina (tPA)' : 'Tapón plaquetario estabilizado'}</text>

              <text x="230" y="206" textAnchor="middle" fontSize="8.8" fill="#475569">
                Los nodos en rojo indican la diana principal o factores reducidos por {drug.label}.
              </text>
            </svg>

            <div className="rounded-xl border border-slate-200 bg-white p-3.5 text-xs sm:text-sm space-y-1.5">
              <p className="font-bold text-[#08203e]">{drug.group} · {drug.examples}</p>
              <p><strong className="text-[#08203e]">Mecanismo: </strong>{drug.mechanism}</p>
              <p><strong className="text-teal-800">Monitoreo conceptual: </strong>{drug.monitoring}</p>
              <p><strong className="text-indigo-800">Reversión conceptual: </strong>{drug.reversalConcept}</p>
              <p className="rounded-lg bg-amber-50 border border-amber-200 p-2 text-xs text-amber-950">
                <strong>Seguridad educativa: </strong>{drug.safetyNote}
              </p>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
