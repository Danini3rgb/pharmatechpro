export type StatChartKey =
  | 'histogram_bins'
  | 'boxplot_outliers'
  | 'normal_area'
  | 'ci_sample_size'
  | 'regression_scatter'
  | 'anova_groups';

export const STAT_CHART_META: Record<
  StatChartKey,
  { title: string; subtitle: string; note: string }
> = {
  histogram_bins: {
    title: 'Histograma y ancho de intervalo (datos ficticios)',
    subtitle: 'Masa individual de 24 comprimidos simulados (mg). Modifica el ancho de clase y observa cómo cambia la forma percibida.',
    note: 'Datos ficticios creados con fines educativos. Un ancho demasiado grande oculta subgrupos; uno muy pequeño genera barras ruidosas.',
  },
  boxplot_outliers: {
    title: 'Diagrama de caja y regla de Tukey (valores atípicos)',
    subtitle: 'Diez determinaciones base de contenido (%) más un dato editable para observar cómo cambian media, mediana, RIC y detección de atípicos.',
    note: 'Regla educativa de Tukey: son atípicos los valores < Q1 − 1,5·RIC o > Q3 + 1,5·RIC. La mediana es robusta; la media se desplaza.',
  },
  normal_area: {
    title: 'Distribución normal estándar y área de probabilidad',
    subtitle: 'Ajusta el límite z (o usa un intervalo simétrico ±z) para visualizar P(Z ≤ z) o P(−z ≤ Z ≤ z).',
    note: 'Aproximación numérica de la función de error (precisión < 10⁻⁶). Área total bajo la curva = 1,0000.',
  },
  ci_sample_size: {
    title: 'Intervalos de confianza según tamaño muestral (n)',
    subtitle: 'Datos ficticios de cambio medio de presión arterial sistólica (x̄ = −6,0 mmHg). Compara n, dispersión σ y nivel de confianza.',
    note: 'Diferencia clave: un IC muy estrecho con n grande puede excluir 0 (significación estadística) sin implicar un efecto clínico relevante.',
  },
  regression_scatter: {
    title: 'Diagrama de dispersión, regresión lineal y residuos',
    subtitle: 'Curva de calibración simulada (concentración en μg/mL vs. señal analítica). Activa un punto atípico o predice ŷ(x₀).',
    note: 'Datos ficticios educativos. Un R² alto no demuestra causalidad ni autoriza extrapolar fuera del rango medido.',
  },
  anova_groups: {
    title: 'Comparación de tres grupos e idea intuitiva de ANOVA',
    subtitle: 'Tres formulaciones ficticias (n = 6 réplicas c/u). Ajusta la separación entre medias y la dispersión interna para observar el estadístico F.',
    note: 'F = varianza entre grupos (CM_E) / varianza dentro de grupos (CM_D). Mayor F sugiere diferencias no atribuibles solo al ruido aleatorio.',
  },
};

/* ---------- Datos ficticios originales ---------- */

export const HISTOGRAM_MASS_DATA: number[] = [
  492, 494, 495, 496, 497, 498, 498, 499,
  499, 500, 500, 500, 501, 501, 502, 502,
  503, 504, 505, 506, 508, 509, 511, 512,
];

export const BOXPLOT_BASE_DATA: number[] = [
  98.2, 98.8, 99.1, 99.4, 99.6, 99.9, 100.1, 100.3, 100.6, 101.0,
];

export const REGRESSION_BASE_POINTS: { x: number; y: number }[] = [
  { x: 2, y: 12.1 },
  { x: 4, y: 21.8 },
  { x: 6, y: 31.4 },
  { x: 8, y: 40.6 },
  { x: 10, y: 50.9 },
  { x: 12, y: 60.2 },
];

export const REGRESSION_OUTLIER_POINT = { x: 12, y: 44.0 };

/* ---------- Utilidades matemáticas puras ---------- */

export function mean(values: number[]): number {
  return values.reduce((acc, v) => acc + v, 0) / values.length;
}

export function sampleVariance(values: number[]): number {
  const m = mean(values);
  return values.reduce((acc, v) => acc + (v - m) ** 2, 0) / (values.length - 1);
}

export function sampleSD(values: number[]): number {
  return Math.sqrt(sampleVariance(values));
}

export function quantile(sorted: number[], p: number): number {
  const pos = (sorted.length - 1) * p;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  if (lo === hi) return sorted[lo];
  return sorted[lo] + (pos - lo) * (sorted[hi] - sorted[lo]);
}

export interface HistogramBin {
  start: number;
  end: number;
  count: number;
}

export function buildHistogram(data: number[], binWidth: number): HistogramBin[] {
  const minVal = Math.floor(Math.min(...data) / binWidth) * binWidth;
  const maxVal = Math.ceil(Math.max(...data) / binWidth) * binWidth;
  const bins: HistogramBin[] = [];
  for (let start = minVal; start < maxVal; start += binWidth) {
    bins.push({ start, end: start + binWidth, count: 0 });
  }
  if (bins.length === 0) bins.push({ start: minVal, end: minVal + binWidth, count: 0 });
  for (const v of data) {
    const rawIdx = Math.floor((v - minVal) / binWidth);
    const idx = Math.min(Math.max(rawIdx, 0), bins.length - 1);
    bins[idx].count += 1;
  }
  return bins;
}

export interface BoxplotStats {
  sorted: number[];
  min: number;
  q1: number;
  median: number;
  q3: number;
  iqr: number;
  mean: number;
  sd: number;
  lowerFence: number;
  upperFence: number;
  whiskerLow: number;
  whiskerHigh: number;
  outliers: number[];
}

export function computeBoxplot(extraValue: number): BoxplotStats {
  const sorted = [...BOXPLOT_BASE_DATA, extraValue].sort((a, b) => a - b);
  const q1 = quantile(sorted, 0.25);
  const median = quantile(sorted, 0.5);
  const q3 = quantile(sorted, 0.75);
  const iqr = q3 - q1;
  const lowerFence = q1 - 1.5 * iqr;
  const upperFence = q3 + 1.5 * iqr;
  const inliers = sorted.filter(v => v >= lowerFence && v <= upperFence);
  const outliers = sorted.filter(v => v < lowerFence || v > upperFence);
  return {
    sorted,
    min: sorted[0],
    q1,
    median,
    q3,
    iqr,
    mean: mean(sorted),
    sd: sampleSD(sorted),
    lowerFence,
    upperFence,
    whiskerLow: inliers[0],
    whiskerHigh: inliers[inliers.length - 1],
    outliers,
  };
}

/** Aproximación de Abramowitz y Stegun (7.1.26) para erf(x). */
function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t) *
      Math.exp(-ax * ax);
  return sign * y;
}

export function normalPDF(z: number): number {
  return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
}

export function normalCDF(z: number): number {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

export interface CIResult {
  xBar: number;
  sigma: number;
  n: number;
  zCrit: number;
  se: number;
  margin: number;
  lower: number;
  upper: number;
  excludesZero: boolean;
}

export function computeNormalCI(
  n: number,
  sigma: number,
  confidence: 95 | 99,
  xBar = -6.0,
): CIResult {
  const zCrit = confidence === 95 ? 1.96 : 2.576;
  const se = sigma / Math.sqrt(n);
  const margin = zCrit * se;
  const lower = xBar - margin;
  const upper = xBar + margin;
  return {
    xBar,
    sigma,
    n,
    zCrit,
    se,
    margin,
    lower,
    upper,
    excludesZero: upper < 0 || lower > 0,
  };
}

export interface RegressionResult {
  points: { x: number; y: number }[];
  slope: number;
  intercept: number;
  r: number;
  r2: number;
  residuals: number[];
}

export function computeLinearRegression(includeOutlier: boolean): RegressionResult {
  const points = includeOutlier
    ? [...REGRESSION_BASE_POINTS.slice(0, -1), REGRESSION_OUTLIER_POINT]
    : REGRESSION_BASE_POINTS;
  const xs = points.map(p => p.x);
  const ys = points.map(p => p.y);
  const mx = mean(xs);
  const my = mean(ys);
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (let i = 0; i < points.length; i++) {
    const dx = xs[i] - mx;
    const dy = ys[i] - my;
    sxy += dx * dy;
    sxx += dx * dx;
    syy += dy * dy;
  }
  const slope = sxy / sxx;
  const intercept = my - slope * mx;
  const r = sxy / Math.sqrt(sxx * syy);
  const residuals = points.map(p => p.y - (intercept + slope * p.x));
  return { points, slope, intercept, r, r2: r * r, residuals };
}

export interface AnovaDemoResult {
  groups: { label: string; values: number[]; mean: number }[];
  grandMean: number;
  ssBetween: number;
  ssWithin: number;
  dfBetween: number;
  dfWithin: number;
  msBetween: number;
  msWithin: number;
  fStat: number;
}

const BASE_OFFSETS = [-1.5, -0.8, -0.2, 0.2, 0.8, 1.5];

export function computeAnovaDemo(separation: number, spread: number): AnovaDemoResult {
  const centers = [100 - separation, 100, 100 + separation];
  const labels = ['Formulación A', 'Formulación B', 'Formulación C'];
  const groups = centers.map((c, idx) => {
    const values = BASE_OFFSETS.map(o => c + o * spread);
    return { label: labels[idx], values, mean: mean(values) };
  });
  const allValues = groups.flatMap(g => g.values);
  const grandMean = mean(allValues);
  const ssBetween = groups.reduce((acc, g) => acc + g.values.length * (g.mean - grandMean) ** 2, 0);
  const ssWithin = groups.reduce(
    (acc, g) => acc + g.values.reduce((s, v) => s + (v - g.mean) ** 2, 0),
    0,
  );
  const dfBetween = groups.length - 1;
  const dfWithin = allValues.length - groups.length;
  const msBetween = ssBetween / dfBetween;
  const msWithin = ssWithin / dfWithin;
  const fStat = msBetween / msWithin;
  return { groups, grandMean, ssBetween, ssWithin, dfBetween, dfWithin, msBetween, msWithin, fStat };
}
