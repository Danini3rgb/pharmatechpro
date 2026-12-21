import React, { useState } from 'react';
import {
  AUDIT_CRITERIA,
  BATCH_DATASETS,
  BOTANY_VISUAL_META,
  DOSSIER_PRESETS,
  METABOLITE_FAMILIES,
  PLANT_ORGANS,
  PLANT_TISSUES,
  REF_CHROM_PEAKS,
  SAMPLE_CHROM_PROFILES,
  computeBatchStats,
  evaluateChromAt,
  scoreAuditCriteria,
  type BotanyVisualKey,
  type PlantOrganId,
} from '../data/curriculum/botanyVisuals';

function OrganSvg({ id }: { id: PlantOrganId }) {
  return (
    <svg viewBox="0 0 220 130" className="w-full max-w-[240px] h-auto mx-auto" role="img" aria-label={`Esquema original de ${id}`}>
      <rect x="4" y="4" width="212" height="122" rx="12" fill="#f0fdfa" stroke="#99f6e4" />
      {id === 'leaf' && (
        <g>
          <path d="M55,105 Q110,18 178,24 Q165,94 68,100 Z" fill="#14b8a6" fillOpacity="0.22" stroke="#0f766e" strokeWidth="2.2" />
          <path d="M35,112 L162,32" stroke="#0f766e" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M84,81 L78,56 M108,66 L104,40 M132,51 L131,31 M92,76 L122,82 M116,61 L148,66" stroke="#0f766e" strokeWidth="1.2" />
          <text x="14" y="20" fontSize="9" fill="#0f766e" fontWeight="bold">Ápice / borde</text>
          <text x="12" y="118" fontSize="9" fill="#0f766e">Pecíolo</text>
        </g>
      )}
      {id === 'root' && (
        <g>
          <line x1="20" y1="30" x2="200" y2="30" stroke="#94a3b8" strokeDasharray="4 3" />
          <path d="M110,20 L110,108" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
          <path d="M110,44 L72,62 M110,56 L148,74 M110,72 L78,88 M110,84 L142,96" stroke="#b45309" strokeWidth="2" />
          <path d="M104,108 Q110,120 116,108 Z" fill="#78350f" />
          <text x="18" y="24" fontSize="9" fill="#475569">Superficie suelo</text>
          <text x="124" y="114" fontSize="9" fill="#78350f" fontWeight="bold">Cofia</text>
        </g>
      )}
      {id === 'stem' && (
        <g>
          <rect x="96" y="18" width="28" height="96" rx="6" fill="#0d9488" fillOpacity="0.2" stroke="#0f766e" strokeWidth="2" />
          <line x1="94" y1="45" x2="126" y2="45" stroke="#0f766e" strokeWidth="2.5" />
          <line x1="94" y1="82" x2="126" y2="82" stroke="#0f766e" strokeWidth="2.5" />
          <path d="M124,45 Q150,34 158,42" fill="none" stroke="#0f766e" strokeWidth="2" />
          <path d="M96,82 Q70,70 62,79" fill="none" stroke="#0f766e" strokeWidth="2" />
          <circle cx="127" cy="40" r="3.5" fill="#0e9aa7" />
          <text x="134" y="34" fontSize="9" fill="#0f766e" fontWeight="bold">Yema axilar</text>
          <text x="132" y="66" fontSize="9" fill="#334155">Entrenudo</text>
          <text x="18" y="86" fontSize="9" fill="#0f766e" fontWeight="bold">Nudo</text>
        </g>
      )}
      {id === 'flower' && (
        <g>
          {[0, 72, 144, 216, 288].map(deg => (
            <ellipse key={deg} cx="110" cy="42" rx="13" ry="22" fill="#2dd4bf" fillOpacity="0.35" stroke="#0f766e" strokeWidth="1.4" transform={`rotate(${deg} 110 66)`} />
          ))}
          <circle cx="110" cy="66" r="14" fill="#f59e0b" fillOpacity="0.55" stroke="#b45309" strokeWidth="1.5" />
          <circle cx="110" cy="66" r="6" fill="#0f766e" />
          <text x="12" y="22" fontSize="9" fill="#0f766e" fontWeight="bold">Corola (pétalos)</text>
          <text x="136" y="108" fontSize="9" fill="#92400e">Estambres / ovario</text>
        </g>
      )}
      {id === 'fruit' && (
        <g>
          <circle cx="110" cy="66" r="44" fill="#14b8a6" fillOpacity="0.18" stroke="#0f766e" strokeWidth="2.4" />
          <circle cx="110" cy="66" r="34" fill="#99f6e4" fillOpacity="0.45" stroke="#0e9aa7" strokeWidth="1.2" strokeDasharray="3 2" />
          <circle cx="110" cy="66" r="16" fill="#fef3c7" stroke="#b45309" strokeWidth="1.8" />
          <circle cx="105" cy="62" r="3" fill="#92400e" />
          <circle cx="115" cy="70" r="3" fill="#92400e" />
          <text x="12" y="22" fontSize="9" fill="#0f766e" fontWeight="bold">Exocarpo / mesocarpo</text>
          <text x="138" y="114" fontSize="9" fill="#92400e" fontWeight="bold">Semillas</text>
        </g>
      )}
    </svg>
  );
}

export function BotanyVisual({ model }: { model: BotanyVisualKey }) {
  const meta = BOTANY_VISUAL_META[model];

  // 1. Organ comparator
  const [organId, setOrganId] = useState<PlantOrganId>('leaf');

  // 2. Tissue cross-section
  const [tissueId, setTissueId] = useState<string>('palisade');

  // 3. Metabolite families
  const [metabId, setMetabId] = useState<string>('flavonoids');

  // 4. Batch marker variability
  const [batchId, setBatchId] = useState<string>('stable_lots');
  const [minSpec, setMinSpec] = useState<number>(1.8);
  const [maxSpec, setMaxSpec] = useState<number>(2.4);

  // 5. Chromatogram comparator
  const [chromId, setChromId] = useState<string>('conforme');

  // 6. Audit panel
  const [checkedIds, setCheckedIds] = useState<string[]>([
    'latin_name',
    'traceability',
    'qc_identity',
    'contaminants',
    'evidence_label',
    'reg_status',
  ]);

  const toggleCriterion = (id: string) => {
    setCheckedIds(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  return (
    <section
      aria-label={meta.title}
      className="rounded-2xl border border-[#7cd0db] bg-[#f8fafc] p-4 sm:p-5 space-y-4"
    >
      <header className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
          Recurso interactivo · Botánica y farmacognosia (datos simulados)
        </p>
        <h5 className="text-base sm:text-lg font-bold text-[#08203e]">{meta.title}</h5>
        <p className="text-xs sm:text-sm text-[#355070]">{meta.subtitle}</p>
      </header>

      {/* 1. Plant organs */}
      {model === 'plant_organs_compare' && (() => {
        const organ = PLANT_ORGANS.find(o => o.id === organId) ?? PLANT_ORGANS[0];
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {PLANT_ORGANS.map(o => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setOrganId(o.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    o.id === organ.id ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-[#08203e] border-slate-300 hover:bg-teal-50'
                  }`}
                >
                  {o.name}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center rounded-xl border border-teal-200 bg-white p-3.5">
              <OrganSvg id={organ.id} />
              <div className="space-y-2 text-xs text-[#1f3652]">
                <p><strong>Sistema:</strong> {organ.system}</p>
                <ul className="list-disc pl-4 space-y-1">
                  {organ.characters.map(c => <li key={c}>{c}</li>)}
                </ul>
                <p><strong>Valor diagnóstico:</strong> {organ.diagnosticUse}</p>
                <p><strong>Función / rol herbario:</strong> {organ.exampleRole}</p>
              </div>
            </div>
          </div>
        );
      })()}

      {/* 2. Plant tissues */}
      {model === 'plant_tissues_micro' && (() => {
        const t = PLANT_TISSUES.find(x => x.id === tissueId) ?? PLANT_TISSUES[0];
        return (
          <div className="space-y-3">
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox="0 0 420 175" className="w-full max-w-[520px] h-auto mx-auto" role="img" aria-label="Corte transversal esquemático foliar">
                {/* Upper epidermis */}
                <rect x="20" y="16" width="380" height="22" rx="3" fill={tissueId === 'epidermis' ? '#0f766e' : '#ccfbf1'} stroke="#0f766e" strokeWidth="1.4" />
                <text x="210" y="31" textAnchor="middle" fontSize="10" fill={tissueId === 'epidermis' ? '#ffffff' : '#0f766e'} fontWeight="bold">Cutícula + epidermis adaxial</text>
                {/* Palisade parenchyma */}
                <g fill={tissueId === 'palisade' ? '#0d9488' : '#5eead4'} stroke="#0f766e" strokeWidth="1">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => (
                    <rect key={i} x={24 + i * 31} y="42" width="26" height="42" rx="4" />
                  ))}
                </g>
                {/* Spongy parenchyma */}
                <rect x="20" y="88" width="380" height="50" fill={tissueId === 'spongy' ? '#fef3c7' : '#f8fafc'} stroke="#cbd5e1" strokeDasharray="3 2" />
                <g fill={tissueId === 'spongy' ? '#f59e0b' : '#99f6e4'} stroke="#0f766e" strokeWidth="0.9">
                  <circle cx="52" cy="112" r="12" /><circle cx="92" cy="108" r="11" /><circle cx="132" cy="118" r="12" />
                  <circle cx="292" cy="110" r="12" /><circle cx="332" cy="116" r="11" /><circle cx="370" cy="108" r="12" />
                </g>
                {/* Central vascular bundle */}
                <circle cx="210" cy="112" r="24" fill="#ffffff" stroke="#08203e" strokeWidth="1.5" />
                <path d="M190,112 A20,20 0 0,1 230,112 Z" fill={tissueId === 'xylem' ? '#0369a1' : '#bae6fd'} stroke="#0369a1" />
                <path d="M190,112 A20,20 0 0,0 230,112 Z" fill={tissueId === 'phloem' ? '#be123c' : '#fecdd3'} stroke="#be123c" />
                <text x="210" y="106" textAnchor="middle" fontSize="8" fill={tissueId === 'xylem' ? '#fff' : '#0c4a6e'} fontWeight="bold">Xilema</text>
                <text x="210" y="123" textAnchor="middle" fontSize="8" fill={tissueId === 'phloem' ? '#fff' : '#881337'} fontWeight="bold">Floema</text>
                {/* Collenchyma cap */}
                <rect x="190" y="136" width="40" height="8" rx="3" fill={tissueId === 'collenchyma' ? '#78350f' : '#fcd34d'} stroke="#92400e" />
                {/* Lower epidermis + stomata */}
                <rect x="20" y="146" width="150" height="16" rx="2" fill={tissueId === 'epidermis' ? '#0f766e' : '#ccfbf1'} stroke="#0f766e" />
                <rect x="250" y="146" width="150" height="16" rx="2" fill={tissueId === 'epidermis' ? '#0f766e' : '#ccfbf1'} stroke="#0f766e" />
                <ellipse cx="210" cy="154" rx="18" ry="6" fill={tissueId === 'stomata' ? '#0e9aa7' : '#e0f2fe'} stroke="#0e9aa7" strokeWidth="1.5" />
                <text x="210" y="172" textAnchor="middle" fontSize="8" fill="#0e9aa7" fontWeight="bold">Estoma / tricomas</text>
              </svg>
            </div>
            <div className="flex flex-wrap gap-2">
              {PLANT_TISSUES.map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTissueId(item.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    item.id === t.id ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-[#08203e] border-slate-300 hover:bg-teal-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-teal-200 bg-white p-3.5 text-xs text-[#1f3652] space-y-1.5">
              <p><strong>Tejido:</strong> {t.label} · <span className="font-semibold text-teal-800">{t.group}</span></p>
              <p><strong>Función celular:</strong> {t.description}</p>
              <p><strong>Uso diagnóstico (farmacognosia):</strong> {t.diagnosticNote}</p>
            </div>
          </div>
        );
      })()}

      {/* 3. Metabolite families */}
      {model === 'metabolite_families' && (() => {
        const m = METABOLITE_FAMILIES.find(x => x.id === metabId) ?? METABOLITE_FAMILIES[0];
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {METABOLITE_FAMILIES.map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMetabId(item.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    item.id === m.id ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-[#08203e] border-slate-300 hover:bg-teal-50'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-teal-200 bg-white p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#1f3652]">
              <div><strong className="text-[#08203e]">Motivo estructural:</strong> {m.motif}</div>
              <div><strong className="text-[#08203e]">Tendencia de solubilidad:</strong> {m.solubility}</div>
              <div className="sm:col-span-2"><strong className="text-[#08203e]">Esqueleto / subfamilias:</strong> {m.skeleton}</div>
              <div className="sm:col-span-2"><strong className="text-[#08203e]">Función biológica vegetal:</strong> {m.bioRole}</div>
              <div className="sm:col-span-2 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-amber-950">
                <strong>Límite de generalización:</strong> {m.cautionLimit}
              </div>
            </div>
          </div>
        );
      })()}

      {/* 4. Batch marker variability */}
      {model === 'marker_batch_variability' && (() => {
        const ds = BATCH_DATASETS.find(d => d.id === batchId) ?? BATCH_DATASETS[0];
        const stats = computeBatchStats(ds.values, minSpec, maxSpec);
        const w = 420;
        const h = 180;
        const padL = 40;
        const padR = 16;
        const padT = 16;
        const padB = 28;
        const yMin = 1.0;
        const yMax = 3.0;
        const sy = (v: number) => h - padB - ((v - yMin) / (yMax - yMin)) * (h - padT - padB);
        const slot = (w - padL - padR) / ds.values.length;

        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {BATCH_DATASETS.map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setBatchId(item.id);
                    setMinSpec(item.defaultMin);
                    setMaxSpec(item.defaultMax);
                  }}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    item.id === ds.id ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-[#08203e] border-slate-300 hover:bg-teal-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label htmlFor="bot-min-spec" className="space-y-1">
                <span className="font-semibold text-[#08203e]">Límite inferior: {minSpec.toFixed(2)} %</span>
                <input id="bot-min-spec" type="range" min={1.2} max={2.1} step={0.05} value={minSpec} onChange={e => setMinSpec(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
              <label htmlFor="bot-max-spec" className="space-y-1">
                <span className="font-semibold text-[#08203e]">Límite superior: {maxSpec.toFixed(2)} %</span>
                <input id="bot-max-spec" type="range" min={2.1} max={2.9} step={0.05} value={maxSpec} onChange={e => setMaxSpec(Number(e.target.value))} className="w-full accent-teal-700" />
              </label>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-[520px] h-auto mx-auto" role="img" aria-label="Variabilidad de marcador entre lotes simulados">
                {/* Spec window band */}
                <rect x={padL} y={sy(maxSpec)} width={w - padL - padR} height={Math.max(2, sy(minSpec) - sy(maxSpec))} fill="#ccfbf1" fillOpacity="0.6" />
                <line x1={padL} y1={sy(maxSpec)} x2={w - padR} y2={sy(maxSpec)} stroke="#0f766e" strokeDasharray="4 3" />
                <line x1={padL} y1={sy(minSpec)} x2={w - padR} y2={sy(minSpec)} stroke="#0f766e" strokeDasharray="4 3" />
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#94a3b8" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#94a3b8" />
                {ds.values.map((v, i) => {
                  const ok = v >= minSpec && v <= maxSpec;
                  const bx = padL + i * slot + slot * 0.2;
                  const bw = slot * 0.6;
                  const by = sy(v);
                  return (
                    <g key={i}>
                      <rect x={bx} y={by} width={bw} height={h - padB - by} rx="3" fill={ok ? '#0f766e' : '#b45309'} />
                      <text x={bx + bw / 2} y={by - 4} textAnchor="middle" fontSize="9" fill="#08203e">{v.toFixed(2)}</text>
                      <text x={bx + bw / 2} y={h - padB + 13} textAnchor="middle" fontSize="9" fill="#475569">L{i + 1}</text>
                    </g>
                  );
                })}
                <text x={padL - 4} y={sy(yMax) + 4} textAnchor="end" fontSize="9" fill="#475569">3,0%</text>
                <text x={padL - 4} y={sy(2.0) + 3} textAnchor="end" fontSize="9" fill="#475569">2,0%</text>
                <text x={padL - 4} y={sy(yMin)} textAnchor="end" fontSize="9" fill="#475569">1,0%</text>
              </svg>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">Media</strong>{stats.mean.toFixed(2)} %</div>
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">DE / RSD%</strong>{stats.sd.toFixed(2)} % · {stats.rsdPct.toFixed(1)} %</div>
              <div className="rounded-lg border border-teal-200 bg-white p-2.5"><strong className="block text-[#08203e]">Conformes</strong>{stats.passCount} de {stats.n}</div>
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-amber-950"><strong className="block">Fuera de rango</strong>{stats.failCount} de {stats.n}</div>
            </div>
            <p className="text-xs text-[#355070]">{ds.contextNote}</p>
          </div>
        );
      })()}

      {/* 5. Chromatogram comparator */}
      {model === 'chromatogram_compare' && (() => {
        const sample = SAMPLE_CHROM_PROFILES.find(s => s.id === chromId) ?? SAMPLE_CHROM_PROFILES[0];
        const w = 440;
        const h = 185;
        const padL = 40;
        const padR = 16;
        const padT = 18;
        const padB = 30;
        const sx = (t: number) => padL + (t / 18) * (w - padL - padR);
        const sy = (a: number) => h - padB - (a / 100) * (h - padT - padB);
        const refPts: string[] = [];
        const smpPts: string[] = [];
        for (let i = 0; i <= 180; i++) {
          const t = (i / 180) * 18;
          refPts.push(`${sx(t).toFixed(1)},${sy(evaluateChromAt(REF_CHROM_PEAKS, t)).toFixed(1)}`);
          smpPts.push(`${sx(t).toFixed(1)},${sy(evaluateChromAt(sample.peaks, t)).toFixed(1)}`);
        }
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {SAMPLE_CHROM_PROFILES.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setChromId(p.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    p.id === sample.id ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-[#08203e] border-slate-300 hover:bg-teal-50'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-2">
              <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-[540px] h-auto mx-auto" role="img" aria-label="Comparación de cromatograma simulado de referencia y lote problema">
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#94a3b8" />
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#94a3b8" />
                <polyline points={refPts.join(' ')} fill="none" stroke="#334155" strokeWidth="1.8" strokeDasharray="5 4" />
                <polyline points={smpPts.join(' ')} fill="none" stroke="#0f766e" strokeWidth="2.4" />
                {[0, 3, 6, 9, 12, 15, 18].map(t => (
                  <text key={t} x={sx(t)} y={h - padB + 12} textAnchor="middle" fontSize="9" fill="#475569">{t}</text>
                ))}
                <text x={w - padR} y={padT + 8} textAnchor="end" fontSize="9" fill="#334155">-- Referencia certificada (sim.)</text>
                <text x={w - padR} y={padT + 20} textAnchor="end" fontSize="9" fill="#0f766e">— {sample.label}</text>
                <text x={w - padR} y={h - 4} textAnchor="end" fontSize="9" fill="#475569">Tiempo de retención t_R (min)</text>
              </svg>
            </div>
            <div className="rounded-xl border border-teal-200 bg-white p-3 space-y-1.5 text-xs text-[#1f3652]">
              <p><strong>Diagnóstico orientativo:</strong> {sample.diagnosis}</p>
              <p><strong>Límite analítico:</strong> {sample.limitation}</p>
            </div>
          </div>
        );
      })()}

      {/* 6. Documentary audit & evidence panel */}
      {model === 'evidence_traceability_panel' && (() => {
        const res = scoreAuditCriteria(checkedIds);
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {DOSSIER_PRESETS.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setCheckedIds(p.checkedIds)}
                  className="rounded-lg border border-teal-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-teal-900 hover:bg-teal-50 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
            <ul className="space-y-2 text-xs">
              {AUDIT_CRITERIA.map(c => {
                const checked = checkedIds.includes(c.id);
                return (
                  <li key={c.id} className="rounded-lg border border-slate-200 bg-white px-3 py-2">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input type="checkbox" checked={checked} onChange={() => toggleCriterion(c.id)} className="mt-0.5 accent-teal-700" />
                      <span className="flex-1 text-[#08203e]">
                        <strong>[{c.category} · {c.weight} pts]</strong> {c.label}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
            <div className="rounded-xl border border-teal-200 bg-white p-3.5 text-xs space-y-1.5">
              <p className="text-sm font-bold text-[#08203e]">
                Puntaje documental simulado: {res.score} / {res.totalWeight} ({res.pct.toFixed(0)} %)
              </p>
              <p className="font-semibold text-teal-800">{res.status}</p>
              {res.missing.length > 0 && (
                <p className="text-amber-900">
                  <strong>Brechas detectadas:</strong> {res.missing.map(m => m.category).join(', ')} ({res.missing.length} ítem{res.missing.length > 1 ? 's' : ''} pendiente{res.missing.length > 1 ? 's' : ''}).
                </p>
              )}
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
