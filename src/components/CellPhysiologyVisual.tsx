import React, { useState } from 'react';
import {
  AP_PHASES,
  ION_SPECS,
  PHYSIO_VISUAL_META,
  SIGNALING_PATHWAYS,
  type PhysioVisualKey,
  drivingForceMv,
  evaluateAtpCoupling,
  evaluateVolumeResponse,
  ghkPotentialMv,
  nernstMv,
} from '../data/curriculum/cellPhysiologyVisuals';

const fmt = (n: number, d = 1) => n.toFixed(d).replace('.', ',');

export function CellPhysiologyVisual({ model }: { model: PhysioVisualKey }) {
  const meta = PHYSIO_VISUAL_META[model];
  const [extMosm, setExtMosm] = useState<number>(300);
  const [ionId, setIonId] = useState<'K' | 'Na' | 'Cl' | 'Ca'>('Na');
  const [pNaRel, setPNaRel] = useState<number>(0.04);
  const [kExt, setKExt] = useState<number>(4.0);
  const [apPhaseId, setApPhaseId] = useState<string>('despol');
  const [atpPct, setAtpPct] = useState<number>(100);
  const [pathId, setPathId] = useState<'gs' | 'gi' | 'gq' | 'intra'>('gs');

  return (
    <section className="rounded-2xl border border-[#7cd0db] bg-[#f8fafc] p-4 sm:p-5 space-y-4">
      <header className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
          Esquema fisiológico interactivo
        </p>
        <h5 className="text-base sm:text-lg font-bold text-[#08203e]">{meta.title}</h5>
        <p className="text-xs sm:text-sm text-[#355070]">{meta.subtitle}</p>
      </header>

      {model === 'volume_homeostasis' && (() => {
        const res = evaluateVolumeResponse(extMosm);
        const radius = extMosm < 280 ? 54 : extMosm > 320 ? 31 : 42;
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {[
                { val: 200, lbl: 'Hipotónico (200)' },
                { val: 300, lbl: 'Isotónico (300)' },
                { val: 450, lbl: 'Hipertónico (450)' },
              ].map(p => (
                <button key={p.val} type="button" onClick={() => setExtMosm(p.val)} className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${extMosm === p.val ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e] hover:bg-teal-50'}`}>
                  {p.lbl}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2 overflow-x-auto">
              <svg viewBox="0 0 560 160" className="w-full h-auto min-w-[300px]" role="img" aria-label={meta.title}>
                <rect x="20" y="14" width="520" height="132" rx="14" fill="#e0f2fe" stroke="#7cd0db" strokeWidth="1.5" />
                <circle cx="170" cy="80" r={radius} fill={extMosm < 280 ? '#bae6fd' : extMosm > 320 ? '#fed7aa' : '#ccfbf1'} stroke="#08203e" strokeWidth="2.4" />
                <text x="170" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="#08203e">{res.acuteVolumePct}% vol.</text>
                <text x="390" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#08203e">Solución {res.tonicityLabel}</text>
                <text x="390" y="76" textAnchor="middle" fontSize="10.5" fill="#1f3652">{extMosm} mOsm/L ext. vs. 300 mOsm/L int.</text>
                <text x="390" y="98" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0e9aa7">{res.flux}</text>
                {extMosm < 280 && (
                  <>
                    <line x1="88" y1="80" x2="112" y2="80" stroke="#0e9aa7" strokeWidth="3" />
                    <polygon points="112,74 122,80 112,86" fill="#0e9aa7" />
                  </>
                )}
                {extMosm > 320 && (
                  <>
                    <line x1="128" y1="80" x2="100" y2="80" stroke="#b45309" strokeWidth="3" />
                    <polygon points="100,74 90,80 100,86" fill="#b45309" />
                  </>
                )}
              </svg>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
              <div className="rounded-lg border border-[#cde6ea] bg-white p-3">
                <p className="font-bold text-[#08203e]">Respuesta adaptativa</p>
                <p className="text-[#1f3652] mt-1">{res.compensation}</p>
              </div>
              <div className="rounded-lg border border-[#cde6ea] bg-white p-3">
                <p className="font-bold text-[#0e9aa7]">Riesgo fisiológico</p>
                <p className="text-[#1f3652] mt-1">{res.risk}</p>
              </div>
            </div>
          </div>
        );
      })()}

      {model === 'electrochemical_gradient' && (() => {
        const ion = ION_SPECS.find(i => i.id === ionId) ?? ION_SPECS[0];
        const eIon = nernstMv(ion.z, ion.extMm, ion.intraMm);
        const df = drivingForceMv(-70, eIon);
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {ION_SPECS.map(i => (
                <button key={i.id} type="button" onClick={() => setIonId(i.id)} className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${ionId === i.id ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e] hover:bg-teal-50'}`}>
                  {i.label} (z = {i.z > 0 ? `+${i.z}` : i.z})
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs sm:text-sm">
              <div className="rounded-lg border border-[#cde6ea] bg-white p-3">
                <p className="text-[#355070]">Concentración [ext] / [int]</p>
                <p className="font-bold text-[#08203e]">{ion.extMm} / {ion.intraMm} mM</p>
              </div>
              <div className="rounded-lg border border-[#cde6ea] bg-white p-3">
                <p className="text-[#355070]">Equilibrio de Nernst (E_{ion.id})</p>
                <p className="font-bold text-[#0e9aa7]">{eIon > 0 ? '+' : ''}{fmt(eIon)} mV</p>
              </div>
              <div className="rounded-lg border border-[#cde6ea] bg-white p-3">
                <p className="text-[#355070]">Fuerza impulsora (V_m − E_{ion.id})</p>
                <p className="font-bold text-[#08203e]">{df > 0 ? '+' : ''}{fmt(df)} mV</p>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-1.5 text-xs sm:text-sm text-[#1f3652]">
              <p><strong className="text-[#08203e]">Gradiente químico:</strong> {ion.chemDir}</p>
              <p><strong className="text-[#08203e]">Gradiente eléctrico (V_m = −70 mV):</strong> {ion.elecDir}</p>
              <p><strong className="text-[#0e9aa7]">Flujo pasivo neto:</strong> {ion.netDir}</p>
              <p className="text-xs text-[#355070] pt-1">{ion.role}</p>
            </div>
          </div>
        );
      })()}

      {model === 'nernst_ghk' && (() => {
        const vm = ghkPotentialMv(pNaRel, kExt);
        const eK = nernstMv(1, kExt, 140);
        const clampedX = (v: number) => 40 + ((Math.max(-100, Math.min(60, v)) + 100) / 160) * 480;
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#08203e]">Permeabilidad relativa P_Na / P_K:</p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { val: 0.04, lbl: 'Reposo (0,04)' },
                    { val: 0.5, lbl: 'Excitación (0,5)' },
                    { val: 20, lbl: 'Pico PA (20)' },
                  ].map(p => (
                    <button key={p.val} type="button" onClick={() => setPNaRel(p.val)} className={`rounded-lg border px-2 py-1 text-xs font-semibold cursor-pointer ${Math.abs(pNaRel - p.val) < 0.001 ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e]'}`}>
                      {p.lbl}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#08203e]">Potasio extracelular [K⁺]_e (mM):</p>
                <div className="flex flex-wrap gap-1.5">
                  {[2.5, 4.0, 6.0, 8.0].map(k => (
                    <button key={k} type="button" onClick={() => setKExt(k)} className={`rounded-lg border px-2 py-1 text-xs font-semibold cursor-pointer ${Math.abs(kExt - k) < 0.01 ? 'border-[#0e9aa7] bg-[#0e9aa7] text-white' : 'border-[#cde6ea] bg-white text-[#08203e]'}`}>
                      {fmt(k, 1)} mM
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2 overflow-x-auto">
              <svg viewBox="0 0 560 95" className="w-full h-auto min-w-[300px]" role="img" aria-label={meta.title}>
                <line x1="40" y1="52" x2="520" y2="52" stroke="#64748b" strokeWidth="2" />
                {[-95, -70, -55, 0, 30, 60].map(t => (
                  <g key={t}>
                    <line x1={clampedX(t)} y1="45" x2={clampedX(t)} y2="59" stroke="#64748b" strokeWidth="1.2" />
                    <text x={clampedX(t)} y="74" textAnchor="middle" fontSize="9.5" fill="#355070">{t > 0 ? `+${t}` : t}</text>
                  </g>
                ))}
                <circle cx={clampedX(eK)} cy="52" r="5" fill="#94a3b8" />
                <circle cx={clampedX(vm)} cy="52" r="7.5" fill="#0e9aa7" stroke="#08203e" strokeWidth="2" />
                <text x={clampedX(vm)} y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="#08203e">V_m = {vm > 0 ? '+' : ''}{fmt(vm)} mV</text>
                <text x="280" y="90" textAnchor="middle" fontSize="9" fill="#355070">Eje de voltaje (mV) · Punto gris: E_K ({fmt(eK)} mV) · Punto turquesa: V_m por GHK</text>
              </svg>
            </div>
          </div>
        );
      })()}

      {model === 'action_potential_phases' && (() => {
        const phase = AP_PHASES.find(p => p.id === apPhaseId) ?? AP_PHASES[0];
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {AP_PHASES.map(p => (
                <button key={p.id} type="button" onClick={() => setApPhaseId(p.id)} className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${apPhaseId === p.id ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e] hover:bg-teal-50'}`}>
                  {p.label}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2 overflow-x-auto">
              <svg viewBox="0 0 560 185" className="w-full h-auto min-w-[300px]" role="img" aria-label={meta.title}>
                {/* Threshold dashed line */}
                <line x1="48" y1="120" x2="520" y2="120" stroke="#f59e0b" strokeDasharray="4 3" strokeWidth="1.3" />
                <text x="42" y="123" textAnchor="end" fontSize="9" fill="#b45309">−55</text>
                {/* Rest & peak ticks */}
                <line x1="48" y1="138" x2="520" y2="138" stroke="#cbd5e1" strokeWidth="1" />
                <text x="42" y="141" textAnchor="end" fontSize="9" fill="#355070">−70</text>
                <text x="42" y="34" textAnchor="end" fontSize="9" fill="#355070">+30</text>
                <line x1="48" y1="22" x2="48" y2="164" stroke="#64748b" strokeWidth="1.2" />
                <line x1="48" y1="164" x2="520" y2="164" stroke="#64748b" strokeWidth="1.2" />
                {/* Action potential curve */}
                <path
                  d="M 50 138 L 125 138 Q 150 135 168 120 L 208 32 Q 218 22 228 36 L 285 138 Q 320 160 365 148 L 430 138 L 515 138"
                  fill="none"
                  stroke="#08203e"
                  strokeWidth="2.8"
                />
                {/* Active marker */}
                <circle
                  cx={
                    phase.id === 'reposo' ? 88 :
                    phase.id === 'umbral' ? 168 :
                    phase.id === 'despol' ? 202 :
                    phase.id === 'repol' ? 260 :
                    phase.id === 'hiper' ? 330 : 285
                  }
                  cy={
                    phase.id === 'reposo' ? 138 :
                    phase.id === 'umbral' ? 120 :
                    phase.id === 'despol' ? 48 :
                    phase.id === 'repol' ? 92 :
                    phase.id === 'hiper' ? 152 : 138
                  }
                  r="7"
                  fill="#0e9aa7"
                  stroke="#08203e"
                  strokeWidth="2"
                />
                <text x="284" y="179" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#08203e">Tiempo (ms, escala esquemática)</text>
              </svg>
            </div>
            <div className="rounded-xl border border-[#cde6ea] bg-white p-3 text-xs sm:text-sm space-y-1">
              <p className="font-bold text-[#08203e]">{phase.label} ({phase.vmRange})</p>
              <p className="text-[#1f3652]"><strong className="text-[#0e9aa7]">Na⁺v:</strong> {phase.naState} · <strong className="text-[#08203e]">K⁺v:</strong> {phase.kState}</p>
              <p className="text-[#355070]">{phase.detail}</p>
            </div>
          </div>
        );
      })()}

      {model === 'atp_function_coupling' && (() => {
        const s = evaluateAtpCoupling(atpPct);
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#08203e]">Disponibilidad de ATP:</span>
              {[100, 60, 30, 10].map(v => (
                <button key={v} type="button" onClick={() => setAtpPct(v)} className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${atpPct === v ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e]'}`}>
                  {v} %
                </button>
              ))}
            </div>
            <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-3">
              <div>
                <div className="flex justify-between text-xs font-semibold text-[#08203e] mb-1">
                  <span>Actividad Na⁺/K⁺-ATPasa</span><span>{s.pumpPct} %</span>
                </div>
                <svg viewBox="0 0 300 12" className="w-full h-3" role="img" aria-label={`Actividad bomba Na/K: ${s.pumpPct}%`}>
                  <rect x="0" y="0" width="300" height="12" rx="6" fill="#e2e8f0" />
                  <rect x="0" y="0" width={Math.max(6, (s.pumpPct / 100) * 300)} height="12" rx="6" fill="#0e9aa7" />
                </svg>
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold text-[#08203e] mb-1">
                  <span>Secuestro de Ca²⁺ (SERCA / PMCA)</span><span>{s.sercaPct} %</span>
                </div>
                <svg viewBox="0 0 300 12" className="w-full h-3" role="img" aria-label={`Actividad SERCA y PMCA: ${s.sercaPct}%`}>
                  <rect x="0" y="0" width="300" height="12" rx="6" fill="#e2e8f0" />
                  <rect x="0" y="0" width={Math.max(6, (s.sercaPct / 100) * 300)} height="12" rx="6" fill="#08203e" />
                </svg>
              </div>
            </div>
            <div className={`rounded-lg border p-3 text-xs sm:text-sm ${atpPct >= 75 ? 'border-emerald-300 bg-emerald-50' : atpPct >= 40 ? 'border-amber-300 bg-amber-50' : 'border-rose-300 bg-rose-50'}`}>
              <p className="font-bold text-[#08203e]">Riesgo de edema / pérdida de gradiente: {s.swellingRisk}</p>
              <p className="text-[#1f3652] mt-1">{s.summary}</p>
            </div>
          </div>
        );
      })()}

      {model === 'gpcr_signaling_cascade' && (() => {
        const pw = SIGNALING_PATHWAYS.find(p => p.id === pathId) ?? SIGNALING_PATHWAYS[0];
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {SIGNALING_PATHWAYS.map(p => (
                <button key={p.id} type="button" onClick={() => setPathId(p.id)} className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${pathId === p.id ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e] hover:bg-teal-50'}`}>
                  {p.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                <p className="font-bold text-[#0e9aa7]">1. Receptor</p>
                <p className="text-[#1f3652] mt-1">{pw.receptor}</p>
              </div>
              <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                <p className="font-bold text-[#0e9aa7]">2. Efector</p>
                <p className="text-[#1f3652] mt-1">{pw.effector}</p>
              </div>
              <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                <p className="font-bold text-[#08203e]">3. Segundo mensajero</p>
                <p className="text-[#1f3652] mt-1">{pw.messenger}</p>
              </div>
              <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                <p className="font-bold text-[#08203e]">4. Respuesta y apagado</p>
                <p className="text-[#1f3652] mt-1">{pw.response} <em>Terminación:</em> {pw.termination}</p>
              </div>
            </div>
          </div>
        );
      })()}

      <p className="text-xs text-[#355070] border-t border-[#cde6ea] pt-2.5">{meta.note}</p>
    </section>
  );
}
