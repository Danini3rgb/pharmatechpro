import React, { useState } from 'react';
import {
  AMINE_BASICITY,
  CARBONYL_SERIES,
  EAS_SUBSTITUENTS,
  HUCKEL_SPECIES,
  IR_SPECTRA,
  NMR_SPECTRA,
  ORGANIC_VISUAL_META,
  type OrganicVisualKey,
} from '../data/curriculum/organicChemVisuals';

function polygonPoints(cx: number, cy: number, r: number, sides: number): string {
  const pts: string[] = [];
  for (let i = 0; i < sides; i++) {
    const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(' ');
}

export function OrganicChemVisual({ model }: { model: OrganicVisualKey }) {
  const meta = ORGANIC_VISUAL_META[model];
  const [huckelId, setHuckelId] = useState<string>('benzene');
  const [easId, setEasId] = useState<'oh' | 'ch3' | 'cl' | 'no2'>('oh');
  const [carbId, setCarbId] = useState<string>('aldehyde');
  const [stereoTab, setStereoTab] = useState<'iso' | 'basicity'>('iso');
  const [baseId, setBaseId] = useState<string>('pyridine');
  const [irId, setIrId] = useState<string>('ester');
  const [nmrId, setNmrId] = useState<string>('ethanol');

  return (
    <section className="rounded-2xl border border-[#7cd0db] bg-[#f8fafc] p-4 sm:p-5 space-y-4">
      <header className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
          Esquema interactivo de química orgánica
        </p>
        <h5 className="text-base sm:text-lg font-bold text-[#08203e]">{meta.title}</h5>
        <p className="text-xs sm:text-sm text-[#355070]">{meta.subtitle}</p>
      </header>

      {model === 'huckel_aromaticity' && (() => {
        const sp = HUCKEL_SPECIES.find(s => s.id === huckelId) ?? HUCKEL_SPECIES[3];
        const badgeClass =
          sp.classification === 'Aromático'
            ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
            : sp.classification === 'Anti-aromático'
            ? 'border-rose-300 bg-rose-50 text-rose-900'
            : 'border-amber-300 bg-amber-50 text-amber-900';
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {HUCKEL_SPECIES.map(s => (
                <button key={s.id} type="button" onClick={() => setHuckelId(s.id)} className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${huckelId === s.id ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e] hover:bg-teal-50'}`}>
                  {s.name}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[190px_1fr] gap-3 items-center">
              <div className="rounded-xl border border-slate-200 bg-white p-2 flex justify-center">
                <svg viewBox="0 0 180 150" className="w-40 h-32" role="img" aria-label={sp.name}>
                  <polygon
                    points={polygonPoints(90, 72, 46, sp.sides)}
                    fill={sp.classification === 'Aromático' ? '#ccfbf1' : sp.classification === 'Anti-aromático' ? '#fee2e2' : '#fef3c7'}
                    stroke="#08203e"
                    strokeWidth="2.8"
                  />
                  {sp.classification === 'Aromático' && (
                    <circle cx="90" cy="72" r="24" fill="none" stroke="#0e9aa7" strokeWidth="2.2" strokeDasharray="5 3" />
                  )}
                  <text x="90" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill="#08203e">{sp.piElectrons} e⁻ π</text>
                  <text x="90" y="138" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#355070">{sp.formula}</text>
                </svg>
              </div>
              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex flex-wrap gap-1.5">
                  <span className={`rounded-md border px-2 py-0.5 font-bold ${badgeClass}`}>{sp.classification}</span>
                  <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5">Cíclico: {sp.cyclic ? 'Sí' : 'No'}</span>
                  <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5">Plano: {sp.planar ? 'Sí' : 'No'}</span>
                  <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5">Conjugado: {sp.conjugated ? 'Sí' : 'No'}</span>
                </div>
                <p className="rounded-lg border border-[#cde6ea] bg-white p-3 text-[#1f3652] leading-relaxed">{sp.explanation}</p>
              </div>
            </div>
          </div>
        );
      })()}

      {model === 'eas_substituent_map' && (() => {
        const sub = EAS_SUBSTITUENTS.find(s => s.id === easId) ?? EAS_SUBSTITUENTS[0];
        const cx = 100;
        const cy = 84;
        const r = 46;
        const verts = Array.from({ length: 6 }, (_, i) => {
          const a = (Math.PI * 2 * i) / 6 - Math.PI / 2;
          return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
        });
        // Vertex 0 = top (substituent), 1 & 5 = ortho, 2 & 4 = meta, 3 = para
        const preferred = sub.orientation === 'ortho-para' ? [1, 3, 5] : [2, 4];
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {EAS_SUBSTITUENTS.map(s => (
                <button key={s.id} type="button" onClick={() => setEasId(s.id)} className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${easId === s.id ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e] hover:bg-teal-50'}`}>
                  {s.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-3 items-center">
              <div className="rounded-xl border border-slate-200 bg-white p-2 flex justify-center">
                <svg viewBox="0 0 200 164" className="w-48 h-36" role="img" aria-label={`Orientación SEAr para ${sub.label}`}>
                  <polygon points={verts.map(v => `${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(' ')} fill="#f8fafc" stroke="#08203e" strokeWidth="2.6" />
                  <circle cx={cx} cy={cy} r="25" fill="none" stroke="#64748b" strokeWidth="1.8" />
                  <line x1={verts[0].x} y1={verts[0].y} x2={verts[0].x} y2="18" stroke="#08203e" strokeWidth="2.4" />
                  <text x={cx} y="14" textAnchor="middle" fontSize="11" fontWeight="700" fill="#08203e">{sub.label.split(' / ')[0]}</text>
                  {preferred.map(idx => (
                    <circle
                      key={idx}
                      cx={verts[idx].x}
                      cy={verts[idx].y}
                      r="9"
                      fill={sub.orientation === 'ortho-para' ? '#0e9aa7' : '#d97706'}
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                  ))}
                  <text x={cx} y="154" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#355070">
                    Posiciones preferentes: {sub.orientation === 'ortho-para' ? 'orto / para' : 'meta'}
                  </text>
                </svg>
              </div>
              <div className="space-y-2 text-xs sm:text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                    <p className="text-[#355070]">Reactividad frente al benceno</p>
                    <p className="font-bold text-[#08203e]">{sub.activity}</p>
                  </div>
                  <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                    <p className="text-[#355070]">Efectos electrónicos</p>
                    <p className="font-bold text-[#0e9aa7]">{sub.inductive} · {sub.resonance}</p>
                  </div>
                </div>
                <p className="rounded-lg border border-[#cde6ea] bg-white p-3 text-[#1f3652] leading-relaxed">{sub.exampleNote}</p>
              </div>
            </div>
          </div>
        );
      })()}

      {model === 'carbonyl_reactivity' && (() => {
        const entry = CARBONYL_SERIES.find(c => c.id === carbId) ?? CARBONYL_SERIES[2];
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {CARBONYL_SERIES.map(c => (
                <button key={c.id} type="button" onClick={() => setCarbId(c.id)} className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${carbId === c.id ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e] hover:bg-teal-50'}`}>
                  {c.name}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-2.5">
              <div className="flex justify-between text-xs font-semibold text-[#08203e]">
                <span>Reactividad relativa frente a nucleófilo</span>
                <span>{entry.name} (R–CO–{entry.groupZ})</span>
              </div>
              <svg viewBox="0 0 360 16" className="w-full h-4" role="img" aria-label={`Reactividad de ${entry.name}`}>
                <rect x="0" y="0" width="360" height="16" rx="8" fill="#e2e8f0" />
                <rect x="0" y="0" width={Math.max(12, (entry.reactivityScore / 100) * 360)} height="16" rx="8" fill={entry.reactivityScore > 65 ? '#0e9aa7' : '#08203e'} />
              </svg>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm pt-1">
                <p className="text-[#1f3652]"><strong className="text-[#08203e]">Mecanismo típico:</strong> {entry.reactionType}</p>
                <p className="text-[#1f3652]"><strong className="text-[#0e9aa7]">Grupo saliente:</strong> {entry.leavingGroup}</p>
              </div>
              <p className="text-xs sm:text-sm text-[#355070] border-t border-slate-200 pt-2">{entry.summary}</p>
            </div>
          </div>
        );
      })()}

      {model === 'stereochemistry_chirality' && (() => {
        const b = AMINE_BASICITY.find(a => a.id === baseId) ?? AMINE_BASICITY[2];
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setStereoTab('iso')} className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${stereoTab === 'iso' ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e]'}`}>
                Enantiómeros vs. diastereómeros
              </button>
              <button type="button" onClick={() => setStereoTab('basicity')} className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${stereoTab === 'basicity' ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e]'}`}>
                Basicidad aminas / heterociclos
              </button>
            </div>
            {stereoTab === 'iso' ? (
              <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-2">
                <svg viewBox="0 0 560 140" className="w-full h-auto min-w-[300px]" role="img" aria-label="Par de enantiómeros en espejo">
                  {/* Mirror line */}
                  <line x1="280" y1="12" x2="280" y2="128" stroke="#0e9aa7" strokeDasharray="5 4" strokeWidth="2" />
                  <text x="280" y="136" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#0e9aa7">Plano espejo</text>
                  {/* Left chiral center */}
                  <circle cx="150" cy="68" r="14" fill="#ccfbf1" stroke="#08203e" strokeWidth="2" />
                  <text x="150" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#08203e">C*</text>
                  <line x1="150" y1="54" x2="150" y2="24" stroke="#08203e" strokeWidth="2" />
                  <text x="150" y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill="#08203e">OH (1)</text>
                  <line x1="136" y1="74" x2="96" y2="96" stroke="#08203e" strokeWidth="2" />
                  <text x="80" y="102" textAnchor="middle" fontSize="10" fill="#355070">CH₃ (3)</text>
                  <line x1="164" y1="74" x2="206" y2="96" stroke="#08203e" strokeWidth="2.6" />
                  <text x="226" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0e9aa7">COOH (2)</text>
                  <text x="150" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fill="#08203e">Enantiómero A (R/S opuesto)</text>
                  {/* Right mirror image */}
                  <circle cx="410" cy="68" r="14" fill="#fef3c7" stroke="#08203e" strokeWidth="2" />
                  <text x="410" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#08203e">C*</text>
                  <line x1="410" y1="54" x2="410" y2="24" stroke="#08203e" strokeWidth="2" />
                  <text x="410" y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill="#08203e">OH (1)</text>
                  <line x1="424" y1="74" x2="464" y2="96" stroke="#08203e" strokeWidth="2" />
                  <text x="480" y="102" textAnchor="middle" fontSize="10" fill="#355070">CH₃ (3)</text>
                  <line x1="396" y1="74" x2="354" y2="96" stroke="#08203e" strokeWidth="2.6" />
                  <text x="334" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0e9aa7">COOH (2)</text>
                  <text x="410" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fill="#08203e">Enantiómero B (imagen especular)</text>
                </svg>
                <p className="text-xs text-[#355070]">
                  Regla rápida para 2 centros quirales: <strong>(R,R) y (S,S)</strong> son enantiómeros (invierten todos los centros). <strong>(R,R) y (R,S)</strong> son diastereómeros (invierten solo parte; distintas propiedades físicas).
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {AMINE_BASICITY.map(a => (
                    <button key={a.id} type="button" onClick={() => setBaseId(a.id)} className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${baseId === a.id ? 'border-[#0e9aa7] bg-[#0e9aa7] text-white' : 'border-[#cde6ea] bg-white text-[#08203e]'}`}>
                      {a.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
                <div className="rounded-xl border border-[#cde6ea] bg-white p-3 text-xs sm:text-sm space-y-1">
                  <p className="font-bold text-[#08203e]">{b.name} — pKₐH ≈ {String(b.pkaH).replace('.', ',')} (N: {b.hybridization})</p>
                  <p className="text-[#1f3652]"><strong className="text-[#0e9aa7]">Par libre:</strong> {b.lonePairStatus}</p>
                  <p className="text-[#355070]">{b.role}</p>
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {model === 'ir_spectrum_sim' && (() => {
        const sp = IR_SPECTRA[irId] ?? IR_SPECTRA.ester;
        const sx = (cm: number) => 48 + ((4000 - cm) / 3500) * 480;
        const sy = (t: number) => 24 + ((100 - t) / 100) * 126;
        // Build polyline with dips
        const pts: string[] = [];
        for (let cm = 4000; cm >= 500; cm -= 15) {
          let tr = 94;
          for (const b of sp.bands) {
            const dist = Math.abs(cm - b.cm1);
            const drop = (94 - b.transmittance) * Math.exp(-((dist * dist) / (2 * (b.width / 2.2) ** 2)));
            tr = Math.min(tr, 94 - drop);
          }
          pts.push(`${sx(cm).toFixed(1)},${sy(tr).toFixed(1)}`);
        }
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(IR_SPECTRA).map(([k, v]) => (
                <button key={k} type="button" onClick={() => setIrId(k)} className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${irId === k ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e]'}`}>
                  {v.title.split(' (')[0]}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2 overflow-x-auto">
              <svg viewBox="0 0 560 185" className="w-full h-auto min-w-[300px]" role="img" aria-label={`Espectro IR simulado de ${sp.title}`}>
                <line x1="48" y1="24" x2="48" y2="152" stroke="#64748b" strokeWidth="1.2" />
                <line x1="48" y1="152" x2="528" y2="152" stroke="#64748b" strokeWidth="1.2" />
                {[4000, 3500, 3000, 2500, 2000, 1700, 1500, 1000, 500].map(t => (
                  <g key={t}>
                    <line x1={sx(t)} y1="152" x2={sx(t)} y2="157" stroke="#64748b" strokeWidth="1" />
                    <text x={sx(t)} y="168" textAnchor="middle" fontSize="8.5" fill="#355070">{t}</text>
                  </g>
                ))}
                <polyline points={pts.join(' ')} fill="none" stroke="#08203e" strokeWidth="2.1" />
                {sp.bands.map(b => (
                  <text key={b.label} x={sx(b.cm1)} y={Math.min(148, sy(b.transmittance) + 12)} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0e9aa7">
                    {b.label}
                  </text>
                ))}
                <text x="288" y="182" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#08203e">Número de onda (cm⁻¹) · {sp.formula}</text>
              </svg>
            </div>
            <p className="rounded-lg border border-[#cde6ea] bg-white p-3 text-xs sm:text-sm text-[#1f3652]">{sp.note}</p>
          </div>
        );
      })()}

      {model === 'nmr_spectrum_sim' && (() => {
        const nmr = NMR_SPECTRA[nmrId] ?? NMR_SPECTRA.ethanol;
        const sx = (ppm: number) => 40 + ((11 - ppm) / 11) * 490;
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(NMR_SPECTRA).map(([k, v]) => (
                <button key={k} type="button" onClick={() => setNmrId(k)} className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${nmrId === k ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e]'}`}>
                  {v.title.split(' (')[0]}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2 overflow-x-auto">
              <svg viewBox="0 0 560 175" className="w-full h-auto min-w-[300px]" role="img" aria-label={`Espectro RMN 1H simulado de ${nmr.title}`}>
                <line x1="40" y1="138" x2="530" y2="138" stroke="#08203e" strokeWidth="1.5" />
                {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0].map(t => (
                  <g key={t}>
                    <line x1={sx(t)} y1="138" x2={sx(t)} y2="143" stroke="#64748b" strokeWidth="1" />
                    <text x={sx(t)} y="155" textAnchor="middle" fontSize="9" fill="#355070">{t}</text>
                  </g>
                ))}
                {nmr.peaks.map(pk => {
                  const baseX = sx(pk.ppm);
                  const spacing = 5;
                  const startX = baseX - ((pk.relHeights.length - 1) * spacing) / 2;
                  return (
                    <g key={pk.ppm}>
                      {pk.relHeights.map((h, i) => (
                        <line
                          key={i}
                          x1={startX + i * spacing}
                          y1="138"
                          x2={startX + i * spacing}
                          y2={138 - h * 92}
                          stroke="#0e9aa7"
                          strokeWidth="2.2"
                        />
                      ))}
                      <text x={baseX} y={138 - Math.max(...pk.relHeights) * 92 - 6} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#08203e">
                        {pk.integration}
                      </text>
                    </g>
                  );
                })}
                <text x="285" y="170" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#08203e">Desplazamiento químico δ (ppm) · {nmr.formula}</text>
              </svg>
            </div>
            <div className="rounded-xl border border-[#cde6ea] bg-white p-3 space-y-1.5 text-xs sm:text-sm">
              <div className="flex flex-wrap gap-2">
                {nmr.peaks.map(pk => (
                  <span key={pk.ppm} className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs">
                    <strong>{String(pk.ppm).replace('.', ',')} ppm:</strong> {pk.multiplicity}, {pk.integration} ({pk.assignment})
                  </span>
                ))}
              </div>
              <p className="text-[#08203e] pt-1"><strong>{nmr.carbons}</strong></p>
              <p className="text-[#355070]">{nmr.takeaway}</p>
            </div>
          </div>
        );
      })()}

      <p className="text-xs text-[#355070] border-t border-[#cde6ea] pt-2.5">{meta.note}</p>
    </section>
  );
}
