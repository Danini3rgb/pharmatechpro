import React, { useState } from 'react';
import {
  HISTOGRAM_MASS_DATA,
  STAT_CHART_META,
  type StatChartKey,
  buildHistogram,
  computeAnovaDemo,
  computeBoxplot,
  computeLinearRegression,
  computeNormalCI,
  normalCDF,
  normalPDF,
} from '../data/curriculum/statisticsCharts';

const fmt = (n: number, d = 2) => n.toFixed(d).replace('.', ',');

export function StatisticsInteractiveChart({ model }: { model: StatChartKey }) {
  const meta = STAT_CHART_META[model];
  const [binWidth, setBinWidth] = useState<number>(4);
  const [extraValue, setExtraValue] = useState<number>(104.0);
  const [zVal, setZVal] = useState<number>(1.96);
  const [normalMode, setNormalMode] = useState<'left' | 'central'>('central');
  const [ciN, setCiN] = useState<number>(36);
  const [ciSigma, setCiSigma] = useState<number>(12);
  const [ciLevel, setCiLevel] = useState<95 | 99>(95);
  const [regOutlier, setRegOutlier] = useState<boolean>(false);
  const [predX, setPredX] = useState<number>(7);
  const [anovaSep, setAnovaSep] = useState<number>(2.0);
  const [anovaSpread, setAnovaSpread] = useState<number>(1.2);

  return (
    <section className="rounded-2xl border border-[#7cd0db] bg-[#f8fafc] p-4 sm:p-5 space-y-4">
      <header className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">
          Gráfico interactivo
        </p>
        <h5 className="text-base sm:text-lg font-bold text-[#08203e]">{meta.title}</h5>
        <p className="text-xs sm:text-sm text-[#355070]">{meta.subtitle}</p>
      </header>

      {model === 'histogram_bins' && (() => {
        const bins = buildHistogram(HISTOGRAM_MASS_DATA, binWidth);
        const maxCount = Math.max(...bins.map(b => b.count), 1);
        const peak = bins.reduce((best, b) => (b.count > best.count ? b : best), bins[0]);
        const svgW = 560;
        const svgH = 210;
        const padL = 44;
        const padR = 20;
        const padT = 18;
        const padB = 42;
        const plotW = svgW - padL - padR;
        const plotH = svgH - padT - padB;
        const barW = plotW / bins.length;
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#08203e]">Ancho de intervalo:</span>
              {[2, 4, 5, 10].map(w => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setBinWidth(w)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    binWidth === w
                      ? 'border-[#08203e] bg-[#08203e] text-white'
                      : 'border-[#cde6ea] bg-white text-[#08203e] hover:bg-teal-50'
                  }`}
                >
                  {w} mg
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2 overflow-x-auto">
              <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto min-w-[300px]" role="img" aria-label={meta.title}>
                <line x1={padL} y1={padT + plotH} x2={padL + plotW} y2={padT + plotH} stroke="#64748b" strokeWidth="1.2" />
                <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#64748b" strokeWidth="1.2" />
                {[0, Math.ceil(maxCount / 2), maxCount].map(tick => {
                  const y = padT + plotH - (tick / maxCount) * plotH;
                  return (
                    <g key={tick}>
                      <line x1={padL - 4} y1={y} x2={padL + plotW} y2={y} stroke="#e2e8f0" strokeWidth="1" />
                      <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#355070">{tick}</text>
                    </g>
                  );
                })}
                {bins.map((b, i) => {
                  const bh = (b.count / maxCount) * plotH;
                  const x = padL + i * barW + 2;
                  const y = padT + plotH - bh;
                  const isPeak = b === peak;
                  return (
                    <g key={`${b.start}-${b.end}`}>
                      <rect
                        x={x}
                        y={y}
                        width={Math.max(barW - 4, 4)}
                        height={bh}
                        rx="3"
                        fill={isPeak ? '#0e9aa7' : '#08203e'}
                        fillOpacity={isPeak ? 0.92 : 0.72}
                      />
                      {b.count > 0 && (
                        <text x={x + Math.max(barW - 4, 4) / 2} y={y - 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#08203e">
                          {b.count}
                        </text>
                      )}
                      <text x={x + Math.max(barW - 4, 4) / 2} y={padT + plotH + 15} textAnchor="middle" fontSize="8.5" fill="#355070">
                        {b.start}–{b.end}
                      </text>
                    </g>
                  );
                })}
                <text x={padL + plotW / 2} y={svgH - 6} textAnchor="middle" fontSize="10" fontWeight="600" fill="#08203e">
                  Masa de comprimido (mg)
                </text>
                <text x="14" y={padT + plotH / 2} textAnchor="middle" fontSize="10" fontWeight="600" fill="#08203e" transform={`rotate(-90 14 ${padT + plotH / 2})`}>
                  Frecuencia
                </text>
              </svg>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs sm:text-sm">
              <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                <p className="text-[#355070]">Clases generadas</p>
                <p className="font-bold text-[#08203e]">{bins.length} intervalos de {binWidth} mg</p>
              </div>
              <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                <p className="text-[#355070]">Clase modal</p>
                <p className="font-bold text-[#0e9aa7]">[{peak.start}, {peak.end}) mg ({peak.count} datos)</p>
              </div>
              <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                <p className="text-[#355070]">Total observaciones</p>
                <p className="font-bold text-[#08203e]">n = {HISTOGRAM_MASS_DATA.length} comprimidos</p>
              </div>
            </div>
          </div>
        );
      })()}

      {model === 'boxplot_outliers' && (() => {
        const bp = computeBoxplot(extraValue);
        const minAxis = 97;
        const maxAxis = 113;
        const scaleX = (v: number) => 40 + ((v - minAxis) / (maxAxis - minAxis)) * 480;
        const hasOutlier = bp.outliers.length > 0;
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#08203e]">11.º dato editable (%):</span>
              {[99.8, 102.0, 104.0, 108.5, 112.0].map(val => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setExtraValue(val)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    Math.abs(extraValue - val) < 0.01
                      ? 'border-[#08203e] bg-[#08203e] text-white'
                      : 'border-[#cde6ea] bg-white text-[#08203e] hover:bg-teal-50'
                  }`}
                >
                  {fmt(val, 1)} %
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2 overflow-x-auto">
              <svg viewBox="0 0 560 155" className="w-full h-auto min-w-[300px]" role="img" aria-label={meta.title}>
                {/* Axis */}
                <line x1="40" y1="112" x2="520" y2="112" stroke="#64748b" strokeWidth="1.2" />
                {[98, 100, 102, 104, 106, 108, 110, 112].map(tick => (
                  <g key={tick}>
                    <line x1={scaleX(tick)} y1="108" x2={scaleX(tick)} y2="116" stroke="#64748b" strokeWidth="1" />
                    <text x={scaleX(tick)} y="130" textAnchor="middle" fontSize="9.5" fill="#355070">{tick}%</text>
                  </g>
                ))}
                {/* Tukey fences */}
                <line x1={scaleX(Math.max(minAxis, bp.lowerFence))} y1="26" x2={scaleX(Math.max(minAxis, bp.lowerFence))} y2="104" stroke="#f59e0b" strokeDasharray="4 3" strokeWidth="1.2" />
                <line x1={scaleX(Math.min(maxAxis, bp.upperFence))} y1="26" x2={scaleX(Math.min(maxAxis, bp.upperFence))} y2="104" stroke="#f59e0b" strokeDasharray="4 3" strokeWidth="1.2" />
                <text x={scaleX(Math.min(maxAxis, bp.upperFence))} y="20" textAnchor="middle" fontSize="8.5" fill="#b45309">Lím. sup.</text>
                {/* Whiskers */}
                <line x1={scaleX(bp.whiskerLow)} y1="68" x2={scaleX(bp.q1)} y2="68" stroke="#08203e" strokeWidth="2" />
                <line x1={scaleX(bp.q3)} y1="68" x2={scaleX(bp.whiskerHigh)} y2="68" stroke="#08203e" strokeWidth="2" />
                <line x1={scaleX(bp.whiskerLow)} y1="54" x2={scaleX(bp.whiskerLow)} y2="82" stroke="#08203e" strokeWidth="2" />
                <line x1={scaleX(bp.whiskerHigh)} y1="54" x2={scaleX(bp.whiskerHigh)} y2="82" stroke="#08203e" strokeWidth="2" />
                {/* Box */}
                <rect x={scaleX(bp.q1)} y="46" width={Math.max(scaleX(bp.q3) - scaleX(bp.q1), 4)} height="44" fill="#ccfbf1" stroke="#0e9aa7" strokeWidth="2.2" rx="3" />
                {/* Median */}
                <line x1={scaleX(bp.median)} y1="46" x2={scaleX(bp.median)} y2="90" stroke="#08203e" strokeWidth="3" />
                {/* Mean diamond */}
                <circle cx={scaleX(bp.mean)} cy="68" r="4.5" fill="#dc2626" />
                {/* Outliers */}
                {bp.outliers.map((o, i) => (
                  <circle key={i} cx={scaleX(o)} cy="68" r="6" fill="#fef2f2" stroke="#dc2626" strokeWidth="2.2" />
                ))}
                <text x="280" y="148" textAnchor="middle" fontSize="9.5" fill="#355070">
                  Caja: Q1–Q3 · Línea negra: mediana · Punto rojo: media · Círculo hueco: valor atípico
                </text>
              </svg>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                <p className="text-[#355070]">Q1 / Mediana / Q3</p>
                <p className="font-bold text-[#08203e]">{fmt(bp.q1)} / {fmt(bp.median)} / {fmt(bp.q3)} %</p>
              </div>
              <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                <p className="text-[#355070]">RIC (Q3 − Q1)</p>
                <p className="font-bold text-[#0e9aa7]">{fmt(bp.iqr)} %</p>
              </div>
              <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                <p className="text-[#355070]">Media vs. DE</p>
                <p className="font-bold text-[#08203e]">{fmt(bp.mean)} % (DE {fmt(bp.sd)})</p>
              </div>
              <div className={`rounded-lg border p-2.5 ${hasOutlier ? 'border-rose-300 bg-rose-50' : 'border-emerald-300 bg-emerald-50'}`}>
                <p className="text-[#355070]">Estado Tukey</p>
                <p className={`font-bold ${hasOutlier ? 'text-rose-800' : 'text-emerald-800'}`}>
                  {hasOutlier ? `Atípico: ${bp.outliers.map(o => fmt(o, 1)).join(', ')} %` : 'Sin valores atípicos'}
                </p>
              </div>
            </div>
          </div>
        );
      })()}

      {model === 'normal_area' && (() => {
        const pts: string[] = [];
        const shadedPts: string[] = [];
        const zMin = -3.5;
        const zMax = 3.5;
        const toX = (z: number) => 40 + ((z - zMin) / (zMax - zMin)) * 480;
        const toY = (d: number) => 165 - (d / 0.42) * 135;
        const steps = 140;
        for (let i = 0; i <= steps; i++) {
          const z = zMin + (i / steps) * (zMax - zMin);
          const x = toX(z);
          const y = toY(normalPDF(z));
          pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
          const inside = normalMode === 'left' ? z <= zVal : z >= -Math.abs(zVal) && z <= Math.abs(zVal);
          if (inside) shadedPts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
        }
        const shadeStart = normalMode === 'left' ? toX(zMin) : toX(-Math.abs(zVal));
        const shadeEnd = normalMode === 'left' ? toX(zVal) : toX(Math.abs(zVal));
        const prob =
          normalMode === 'left'
            ? normalCDF(zVal)
            : normalCDF(Math.abs(zVal)) - normalCDF(-Math.abs(zVal));
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setNormalMode('central')}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                  normalMode === 'central'
                    ? 'border-[#08203e] bg-[#08203e] text-white'
                    : 'border-[#cde6ea] bg-white text-[#08203e]'
                }`}
              >
                Intervalo central ±z
              </button>
              <button
                type="button"
                onClick={() => setNormalMode('left')}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                  normalMode === 'left'
                    ? 'border-[#08203e] bg-[#08203e] text-white'
                    : 'border-[#cde6ea] bg-white text-[#08203e]'
                }`}
              >
                Cola acumulada Z ≤ z
              </button>
              <div className="flex flex-wrap gap-1.5 ml-auto">
                {[1.0, 1.645, 1.96, 2.576].map(val => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setZVal(val)}
                    className={`rounded-lg border px-2 py-1 text-xs font-semibold cursor-pointer ${
                      Math.abs(zVal - val) < 0.005
                        ? 'border-[#0e9aa7] bg-[#0e9aa7] text-white'
                        : 'border-[#cde6ea] bg-white text-[#08203e]'
                    }`}
                  >
                    z = {fmt(val, val === 1 ? 1 : val === 1.96 ? 2 : 3)}
                  </button>
                ))}
              </div>
            </div>
            <label className="block text-xs font-semibold text-[#08203e]">
              Ajuste fino de z: <span className="text-[#0e9aa7]">{fmt(zVal, 2)}</span>
              <input
                type="range"
                min={normalMode === 'left' ? -3 : 0.2}
                max={3}
                step={0.05}
                value={zVal}
                onChange={e => setZVal(parseFloat(e.target.value))}
                className="mt-1 w-full accent-[#0e9aa7]"
                aria-label="Valor z de la distribución normal estándar"
              />
            </label>
            <div className="rounded-xl border border-slate-200 bg-white p-2 overflow-x-auto">
              <svg viewBox="0 0 560 198" className="w-full h-auto min-w-[300px]" role="img" aria-label={meta.title}>
                <polygon
                  points={`${shadeStart.toFixed(1)},165 ${shadedPts.join(' ')} ${shadeEnd.toFixed(1)},165`}
                  fill="#0e9aa7"
                  fillOpacity="0.28"
                />
                <polyline points={pts.join(' ')} fill="none" stroke="#08203e" strokeWidth="2.4" />
                <line x1="40" y1="165" x2="520" y2="165" stroke="#64748b" strokeWidth="1.2" />
                {[-3, -2, -1, 0, 1, 2, 3].map(tick => (
                  <g key={tick}>
                    <line x1={toX(tick)} y1="162" x2={toX(tick)} y2="170" stroke="#64748b" strokeWidth="1" />
                    <text x={toX(tick)} y="184" textAnchor="middle" fontSize="9.5" fill="#355070">{tick}</text>
                  </g>
                ))}
                <text x="280" y="195" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#08203e">
                  Valor estandarizado z
                </text>
              </svg>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
              <div className="rounded-lg border border-[#cde6ea] bg-white p-3">
                <p className="text-[#355070]">
                  {normalMode === 'left'
                    ? `Probabilidad acumulada P(Z ≤ ${fmt(zVal, 2)})`
                    : `Probabilidad central P(−${fmt(Math.abs(zVal), 2)} ≤ Z ≤ ${fmt(Math.abs(zVal), 2)})`}
                </p>
                <p className="text-lg font-bold text-[#0e9aa7]">{fmt(prob * 100, 2)} % ({fmt(prob, 4)})</p>
              </div>
              <div className="rounded-lg border border-[#cde6ea] bg-white p-3">
                <p className="text-[#355070]">Área complementaria (fuera del sombreado)</p>
                <p className="text-lg font-bold text-[#08203e]">{fmt((1 - prob) * 100, 2)} % ({fmt(1 - prob, 4)})</p>
              </div>
            </div>
          </div>
        );
      })()}

      {model === 'ci_sample_size' && (() => {
        const ci = computeNormalCI(ciN, ciSigma, ciLevel, -6.0);
        const minX = -16;
        const maxX = 4;
        const sx = (v: number) => 40 + ((v - minX) / (maxX - minX)) * 480;
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="flex flex-wrap items-center gap-1">
                <span className="text-xs font-semibold text-[#08203e] mr-1">n:</span>
                {[16, 25, 36, 64, 144].map(n => (
                  <button key={n} type="button" onClick={() => setCiN(n)} className={`rounded-md border px-2 py-1 text-xs font-semibold cursor-pointer ${ciN === n ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e]'}`}>
                    {n}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-1">
                <span className="text-xs font-semibold text-[#08203e] mr-1">σ:</span>
                {[8, 12, 16].map(s => (
                  <button key={s} type="button" onClick={() => setCiSigma(s)} className={`rounded-md border px-2 py-1 text-xs font-semibold cursor-pointer ${ciSigma === s ? 'border-[#08203e] bg-[#08203e] text-white' : 'border-[#cde6ea] bg-white text-[#08203e]'}`}>
                    {s}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-1">
                <span className="text-xs font-semibold text-[#08203e] mr-1">Conf.:</span>
                {([95, 99] as const).map(lv => (
                  <button key={lv} type="button" onClick={() => setCiLevel(lv)} className={`rounded-md border px-2 py-1 text-xs font-semibold cursor-pointer ${ciLevel === lv ? 'border-[#0e9aa7] bg-[#0e9aa7] text-white' : 'border-[#cde6ea] bg-white text-[#08203e]'}`}>
                    {lv} %
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2 overflow-x-auto">
              <svg viewBox="0 0 560 120" className="w-full h-auto min-w-[300px]" role="img" aria-label={meta.title}>
                <line x1="40" y1="80" x2="520" y2="80" stroke="#64748b" strokeWidth="1.2" />
                {[-16, -12, -8, -4, 0, 4].map(tick => (
                  <g key={tick}>
                    <line x1={sx(tick)} y1="76" x2={sx(tick)} y2="84" stroke="#64748b" strokeWidth="1" />
                    <text x={sx(tick)} y="98" textAnchor="middle" fontSize="9.5" fill="#355070">{tick}</text>
                  </g>
                ))}
                {/* Null value line */}
                <line x1={sx(0)} y1="18" x2={sx(0)} y2="82" stroke="#dc2626" strokeDasharray="4 3" strokeWidth="1.6" />
                <text x={sx(0)} y="14" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#dc2626">H₀: 0</text>
                {/* CI bar */}
                <line x1={sx(Math.max(minX, ci.lower))} y1="48" x2={sx(Math.min(maxX, ci.upper))} y2="48" stroke="#0e9aa7" strokeWidth="5" strokeLinecap="round" />
                <line x1={sx(Math.max(minX, ci.lower))} y1="36" x2={sx(Math.max(minX, ci.lower))} y2="60" stroke="#0e9aa7" strokeWidth="2.4" />
                <line x1={sx(Math.min(maxX, ci.upper))} y1="36" x2={sx(Math.min(maxX, ci.upper))} y2="60" stroke="#0e9aa7" strokeWidth="2.4" />
                <circle cx={sx(ci.xBar)} cy="48" r="6" fill="#08203e" />
                <text x="280" y="114" textAnchor="middle" fontSize="9.5" fill="#08203e">Cambio medio en presión arterial sistólica (mmHg)</text>
              </svg>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs sm:text-sm">
              <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                <p className="text-[#355070]">Error estándar (σ/√n)</p>
                <p className="font-bold text-[#08203e]">{fmt(ci.se)} mmHg</p>
              </div>
              <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                <p className="text-[#355070]">IC {ciLevel} %</p>
                <p className="font-bold text-[#0e9aa7]">[{fmt(ci.lower)} ; {fmt(ci.upper)}] mmHg</p>
              </div>
              <div className={`rounded-lg border p-2.5 ${ci.excludesZero ? 'border-emerald-300 bg-emerald-50' : 'border-amber-300 bg-amber-50'}`}>
                <p className="text-[#355070]">Frente a H₀: μ = 0</p>
                <p className={`font-bold ${ci.excludesZero ? 'text-emerald-800' : 'text-amber-900'}`}>
                  {ci.excludesZero ? 'Excluye 0 (estadíst. significativo)' : 'Incluye 0 (no significativo)'}
                </p>
              </div>
            </div>
          </div>
        );
      })()}

      {model === 'regression_scatter' && (() => {
        const reg = computeLinearRegression(regOutlier);
        const yHat = reg.intercept + reg.slope * predX;
        const sx = (x: number) => 48 + (x / 14) * 470;
        const sy = (y: number) => 176 - (y / 70) * 150;
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setRegOutlier(v => !v)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  regOutlier
                    ? 'border-rose-700 bg-rose-700 text-white'
                    : 'border-[#cde6ea] bg-white text-[#08203e] hover:bg-teal-50'
                }`}
              >
                {regOutlier ? 'Quitar punto atípico (12 ; 44,0)' : 'Añadir punto atípico (12 ; 44,0)'}
              </button>
              <label className="flex-1 min-w-[200px] text-xs font-semibold text-[#08203e]">
                Predecir en x₀ = <span className="text-[#0e9aa7]">{fmt(predX, 1)} μg/mL</span>
                <input
                  type="range"
                  min={2}
                  max={12}
                  step={0.5}
                  value={predX}
                  onChange={e => setPredX(parseFloat(e.target.value))}
                  className="mt-1 w-full accent-[#0e9aa7]"
                  aria-label="Concentración x0 para predicción"
                />
              </label>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2 overflow-x-auto">
              <svg viewBox="0 0 560 210" className="w-full h-auto min-w-[300px]" role="img" aria-label={meta.title}>
                <line x1="48" y1="176" x2="518" y2="176" stroke="#64748b" strokeWidth="1.2" />
                <line x1="48" y1="26" x2="48" y2="176" stroke="#64748b" strokeWidth="1.2" />
                {[0, 2, 4, 6, 8, 10, 12, 14].map(t => (
                  <text key={t} x={sx(t)} y="191" textAnchor="middle" fontSize="9" fill="#355070">{t}</text>
                ))}
                {[0, 20, 40, 60].map(t => (
                  <g key={t}>
                    <line x1="44" y1={sy(t)} x2="518" y2={sy(t)} stroke="#e2e8f0" strokeWidth="1" />
                    <text x="40" y={sy(t) + 3} textAnchor="end" fontSize="9" fill="#355070">{t}</text>
                  </g>
                ))}
                {/* Residual lines */}
                {reg.points.map((p, i) => {
                  const yLine = reg.intercept + reg.slope * p.x;
                  return (
                    <line
                      key={`res-${i}`}
                      x1={sx(p.x)}
                      y1={sy(p.y)}
                      x2={sx(p.x)}
                      y2={sy(yLine)}
                      stroke="#f59e0b"
                      strokeDasharray="3 2"
                      strokeWidth="1.5"
                    />
                  );
                })}
                {/* Regression line */}
                <line
                  x1={sx(1)}
                  y1={sy(reg.intercept + reg.slope * 1)}
                  x2={sx(13)}
                  y2={sy(reg.intercept + reg.slope * 13)}
                  stroke="#0e9aa7"
                  strokeWidth="2.4"
                />
                {/* Data points */}
                {reg.points.map((p, i) => (
                  <circle
                    key={i}
                    cx={sx(p.x)}
                    cy={sy(p.y)}
                    r={regOutlier && i === reg.points.length - 1 ? 6 : 4.5}
                    fill={regOutlier && i === reg.points.length - 1 ? '#dc2626' : '#08203e'}
                  />
                ))}
                {/* Predicted point */}
                <circle cx={sx(predX)} cy={sy(yHat)} r="5.5" fill="#ffffff" stroke="#0e9aa7" strokeWidth="2.5" />
                <text x="283" y="206" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#08203e">
                  Concentración (μg/mL)
                </text>
              </svg>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs sm:text-sm">
              <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                <p className="text-[#355070]">Recta estimada</p>
                <p className="font-bold text-[#08203e]">ŷ = {fmt(reg.intercept)} + {fmt(reg.slope)}·x</p>
              </div>
              <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                <p className="text-[#355070]">Ajuste lineal</p>
                <p className="font-bold text-[#0e9aa7]">r = {fmt(reg.r, 4)} · R² = {fmt(reg.r2, 4)}</p>
              </div>
              <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                <p className="text-[#355070]">Predicción en x₀ = {fmt(predX, 1)}</p>
                <p className="font-bold text-[#08203e]">ŷ = {fmt(yHat)} unidades</p>
              </div>
            </div>
          </div>
        );
      })()}

      {model === 'anova_groups' && (() => {
        const res = computeAnovaDemo(anovaSep, anovaSpread);
        const minY = 92;
        const maxY = 108;
        const sy = (v: number) => 165 - ((v - minY) / (maxY - minY)) * 135;
        const gx = [140, 280, 420];
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="text-xs font-semibold text-[#08203e]">
                Separación entre medias: <span className="text-[#0e9aa7]">{fmt(anovaSep, 1)} puntos</span>
                <input type="range" min={0} max={4} step={0.5} value={anovaSep} onChange={e => setAnovaSep(parseFloat(e.target.value))} className="mt-1 w-full accent-[#0e9aa7]" aria-label="Separación entre medias" />
              </label>
              <label className="text-xs font-semibold text-[#08203e]">
                Dispersión interna: <span className="text-[#08203e]">{fmt(anovaSpread, 1)}×</span>
                <input type="range" min={0.4} max={2.6} step={0.2} value={anovaSpread} onChange={e => setAnovaSpread(parseFloat(e.target.value))} className="mt-1 w-full accent-[#08203e]" aria-label="Dispersión intra-grupo" />
              </label>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2 overflow-x-auto">
              <svg viewBox="0 0 560 198" className="w-full h-auto min-w-[300px]" role="img" aria-label={meta.title}>
                <line x1="48" y1="165" x2="520" y2="165" stroke="#64748b" strokeWidth="1.2" />
                <line x1="48" y1="24" x2="48" y2="165" stroke="#64748b" strokeWidth="1.2" />
                {[94, 98, 100, 102, 106].map(t => (
                  <g key={t}>
                    <line x1="44" y1={sy(t)} x2="520" y2={sy(t)} stroke={t === 100 ? '#94a3b8' : '#e2e8f0'} strokeDasharray={t === 100 ? '4 3' : undefined} strokeWidth="1" />
                    <text x="40" y={sy(t) + 3} textAnchor="end" fontSize="9" fill="#355070">{t}</text>
                  </g>
                ))}
                {res.groups.map((g, idx) => (
                  <g key={g.label}>
                    {g.values.map((v, j) => (
                      <circle key={j} cx={gx[idx] + (j % 2 === 0 ? -7 : 7)} cy={sy(Math.min(maxY, Math.max(minY, v)))} r="4" fill="#08203e" fillOpacity="0.72" />
                    ))}
                    <line x1={gx[idx] - 24} y1={sy(g.mean)} x2={gx[idx] + 24} y2={sy(g.mean)} stroke="#0e9aa7" strokeWidth="3.2" />
                    <text x={gx[idx]} y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="#08203e">{g.label}</text>
                  </g>
                ))}
                <text x="284" y="195" textAnchor="middle" fontSize="9" fill="#355070">
                  Línea punteada: media global ({fmt(res.grandMean, 1)}) · Barras turquesa: media de cada grupo
                </text>
              </svg>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs sm:text-sm">
              <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                <p className="text-[#355070]">CM entre grupos (gl = {res.dfBetween})</p>
                <p className="font-bold text-[#08203e]">{fmt(res.msBetween)}</p>
              </div>
              <div className="rounded-lg border border-[#cde6ea] bg-white p-2.5">
                <p className="text-[#355070]">CM intra-grupo (gl = {res.dfWithin})</p>
                <p className="font-bold text-[#08203e]">{fmt(res.msWithin)}</p>
              </div>
              <div className={`rounded-lg border p-2.5 ${res.fStat > 3.68 ? 'border-emerald-300 bg-emerald-50' : 'border-amber-300 bg-amber-50'}`}>
                <p className="text-[#355070]">Estadístico F (F crít. 0,05 ≈ 3,68)</p>
                <p className={`font-bold ${res.fStat > 3.68 ? 'text-emerald-800' : 'text-amber-900'}`}>
                  F = {fmt(res.fStat)} {res.fStat > 3.68 ? '(Rechaza H₀)' : '(No rechaza H₀)'}
                </p>
              </div>
            </div>
          </div>
        );
      })()}

      <p className="text-xs text-[#355070] border-t border-[#cde6ea] pt-2.5">{meta.note}</p>
    </section>
  );
}
