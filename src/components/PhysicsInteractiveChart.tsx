import React, { useMemo, useState } from 'react';
import {
  PHYSICS_CHART_META,
  type PhysicsChartKey,
  continuityAt,
  coolingAt,
  hydrostaticAt,
  kinematicsAt,
  ohmAt,
} from '../data/curriculum/physicsCharts';

const W = 560;
const H = 220;
const PAD = { top: 20, right: 20, bottom: 38, left: 56 };
const PW = W - PAD.left - PAD.right;
const PH = H - PAD.top - PAD.bottom;

function toSvg(points: [number, number][], xMax: number, yMin: number, yMax: number) {
  const ySpan = yMax - yMin || 1;
  return points
    .map(([x, y], i) => {
      const sx = PAD.left + (x / xMax) * PW;
      const sy = PAD.top + PH - ((y - yMin) / ySpan) * PH;
      return `${i === 0 ? 'M' : 'L'}${sx.toFixed(1)},${sy.toFixed(1)}`;
    })
    .join(' ');
}

function SvgAxes({
  xLabel,
  yLabel,
  xMax,
  yMin,
  yMax,
}: {
  xLabel: string;
  yLabel: string;
  xMax: number;
  yMin: number;
  yMax: number;
}) {
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  return (
    <g>
      {ticks.map(frac => {
        const y = PAD.top + PH - frac * PH;
        const val = yMin + frac * (yMax - yMin);
        return (
          <g key={`y-${frac}`}>
            <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="#e2e8f0" strokeWidth="1" />
            <text x={PAD.left - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#475569">
              {val.toFixed(yMax >= 100 ? 0 : 1)}
            </text>
          </g>
        );
      })}
      {ticks.map(frac => {
        const x = PAD.left + frac * PW;
        const val = frac * xMax;
        return (
          <g key={`x-${frac}`}>
            <line x1={x} y1={PAD.top + PH} x2={x} y2={PAD.top + PH + 4} stroke="#64748b" strokeWidth="1" />
            <text x={x} y={PAD.top + PH + 16} textAnchor="middle" fontSize="10" fill="#475569">
              {val.toFixed(xMax <= 10 ? 1 : 0)}
            </text>
          </g>
        );
      })}
      <line x1={PAD.left} y1={PAD.top} x2={PAD.left} y2={PAD.top + PH} stroke="#334155" strokeWidth="1.5" />
      <line x1={PAD.left} y1={PAD.top + PH} x2={W - PAD.right} y2={PAD.top + PH} stroke="#334155" strokeWidth="1.5" />
      <text x={PAD.left + PW / 2} y={H - 6} textAnchor="middle" fontSize="11" fontWeight="600" fill="#08203e">
        {xLabel}
      </text>
      <text
        x={14}
        y={PAD.top + PH / 2}
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="#08203e"
        transform={`rotate(-90 14 ${PAD.top + PH / 2})`}
      >
        {yLabel}
      </text>
    </g>
  );
}

function SliderField({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (n: number) => void;
}) {
  return (
    <label className="block space-y-1 text-xs sm:text-sm">
      <span className="flex items-center justify-between font-semibold text-[#08203e]">
        <span>{label}</span>
        <span className="tabular-nums text-[#0e9aa7]">
          {value} {unit}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full accent-[#0e9aa7] cursor-pointer"
      />
    </label>
  );
}

export function PhysicsInteractiveChart({ model }: { model: PhysicsChartKey }) {
  const meta = PHYSICS_CHART_META[model];
  const [v0, setV0] = useState(2);
  const [acc, setAcc] = useState(0.5);
  const [timeS, setTimeS] = useState(4);

  const [rho, setRho] = useState(1000);
  const [depthM, setDepthM] = useState(2);

  const [flowLps, setFlowLps] = useState(2.0);
  const [diamMm, setDiamMm] = useState(20);

  const [t0, setT0] = useState(70);
  const [tAmb, setTAmb] = useState(20);
  const [kMin, setKMin] = useState(0.05);
  const [coolTime, setCoolTime] = useState(20);

  const [volt, setVolt] = useState(12);
  const [res, setRes] = useState(24);

  const chart = useMemo(() => {
    if (model === 'kinematics') {
      const tMax = 6;
      const ptsX: [number, number][] = [];
      const ptsV: [number, number][] = [];
      for (let i = 0; i <= 60; i++) {
        const t = (tMax * i) / 60;
        const r = kinematicsAt(v0, acc, t);
        ptsX.push([t, r.x]);
        ptsV.push([t, r.v]);
      }
      const ys = [...ptsX.map(p => p[1]), ...ptsV.map(p => p[1]), 0];
      const yMin = Math.min(...ys);
      const yMax = Math.max(...ys, 5);
      const cur = kinematicsAt(v0, acc, timeS);
      return {
        xMax: tMax,
        yMin,
        yMax,
        xLabel: 'Tiempo t (s)',
        yLabel: 'x (m) / v (m/s)',
        pathA: toSvg(ptsX, tMax, yMin, yMax),
        pathB: toSvg(ptsV, tMax, yMin, yMax),
        legendA: 'Posición x(t) [m]',
        legendB: 'Velocidad v(t) [m/s]',
        markerX: PAD.left + (timeS / tMax) * PW,
        markerY: PAD.top + PH - ((cur.x - yMin) / (yMax - yMin || 1)) * PH,
        readouts: [
          ['Posición x(t)', `${cur.x.toFixed(2)} m`],
          ['Velocidad v(t)', `${cur.v.toFixed(2)} m/s`],
          ['Aceleración a', `${cur.a.toFixed(2)} m/s²`],
        ],
      };
    }

    if (model === 'hydrostatic') {
      const hMax = 10;
      const ptsAbs: [number, number][] = [];
      const ptsGauge: [number, number][] = [];
      for (let i = 0; i <= 50; i++) {
        const h = (hMax * i) / 50;
        const r = hydrostaticAt(rho, h);
        ptsAbs.push([h, r.absKpa]);
        ptsGauge.push([h, r.gaugeKpa]);
      }
      const yMin = 0;
      const yMax = Math.max(...ptsAbs.map(p => p[1]), 150);
      const cur = hydrostaticAt(rho, depthM);
      return {
        xMax: hMax,
        yMin,
        yMax,
        xLabel: 'Profundidad h (m)',
        yLabel: 'Presión (kPa)',
        pathA: toSvg(ptsAbs, hMax, yMin, yMax),
        pathB: toSvg(ptsGauge, hMax, yMin, yMax),
        legendA: 'P absoluta (kPa)',
        legendB: 'P manométrica ρgh (kPa)',
        markerX: PAD.left + (depthM / hMax) * PW,
        markerY: PAD.top + PH - ((cur.absKpa - yMin) / (yMax - yMin || 1)) * PH,
        readouts: [
          ['P manométrica', `${cur.gaugeKpa.toFixed(2)} kPa`],
          ['P absoluta', `${cur.absKpa.toFixed(2)} kPa`],
          ['Densidad ρ', `${rho} kg/m³`],
        ],
      };
    }

    if (model === 'continuity') {
      const dMax = 50;
      const pts: [number, number][] = [];
      for (let d = 10; d <= dMax; d += 1) {
        const r = continuityAt(flowLps, d);
        pts.push([d, Math.min(r.velocityMs, 40)]);
      }
      const cur = continuityAt(flowLps, diamMm);
      const yMin = 0;
      const yMax = Math.max(Math.min(continuityAt(flowLps, 10).velocityMs, 40), 10);
      const clampedV = Math.min(cur.velocityMs, yMax);
      return {
        xMax: dMax,
        yMin,
        yMax,
        xLabel: 'Diámetro interno d (mm)',
        yLabel: 'Velocidad v (m/s)',
        pathA: toSvg(pts, dMax, yMin, yMax),
        pathB: '',
        legendA: 'Velocidad v(d) = Q / A',
        legendB: '',
        markerX: PAD.left + (diamMm / dMax) * PW,
        markerY: PAD.top + PH - ((clampedV - yMin) / (yMax - yMin || 1)) * PH,
        readouts: [
          ['Área A', `${cur.areaCm2.toFixed(2)} cm²`],
          ['Velocidad v', `${cur.velocityMs.toFixed(2)} m/s`],
          ['Caudal Q', `${flowLps.toFixed(1)} L/s`],
        ],
      };
    }

    if (model === 'cooling') {
      const tMax = 60;
      const pts: [number, number][] = [];
      const ptsAmb: [number, number][] = [
        [0, tAmb],
        [tMax, tAmb],
      ];
      for (let t = 0; t <= tMax; t += 1) {
        pts.push([t, coolingAt(t0, tAmb, kMin, t).temp]);
      }
      const cur = coolingAt(t0, tAmb, kMin, coolTime);
      const yMin = 0;
      const yMax = Math.max(t0, tAmb, 40);
      return {
        xMax: tMax,
        yMin,
        yMax,
        xLabel: 'Tiempo t (min)',
        yLabel: 'Temperatura (°C)',
        pathA: toSvg(pts, tMax, yMin, yMax),
        pathB: toSvg(ptsAmb, tMax, yMin, yMax),
        legendA: 'T(t) (°C)',
        legendB: 'Asíntota T_amb (°C)',
        markerX: PAD.left + (coolTime / tMax) * PW,
        markerY: PAD.top + PH - ((cur.temp - yMin) / (yMax - yMin || 1)) * PH,
        readouts: [
          ['T(t) actual', `${cur.temp.toFixed(2)} °C`],
          ['t₁/₂ térmico', `${cur.halfLifeMin.toFixed(1)} min`],
          ['ΔT sobre ambiente', `${(cur.temp - tAmb).toFixed(2)} °C`],
        ],
      };
    }

    // ohm
    const vMax = 24;
    const pts: [number, number][] = [];
    for (let v = 0; v <= vMax; v += 1) {
      pts.push([v, ohmAt(v, res).currentMa]);
    }
    const cur = ohmAt(volt, res);
    const yMin = 0;
    const yMax = Math.max(ohmAt(vMax, res).currentMa, 500);
    return {
      xMax: vMax,
      yMin,
      yMax,
      xLabel: 'Voltaje V (V)',
      yLabel: 'Corriente I (mA)',
      pathA: toSvg(pts, vMax, yMin, yMax),
      pathB: '',
      legendA: 'Curva I(V) = V / R',
      legendB: '',
      markerX: PAD.left + (volt / vMax) * PW,
      markerY: PAD.top + PH - ((cur.currentMa - yMin) / (yMax - yMin || 1)) * PH,
      readouts: [
        ['Corriente I', `${cur.currentA.toFixed(3)} A (${cur.currentMa.toFixed(0)} mA)`],
        ['Potencia P = V·I', `${cur.powerW.toFixed(2)} W`],
        ['Conductancia 1/R', `${(1000 / res).toFixed(1)} mS`],
      ],
    };
  }, [model, v0, acc, timeS, rho, depthM, flowLps, diamMm, t0, tAmb, kMin, coolTime, volt, res]);

  return (
    <section className="rounded-2xl border border-[#7cd0db] bg-[#f8fafc] p-4 sm:p-5 space-y-4">
      <header className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e9aa7]">Gráfico interactivo</p>
        <h5 className="text-base sm:text-lg font-bold text-[#08203e]">{meta.title}</h5>
        <p className="text-xs sm:text-sm text-[#355070]">{meta.subtitle}</p>
        <p className="font-mono text-xs text-[#08203e] bg-white border border-[#cde6ea] rounded-lg px-3 py-1.5 inline-block">
          {meta.formula}
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {model === 'kinematics' && (
          <>
            <SliderField label="v₀ inicial" value={v0} min={0} max={10} step={0.5} unit="m/s" onChange={setV0} />
            <SliderField label="Aceleración a" value={acc} min={-2} max={4} step={0.5} unit="m/s²" onChange={setAcc} />
            <SliderField label="Instante t" value={timeS} min={0} max={6} step={0.5} unit="s" onChange={setTimeS} />
          </>
        )}
        {model === 'hydrostatic' && (
          <>
            <SliderField label="Densidad ρ" value={rho} min={700} max={1400} step={10} unit="kg/m³" onChange={setRho} />
            <SliderField label="Profundidad h" value={depthM} min={0} max={10} step={0.5} unit="m" onChange={setDepthM} />
            <div className="flex flex-wrap items-end gap-1.5">
              <button type="button" onClick={() => setRho(789)} className="rounded border border-[#cde6ea] bg-white px-2 py-1 text-xs font-semibold text-[#08203e] hover:bg-teal-50 cursor-pointer">
                Etanol
              </button>
              <button type="button" onClick={() => setRho(1000)} className="rounded border border-[#cde6ea] bg-white px-2 py-1 text-xs font-semibold text-[#08203e] hover:bg-teal-50 cursor-pointer">
                Agua
              </button>
              <button type="button" onClick={() => setRho(1260)} className="rounded border border-[#cde6ea] bg-white px-2 py-1 text-xs font-semibold text-[#08203e] hover:bg-teal-50 cursor-pointer">
                Glicerina
              </button>
            </div>
          </>
        )}
        {model === 'continuity' && (
          <>
            <SliderField label="Caudal Q" value={flowLps} min={0.5} max={5.0} step={0.5} unit="L/s" onChange={setFlowLps} />
            <SliderField label="Diámetro d" value={diamMm} min={10} max={50} step={2} unit="mm" onChange={setDiamMm} />
          </>
        )}
        {model === 'cooling' && (
          <>
            <SliderField label="T₀ inicial" value={t0} min={25} max={90} step={5} unit="°C" onChange={setT0} />
            <SliderField label="T_amb" value={tAmb} min={2} max={25} step={1} unit="°C" onChange={setTAmb} />
            <SliderField label="Constante k" value={kMin} min={0.02} max={0.15} step={0.01} unit="min⁻¹" onChange={setKMin} />
            <SliderField label="Instante t" value={coolTime} min={0} max={60} step={2} unit="min" onChange={setCoolTime} />
          </>
        )}
        {model === 'ohm' && (
          <>
            <SliderField label="Voltaje V" value={volt} min={1} max={24} step={1} unit="V" onChange={setVolt} />
            <SliderField label="Resistencia R" value={res} min={5} max={100} step={1} unit="Ω" onChange={setRes} />
          </>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-2 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto min-w-[300px]" role="img" aria-label={meta.title}>
          <SvgAxes xLabel={chart.xLabel} yLabel={chart.yLabel} xMax={chart.xMax} yMin={chart.yMin} yMax={chart.yMax} />
          {chart.pathB && (
            <path d={chart.pathB} fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="5 4" />
          )}
          <path d={chart.pathA} fill="none" stroke="#0e9aa7" strokeWidth="2.5" />
          <circle cx={chart.markerX} cy={chart.markerY} r="5" fill="#08203e" stroke="#ffffff" strokeWidth="2" />
        </svg>
        <div className="flex flex-wrap gap-4 px-2 pb-1 text-xs text-[#355070]">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block w-3 h-0.5 bg-[#0e9aa7]" />
            {chart.legendA}
          </span>
          {chart.legendB && (
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-3 h-0.5 border-t-2 border-dashed border-slate-500" />
              {chart.legendB}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {chart.readouts.map(([label, val]) => (
          <div key={label} className="rounded-lg border border-[#cde6ea] bg-white px-3 py-2">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#355070]">{label}</p>
            <p className="text-sm font-bold text-[#08203e] tabular-nums">{val}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
