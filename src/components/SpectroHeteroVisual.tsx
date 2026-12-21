import React, { useState } from 'react';
import {
  BASE_PRESETS,
  CHROMOPHORES,
  HETEROCYCLES,
  IR_PROFILES,
  MS_PROFILES,
  NMR_PROFILES,
  SPECTRO_META,
  computeBeerLambert,
  computeProtonation,
  type SpectroHeteroVisualKey,
} from '../data/curriculum/spectroHeteroVisuals';

export function SpectroHeteroVisual({ model }: { model: SpectroHeteroVisualKey }) {
  const meta = SPECTRO_META[model];

  // 1. Aromaticity comparator
  const [hetId, setHetId] = useState<string>('pyridine');

  // 2. Protonation
  const [pKaH, setPKaH] = useState(5.23);
  const [pH, setPH] = useState(7.4);

  // 3. IR simulated
  const [irId, setIrId] = useState<string>('pyridine_sim');
  const [selectedBandIdx, setSelectedBandIdx] = useState(0);

  // 4. UV-Vis Beer-Lambert
  const [chromId, setChromId] = useState<string>('pyridine');
  const [concMm, setConcMm] = useState(0.2); // mM -> 0.0002 M
  const [pathCm, setPathCm] = useState(1.0);

  // 5. MS isotope pattern
  const [msId, setMsId] = useState<string>('chloro_het');
  const [selectedPeakIdx, setSelectedPeakIdx] = useState(1);

  // 6. NMR simulated
  const [nmrId, setNmrId] = useState<string>('4_methylpyridine');
  const [selectedSigIdx, setSelectedSigIdx] = useState(0);

  return (
    <section className="rounded-2xl border border-[#7cd0db] bg-[#f8fafc] p-4 sm:p-5 space-y-4">
      <header className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
          Recurso interactivo · Análisis espectroscópico y heterociclos
        </p>
        <h5 className="text-base sm:text-lg font-bold text-[#08203e]">{meta.title}</h5>
        <p className="text-xs sm:text-sm text-[#355070]">{meta.subtitle}</p>
      </header>

      {model === 'heterocycle_aromaticity' && (() => {
        const h = HETEROCYCLES.find(x => x.id === hetId) ?? HETEROCYCLES[0];
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {HETEROCYCLES.map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setHetId(item.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    h.id === item.id
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-300 bg-white text-[#08203e] hover:bg-teal-50'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-teal-200 bg-white p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div><strong>Fórmula / anillo:</strong> {h.formula} · {h.ringSize}</div>
              <div><strong>Sistema π (Hückel):</strong> {h.piElectrons} e⁻ π (aromático)</div>
              <div><strong>Carácter electrónico:</strong> {h.electronicType}</div>
              <div><strong>pK_aH referencial (agua):</strong> {h.pKaH}</div>
              <div className="sm:col-span-2 border-t border-slate-100 pt-2">
                <strong>Par electrónico del heteroátomo:</strong> {h.lonePairRole}
              </div>
              <div className="sm:col-span-2 text-[#1f3652]">{h.note}</div>
            </div>
          </div>
        );
      })()}

      {model === 'heterocycle_protonation' && (() => {
        const sp = computeProtonation(pKaH, pH);
        const w = 360;
        const h = 140;
        const padL = 36;
        const padR = 14;
        const padT = 12;
        const padB = 26;
        const sx = (val: number) => padL + (val / 14) * (w - padL - padR);
        const sy = (pct: number) => h - padB - (pct / 100) * (h - padT - padB);
        const bhPts: string[] = [];
        const bPts: string[] = [];
        for (let i = 0; i <= 56; i++) {
          const xPh = (i / 56) * 14;
          const r = computeProtonation(pKaH, xPh);
          bhPts.push(`${i === 0 ? 'M' : 'L'}${sx(xPh).toFixed(1)},${sy(r.pctProtonated).toFixed(1)}`);
          bPts.push(`${i === 0 ? 'M' : 'L'}${sx(xPh).toFixed(1)},${sy(r.pctNeutral).toFixed(1)}`);
        }

        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {BASE_PRESETS.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPKaH(p.pKaH)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    Math.abs(pKaH - p.pKaH) < 0.05
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-300 bg-white text-[#08203e] hover:bg-teal-50'
                  }`}
                >
                  {p.label} ({p.pKaH.toFixed(1)})
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <label className="block space-y-1">
                <span className="font-semibold">pK_aH: {pKaH.toFixed(2)}</span>
                <input type="range" min={-4} max={10} step={0.1} value={pKaH} onChange={e => setPKaH(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold">pH del medio: {pH.toFixed(1)}</span>
                <input type="range" min={0} max={14} step={0.1} value={pH} onChange={e => setPH(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Curvas de especiación de base heterocíclica">
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={sx(pH)} y1={padT} x2={sx(pH)} y2={h - padB} stroke="#d97706" strokeDasharray="3 3" strokeWidth="1.4" />
                <path d={bhPts.join(' ')} fill="none" stroke="#08203e" strokeWidth="2.2" />
                <path d={bPts.join(' ')} fill="none" stroke="#0e9aa7" strokeWidth="2.2" />
                <text x={padL + 6} y={22} fontSize="8.5" fill="#08203e" fontWeight="bold">BH⁺ (protonada)</text>
                <text x={w - 88} y={22} fontSize="8.5" fill="#0e9aa7" fontWeight="bold">B (neutra)</text>
                <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="9.5" fill="#355070">pH acuoso (0–14)</text>
              </svg>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>% BH⁺:</strong> {sp.pctProtonated.toFixed(1)}%</div>
              <div className="rounded-lg border border-teal-200 bg-teal-50 p-2"><strong>% B neutra:</strong> {sp.pctNeutral.toFixed(1)}%</div>
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-2"><strong>pH − pK_aH:</strong> {(pH - pKaH >= 0 ? '+' : '')}{(pH - pKaH).toFixed(2)}</div>
            </div>
          </div>
        );
      })()}

      {model === 'ir_simulated_bands' && (() => {
        const prof = IR_PROFILES.find(p => p.id === irId) ?? IR_PROFILES[0];
        const activeBand = prof.bands[selectedBandIdx] ?? prof.bands[0];
        const w = 360;
        const h = 140;
        const padL = 34;
        const padR = 12;
        const padT = 14;
        const padB = 26;
        // 4000 (left) -> 500 (right)
        const sx = (cm: number) => padL + ((4000 - cm) / 3500) * (w - padL - padR);
        const sy = (tPct: number) => h - padB - (tPct / 105) * (h - padT - padB);
        const pts: string[] = [];
        for (let i = 0; i <= 140; i++) {
          const cm = 4000 - (i / 140) * 3500;
          let drop = 0;
          for (const b of prof.bands) {
            const g = b.depth * Math.exp(-Math.pow((cm - b.cm1) / b.width, 2));
            drop = Math.max(drop, g);
          }
          const tPct = Math.max(8, 97 - drop * 88);
          pts.push(`${i === 0 ? 'M' : 'L'}${sx(cm).toFixed(1)},${sy(tPct).toFixed(1)}`);
        }

        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {IR_PROFILES.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => { setIrId(p.id); setSelectedBandIdx(0); }}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    prof.id === p.id
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-300 bg-white text-[#08203e] hover:bg-teal-50'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label={`Espectro IR simulado de ${prof.name}`}>
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <path d={pts.join(' ')} fill="none" stroke="#08203e" strokeWidth="1.8" />
                {prof.bands.map((b, idx) => (
                  <g key={b.cm1}>
                    <line
                      x1={sx(b.cm1)}
                      y1={padT}
                      x2={sx(b.cm1)}
                      y2={h - padB}
                      stroke={idx === selectedBandIdx ? '#d97706' : '#cbd5e1'}
                      strokeDasharray="3 3"
                      strokeWidth={idx === selectedBandIdx ? '1.6' : '0.9'}
                    />
                  </g>
                ))}
                <text x={padL} y={h - 6} fontSize="8.5" fill="#475569">4000</text>
                <text x={sx(2000)} y={h - 6} textAnchor="middle" fontSize="8.5" fill="#475569">2000 cm⁻¹</text>
                <text x={w - padR} y={h - 6} textAnchor="end" fontSize="8.5" fill="#475569">500</text>
              </svg>
            </div>
            <div className="flex flex-wrap gap-2">
              {prof.bands.map((b, idx) => (
                <button
                  key={b.cm1}
                  type="button"
                  onClick={() => setSelectedBandIdx(idx)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                    idx === selectedBandIdx
                      ? 'border-amber-600 bg-amber-100 text-amber-950'
                      : 'border-slate-300 bg-white text-[#08203e]'
                  }`}
                >
                  {b.cm1} cm⁻¹ ({b.label})
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs space-y-1">
              <p><strong>Banda seleccionada:</strong> {activeBand.cm1} cm⁻¹ — {activeBand.assignment}</p>
              <p className="text-amber-950"><strong>Limitación interpretativa:</strong> {activeBand.limitation}</p>
            </div>
          </div>
        );
      })()}

      {model === 'uv_vis_beer_lambert' && (() => {
        const ch = CHROMOPHORES.find(c => c.id === chromId) ?? CHROMOPHORES[0];
        const res = computeBeerLambert(ch.epsilon, pathCm, concMm / 1000);
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {CHROMOPHORES.map(c => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setChromId(c.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    ch.id === c.id
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-300 bg-white text-[#08203e] hover:bg-teal-50'
                  }`}
                >
                  {c.name} ({c.lambdaMaxNm} nm)
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <label className="block space-y-1">
                <span className="font-semibold">Concentración c: {concMm.toFixed(2)} mM</span>
                <input type="range" min={0.02} max={0.6} step={0.02} value={concMm} onChange={e => setConcMm(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold">Paso óptico b: {pathCm.toFixed(1)} cm</span>
                <input type="range" min={0.5} max={2.0} step={0.5} value={pathCm} onChange={e => setPathCm(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>ε (λmax):</strong> {ch.epsilon}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>λmax:</strong> {ch.lambdaMaxNm} nm</div>
              <div className="rounded-lg border border-teal-200 bg-teal-50 p-2"><strong>A = ε·b·c:</strong> {res.absorbance.toFixed(3)}</div>
              <div className="rounded-lg border border-slate-200 bg-white p-2"><strong>%T:</strong> {res.transmittancePct.toFixed(1)}%</div>
            </div>
            <p className="text-xs text-[#1f3652]"><strong>Transición:</strong> {ch.transition}. {res.warning}</p>
          </div>
        );
      })()}

      {model === 'ms_isotope_pattern' && (() => {
        const prof = MS_PROFILES.find(p => p.id === msId) ?? MS_PROFILES[1];
        const peak = prof.peaks[selectedPeakIdx] ?? prof.peaks[0];
        const minMz = Math.min(...prof.peaks.map(p => p.mz)) - 10;
        const maxMz = Math.max(...prof.peaks.map(p => p.mz)) + 10;
        const w = 360;
        const h = 140;
        const padL = 34;
        const padR = 14;
        const padT = 14;
        const padB = 26;
        const sx = (mz: number) => padL + ((mz - minMz) / (maxMz - minMz)) * (w - padL - padR);
        const sy = (ri: number) => h - padB - (ri / 110) * (h - padT - padB);

        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {MS_PROFILES.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => { setMsId(p.id); setSelectedPeakIdx(Math.min(1, p.peaks.length - 1)); }}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    prof.id === p.id
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-300 bg-white text-[#08203e] hover:bg-teal-50'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label={`Espectro de masas simulado de ${prof.name}`}>
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#64748b" strokeWidth="1.2" />
                {prof.peaks.map((pk, idx) => (
                  <g key={pk.mz}>
                    <line
                      x1={sx(pk.mz)}
                      y1={h - padB}
                      x2={sx(pk.mz)}
                      y2={sy(pk.relInt)}
                      stroke={idx === selectedPeakIdx ? '#d97706' : '#08203e'}
                      strokeWidth={idx === selectedPeakIdx ? '4' : '2.8'}
                    />
                    <text x={sx(pk.mz)} y={sy(pk.relInt) - 4} textAnchor="middle" fontSize="8" fill="#08203e">{pk.mz}</text>
                  </g>
                ))}
                <text x={w / 2} y={h - 6} textAnchor="middle" fontSize="9.5" fill="#355070">Relación masa/carga (m/z) · {prof.mode}</text>
              </svg>
            </div>
            <div className="flex flex-wrap gap-2">
              {prof.peaks.map((pk, idx) => (
                <button
                  key={pk.mz}
                  type="button"
                  onClick={() => setSelectedPeakIdx(idx)}
                  className={`rounded-lg border px-2 py-1 text-xs font-semibold cursor-pointer ${
                    idx === selectedPeakIdx
                      ? 'border-amber-600 bg-amber-100 text-amber-950'
                      : 'border-slate-300 bg-white text-[#08203e]'
                  }`}
                >
                  {pk.label} ({pk.relInt}%)
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-teal-200 bg-white p-3 text-xs space-y-1">
              <p><strong>Pico m/z {peak.mz}:</strong> {peak.note}</p>
              <p className="text-[#355070]">{prof.interpretation}</p>
            </div>
          </div>
        );
      })()}

      {model === 'nmr_simulated_spectrum' && (() => {
        const prof = NMR_PROFILES.find(p => p.id === nmrId) ?? NMR_PROFILES[1];
        const sig = prof.signals[selectedSigIdx] ?? prof.signals[0];
        const w = 360;
        const h = 132;
        const padL = 20;
        const padR = 20;
        const padT = 18;
        const padB = 26;
        // 10 ppm (left) -> 0 ppm (right)
        const sx = (ppm: number) => padL + ((10 - ppm) / 10) * (w - padL - padR);
        const baseY = h - padB;

        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {NMR_PROFILES.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => { setNmrId(p.id); setSelectedSigIdx(0); }}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    prof.id === p.id
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-300 bg-white text-[#08203e] hover:bg-teal-50'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label={`Espectro RMN 1H simulado de ${prof.name}`}>
                <line x1={padL} y1={baseY} x2={w - padR} y2={baseY} stroke="#64748b" strokeWidth="1.2" />
                {prof.signals.map((s, idx) => {
                  const barH = 22 + s.integration * 18;
                  const x = sx(s.ppm);
                  return (
                    <g key={s.label}>
                      <line
                        x1={x}
                        y1={baseY}
                        x2={x}
                        y2={Math.max(padT, baseY - barH)}
                        stroke={idx === selectedSigIdx ? '#d97706' : '#08203e'}
                        strokeWidth={idx === selectedSigIdx ? '3.4' : '2.2'}
                      />
                      <text x={x} y={Math.max(padT - 4, baseY - barH - 4)} textAnchor="middle" fontSize="8" fill="#08203e">
                        {s.integration}H ({s.multiplicity})
                      </text>
                    </g>
                  );
                })}
                <text x={padL} y={h - 6} fontSize="8.5" fill="#475569">10</text>
                <text x={sx(5)} y={h - 6} textAnchor="middle" fontSize="8.5" fill="#475569">5 ppm (δ)</text>
                <text x={w - padR} y={h - 6} textAnchor="end" fontSize="8.5" fill="#475569">0</text>
              </svg>
            </div>
            <div className="flex flex-wrap gap-2">
              {prof.signals.map((s, idx) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setSelectedSigIdx(idx)}
                  className={`rounded-lg border px-2 py-1 text-xs font-semibold cursor-pointer ${
                    idx === selectedSigIdx
                      ? 'border-amber-600 bg-amber-100 text-amber-950'
                      : 'border-slate-300 bg-white text-[#08203e]'
                  }`}
                >
                  δ {s.ppm.toFixed(2)} ({s.integration}H, {s.multiplicity})
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-teal-200 bg-white p-3 text-xs space-y-1">
              <p><strong>{sig.label} · {sig.jHint}:</strong> {sig.assignment}</p>
              <p><strong>{prof.c13CountNote}</strong></p>
              <p className="text-[#475569]"><strong>Límite de ambigüedad:</strong> {prof.ambiguityNote}</p>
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
