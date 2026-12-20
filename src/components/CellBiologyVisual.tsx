import React, { useState } from 'react';
import {
  CELL_COMPARE_ITEMS,
  CELL_CYCLE_PHASES,
  CELL_VISUAL_META,
  DOGMA_STAGES,
  type CellVisualKey,
  evaluateOsmosis,
} from '../data/curriculum/cellBiologyVisuals';

export function CellBiologyVisual({ model }: { model: CellVisualKey }) {
  const meta = CELL_VISUAL_META[model];
  const [compareId, setCompareId] = useState<string>('nucleo');
  const [extMosm, setExtMosm] = useState<number>(300);
  const [dogmaId, setDogmaId] = useState<string>('transcripcion');
  const [phaseId, setPhaseId] = useState<string>('G1');

  const compareItem = CELL_COMPARE_ITEMS.find(i => i.id === compareId) ?? CELL_COMPARE_ITEMS[0];
  const osmosis = evaluateOsmosis(extMosm, 300);
  const dogmaStage = DOGMA_STAGES.find(s => s.id === dogmaId) ?? DOGMA_STAGES[0];
  const cyclePhase = CELL_CYCLE_PHASES.find(p => p.id === phaseId) ?? CELL_CYCLE_PHASES[0];

  return (
    <section className="rounded-2xl border border-[#7cd0db] bg-[#f8fafc] p-4 sm:p-5 space-y-4">
      <header className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
          Esquema educativo interactivo
        </p>
        <h5 className="text-base sm:text-lg font-bold text-[#08203e]">{meta.title}</h5>
        <p className="text-xs sm:text-sm text-[#355070]">{meta.subtitle}</p>
      </header>

      {model === 'cell_compare' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {CELL_COMPARE_ITEMS.map(item => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCompareId(item.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                  compareId === item.id
                    ? 'border-[#08203e] bg-[#08203e] text-white'
                    : 'border-[#cde6ea] bg-white text-[#08203e] hover:bg-teal-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-2 overflow-x-auto">
            <svg viewBox="0 0 560 190" className="w-full h-auto min-w-[300px]" role="img" aria-label={meta.title}>
              {/* Procariota */}
              <rect x="24" y="34" width="210" height="118" rx="52" fill={compareId === 'pared' ? '#ccfbf1' : '#f1f5f9'} stroke="#08203e" strokeWidth="3" />
              <rect x="33" y="43" width="192" height="100" rx="44" fill="#ffffff" stroke="#0e9aa7" strokeWidth="1.5" strokeDasharray="4 3" />
              <path d="M90,94 C98,74 128,74 134,94 C140,114 166,114 170,90 C158,68 110,120 90,94 Z" fill={compareId === 'nucleo' ? '#0e9aa7' : '#94a3b8'} fillOpacity="0.35" stroke={compareId === 'nucleo' ? '#08203e' : '#64748b'} strokeWidth="1.5" />
              <circle cx="70" cy="74" r="4" fill={compareId === 'ribosomas' ? '#08203e' : '#94a3b8'} />
              <circle cx="182" cy="112" r="4" fill={compareId === 'ribosomas' ? '#08203e' : '#94a3b8'} />
              <circle cx="152" cy="68" r="4" fill={compareId === 'ribosomas' ? '#08203e' : '#94a3b8'} />
              <circle cx="88" cy="122" r="4" fill={compareId === 'ribosomas' ? '#08203e' : '#94a3b8'} />
              <text x="129" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#08203e">Procariota (~1–5 μm)</text>
              <text x="129" y="172" textAnchor="middle" fontSize="10" fill="#355070">Nucleoide · Ribosomas 70S · Pared</text>

              {/* Eucariota */}
              <ellipse cx="425" cy="94" rx="110" ry="64" fill={compareId === 'pared' ? '#ccfbf1' : '#f8fafc'} stroke="#0e9aa7" strokeWidth="2.5" />
              <circle cx="400" cy="92" r="28" fill={compareId === 'nucleo' ? '#0e9aa7' : '#cbd5e1'} fillOpacity="0.45" stroke="#08203e" strokeWidth="2" />
              <text x="400" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#08203e">Núcleo</text>
              {/* Organelos */}
              <ellipse cx="486" cy="78" rx="22" ry="11" fill={compareId === 'organelos' ? '#fde68a' : '#e2e8f0'} stroke="#08203e" strokeWidth="1.2" />
              <text x="486" y="81" textAnchor="middle" fontSize="7.5" fill="#08203e">Mitoc.</text>
              <rect x="444" y="110" width="44" height="18" rx="6" fill={compareId === 'organelos' ? '#bfdbfe' : '#e2e8f0'} stroke="#08203e" strokeWidth="1.2" />
              <text x="466" y="122" textAnchor="middle" fontSize="7.5" fill="#08203e">Golgi</text>
              <circle cx="348" cy="74" r="5" fill={compareId === 'ribosomas' ? '#08203e' : '#94a3b8'} />
              <circle cx="352" cy="116" r="5" fill={compareId === 'ribosomas' ? '#08203e' : '#94a3b8'} />
              <circle cx="445" cy="60" r="5" fill={compareId === 'ribosomas' ? '#08203e' : '#94a3b8'} />
              <text x="425" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#08203e">Eucariota (~10–100 μm)</text>
              <text x="425" y="172" textAnchor="middle" fontSize="10" fill="#355070">Núcleo · Organelos · Ribosomas 80S</text>
            </svg>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
            <div className="rounded-lg border border-[#cde6ea] bg-white p-3">
              <p className="font-bold text-[#08203e]">Procariota — {compareItem.label}</p>
              <p className="text-[#1f3652] mt-1">{compareItem.prok}</p>
            </div>
            <div className="rounded-lg border border-[#cde6ea] bg-white p-3">
              <p className="font-bold text-[#0e9aa7]">Eucariota — {compareItem.label}</p>
              <p className="text-[#1f3652] mt-1">{compareItem.euk}</p>
            </div>
          </div>
        </div>
      )}

      {model === 'membrane_transport' && (
        <div className="rounded-xl border border-slate-200 bg-white p-2 overflow-x-auto">
          <svg viewBox="0 0 560 220" className="w-full h-auto min-w-[300px]" role="img" aria-label={meta.title}>
            <text x="280" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#08203e">Exterior celular (espacio extracelular)</text>
            {/* Bicapa fosfolipídica */}
            <rect x="20" y="76" width="520" height="58" rx="6" fill="#fef3c7" fillOpacity="0.65" stroke="#d97706" strokeWidth="1.2" />
            {Array.from({ length: 24 }, (_, i) => {
              const cx = 36 + i * 21.5;
              if ((cx > 180 && cx < 236) || (cx > 316 && cx < 372) || (cx > 436 && cx < 498)) return null;
              return (
                <g key={i}>
                  <circle cx={cx} cy="78" r="6" fill="#0e9aa7" />
                  <circle cx={cx} cy="132" r="6" fill="#0e9aa7" />
                </g>
              );
            })}
            {/* Difusión simple */}
            <line x1="92" y1="36" x2="92" y2="168" stroke="#08203e" strokeWidth="2.5" markerEnd="url(#arrow-cb)" />
            <circle cx="92" cy="48" r="5" fill="#08203e" />
            <text x="92" y="184" textAnchor="middle" fontSize="10" fontWeight="700" fill="#08203e">Difusión simple</text>
            <text x="92" y="198" textAnchor="middle" fontSize="9" fill="#355070">Sin ATP · Lipofílicos</text>
            {/* Canal iónico / facilitado */}
            <rect x="184" y="64" width="18" height="82" rx="6" fill="#3b82f6" />
            <rect x="214" y="64" width="18" height="82" rx="6" fill="#3b82f6" />
            <line x1="208" y1="36" x2="208" y2="168" stroke="#1d4ed8" strokeWidth="2.5" markerEnd="url(#arrow-cb)" />
            <text x="208" y="184" textAnchor="middle" fontSize="10" fontWeight="700" fill="#08203e">Canal / facilitado</text>
            <text x="208" y="198" textAnchor="middle" fontSize="9" fill="#355070">Sin ATP · A favor de grad.</text>
            {/* Transportador (carrier) */}
            <rect x="320" y="64" width="48" height="82" rx="14" fill="#6366f1" fillOpacity="0.85" />
            <line x1="344" y1="36" x2="344" y2="168" stroke="#4338ca" strokeWidth="2.5" markerEnd="url(#arrow-cb)" />
            <text x="344" y="184" textAnchor="middle" fontSize="10" fontWeight="700" fill="#08203e">Carrier saturable</text>
            <text x="344" y="198" textAnchor="middle" fontSize="9" fill="#355070">Selectivo · Cinética Vmax</text>
            {/* Transporte activo primario */}
            <rect x="440" y="64" width="54" height="82" rx="10" fill="#08203e" />
            <text x="467" y="109" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fde047">ATP→ADP</text>
            <line x1="467" y1="168" x2="467" y2="36" stroke="#b91c1c" strokeWidth="2.5" markerEnd="url(#arrow-cb-red)" />
            <text x="467" y="184" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991b1b">Activo primario</text>
            <text x="467" y="198" textAnchor="middle" fontSize="9" fill="#355070">Con ATP · Contra grad.</text>
            <text x="280" y="214" textAnchor="middle" fontSize="10" fontWeight="600" fill="#355070">Interior celular (citosol)</text>
            <defs>
              <marker id="arrow-cb" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#08203e" />
              </marker>
              <marker id="arrow-cb-red" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#b91c1c" />
              </marker>
            </defs>
          </svg>
        </div>
      )}

      {model === 'gradient_osmosis' && (
        <div className="space-y-3">
          <label className="block space-y-1 text-xs sm:text-sm">
            <span className="flex items-center justify-between font-semibold text-[#08203e]">
              <span>Osmolaridad externa (medio)</span>
              <span className="tabular-nums text-[#0e9aa7]">{extMosm} mOsm/L (interior: 300 mOsm/L)</span>
            </span>
            <input
              type="range"
              min={100}
              max={600}
              step={10}
              value={extMosm}
              onChange={e => setExtMosm(Number(e.target.value))}
              className="w-full accent-[#0e9aa7] cursor-pointer"
            />
          </label>
          <div className="flex flex-wrap gap-1.5">
            <button type="button" onClick={() => setExtMosm(150)} className="rounded border border-[#cde6ea] bg-white px-2.5 py-1 text-xs font-semibold text-[#08203e] hover:bg-teal-50 cursor-pointer">Hipotónico (150)</button>
            <button type="button" onClick={() => setExtMosm(300)} className="rounded border border-[#cde6ea] bg-white px-2.5 py-1 text-xs font-semibold text-[#08203e] hover:bg-teal-50 cursor-pointer">Isotónico (300)</button>
            <button type="button" onClick={() => setExtMosm(500)} className="rounded border border-[#cde6ea] bg-white px-2.5 py-1 text-xs font-semibold text-[#08203e] hover:bg-teal-50 cursor-pointer">Hipertónico (500)</button>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3 grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <svg viewBox="0 0 220 120" className="w-full h-auto max-w-[240px] mx-auto" role="img" aria-label="Respuesta osmótica celular">
              <rect x="8" y="8" width="204" height="104" rx="12" fill="#eef6fa" stroke="#7cd0db" strokeWidth="1.5" />
              <ellipse
                cx="110"
                cy="60"
                rx={Math.round(42 * (osmosis.relativeVolumePct / 100))}
                ry={Math.round(28 * (osmosis.relativeVolumePct / 100))}
                fill={osmosis.tonicity === 'Hipotónica' ? '#bae6fd' : osmosis.tonicity === 'Hipertónica' ? '#fecaca' : '#99f6e4'}
                stroke="#08203e"
                strokeWidth="2"
              />
              <text x="110" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="#08203e">
                {osmosis.relativeVolumePct}% vol.
              </text>
              <text x="110" y="103" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#355070">
                Solución {osmosis.tonicity.toLowerCase()}
              </text>
            </svg>
            <div className="space-y-1.5 text-xs sm:text-sm">
              <p><strong className="text-[#08203e]">Clasificación:</strong> <span className="text-[#0e9aa7] font-bold">{osmosis.tonicity}</span></p>
              <p><strong className="text-[#08203e]">Gradiente (C_ext − C_int):</strong> {osmosis.deltaMosm > 0 ? `+${osmosis.deltaMosm}` : osmosis.deltaMosm} mOsm/L</p>
              <p><strong className="text-[#08203e]">Dirección del agua:</strong> {osmosis.waterDirection}</p>
              <p className="text-[#355070]">{osmosis.cellEffect}</p>
            </div>
          </div>
        </div>
      )}

      {model === 'central_dogma' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {DOGMA_STAGES.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setDogmaId(st.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                  dogmaId === st.id
                    ? 'border-[#08203e] bg-[#08203e] text-white'
                    : 'border-[#cde6ea] bg-white text-[#08203e] hover:bg-teal-50'
                }`}
              >
                {idx + 1}. {st.label.split(' ')[0]}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-2 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center gap-2 font-bold text-[#08203e]">
              <span>{dogmaStage.label}</span>
              <span className="rounded bg-[#eef6fa] border border-[#cde6ea] px-2 py-0.5 text-[11px] font-semibold text-[#0e9aa7]">
                {dogmaStage.location}
              </span>
            </div>
            <p className="text-[#1f3652] leading-relaxed">{dogmaStage.summary}</p>
            <p className="rounded-lg bg-teal-50 border border-teal-200 p-2.5 text-[#08203e]">
              <strong>Relación farmacológica conceptual:</strong> {dogmaStage.pharma}
            </p>
          </div>
        </div>
      )}

      {model === 'cell_cycle' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {CELL_CYCLE_PHASES.map(ph => (
              <button
                key={ph.id}
                type="button"
                onClick={() => setPhaseId(ph.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                  phaseId === ph.id
                    ? 'border-[#08203e] bg-[#08203e] text-white'
                    : 'border-[#cde6ea] bg-white text-[#08203e] hover:bg-teal-50'
                }`}
              >
                {ph.id}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3 grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <svg viewBox="0 0 220 180" className="w-full h-auto max-w-[210px] mx-auto" role="img" aria-label={meta.title}>
              <circle cx="110" cy="90" r="62" fill="none" stroke="#e2e8f0" strokeWidth="18" />
              {/* G1 */}
              <path d="M 110 28 A 62 62 0 0 1 172 90" fill="none" stroke={phaseId === 'G1' ? '#08203e' : '#0e9aa7'} strokeWidth="18" />
              {/* S */}
              <path d="M 172 90 A 62 62 0 0 1 110 152" fill="none" stroke={phaseId === 'S' ? '#08203e' : '#38bdf8'} strokeWidth="18" />
              {/* G2 */}
              <path d="M 110 152 A 62 62 0 0 1 48 90" fill="none" stroke={phaseId === 'G2' ? '#08203e' : '#6366f1'} strokeWidth="18" />
              {/* M */}
              <path d="M 48 90 A 62 62 0 0 1 110 28" fill="none" stroke={phaseId === 'M' ? '#08203e' : '#f59e0b'} strokeWidth="18" />
              <text x="150" y="54" fontSize="11" fontWeight="700" fill="#08203e">G1</text>
              <text x="150" y="138" fontSize="11" fontWeight="700" fill="#08203e">S</text>
              <text x="58" y="138" fontSize="11" fontWeight="700" fill="#08203e">G2</text>
              <text x="58" y="54" fontSize="11" fontWeight="700" fill="#08203e">M</text>
              <text x="110" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fill="#08203e">{phaseId}</text>
            </svg>
            <div className="space-y-2 text-xs sm:text-sm">
              <p className="font-bold text-[#08203e] text-sm">{cyclePhase.label}</p>
              <p className="text-[#1f3652] leading-relaxed">{cyclePhase.role}</p>
              <p className="rounded-lg bg-amber-50 border border-amber-200 p-2.5 text-amber-950">
                <strong>Punto de control:</strong> {cyclePhase.checkpoint}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
