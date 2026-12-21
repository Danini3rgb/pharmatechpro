export type AnalyticalVisualKey =
  | 'calibration_residuals'
  | 'precision_bias_uncertainty'
  | 'blank_signal_effect'
  | 'beer_lambert_limits'
  | 'chromatogram_resolution'
  | 'validation_ich_checker';

export const ANALYTICAL_VISUAL_META: Record<
  AnalyticalVisualKey,
  { title: string; subtitle: string; note: string }
> = {
  calibration_residuals: {
    title: 'Curva de calibración OLS con gráfico de residuos',
    subtitle: 'Ajusta el ruido aleatorio y la curvatura no lineal para observar cómo cambian pendiente, R², residuos, LOD y LOQ.',
    note: 'Modelo educativo simulado (5 niveles: 0, 10, 20, 30 y 40 mg/L). Un R² alto no garantiza linealidad: inspecciona siempre el patrón de residuos.',
  },
  precision_bias_uncertainty: {
    title: 'Diana de exactitud/precisión e incertidumbre expandida (U = k · u)',
    subtitle: 'Modifica el sesgo sistemático, la desviación estándar (s), el número de réplicas (n) y el factor de cobertura k.',
    note: 'Valores simulados con fines docentes. El error estándar de la media disminuye con √n, pero repetir mediciones no elimina un sesgo sistemático.',
  },
  blank_signal_effect: {
    title: 'Efecto del blanco analítico sobre la señal neta y el error relativo',
    subtitle: 'Compara el resultado con y sin sustracción del blanco a medida que cambia la concentración del analito.',
    note: 'Al acercarse al límite de cuantificación, omitir un blanco aparentemente pequeño provoca errores relativos muy elevados.',
  },
  beer_lambert_limits: {
    title: 'Ley de Beer-Lambert y desviación instrumental por luz parásita',
    subtitle: 'Varía concentración (c), absortividad molar (ε), paso óptico (b) y porcentaje de luz parásita para contrastar señal ideal frente a aparente.',
    note: 'Simulación didáctica: A_ap = −log₁₀[(10⁻ᴬ + f)/(1 + f)], donde f es la fracción de luz parásita. La linealidad práctica suele conservarse mejor entre A = 0,2 y 1,0.',
  },
  chromatogram_resolution: {
    title: 'Cromatograma simulado con resolución variable (ecuación de Purnell)',
    subtitle: 'Ajusta los platos teóricos (N), la selectividad (α) y el factor de retención (k₁) para observar la separación de dos picos gaussianos.',
    note: 'Simulación educativa (t₀ = 1,0 min). Una resolución Rₛ ≥ 1,5 indica separación basal prácticamente completa entre picos gaussianos.',
  },
  validation_ich_checker: {
    title: 'Simulador educativo de validación analítica (ICH Q2(R2) / Q14)',
    subtitle: 'Selecciona la finalidad del método y ajusta %RSD y recuperación (%) frente a rangos orientativos habituales en control de calidad.',
    note: 'Criterios referenciales educativos (no reemplazan monografías farmacopeicas oficiales ni protocolos de validación aprobados).',
  },
};

// ---------------------------------------------------------------------------
// 1. Calibración OLS con residuos + LOD / LOQ
// ---------------------------------------------------------------------------

export interface CalibrationResult {
  points: { x: number; y: number; yHat: number; residual: number }[];
  slope: number;
  intercept: number;
  r2: number;
  syx: number;
  lod: number;
  loq: number;
  patternHint: string;
}

export function computeCalibrationModel(noisePct: number, curvaturePct: number): CalibrationResult {
  const xs = [0, 10, 20, 30, 40];
  const baseSlope = 0.025; // AU per (mg/L)
  const baseIntercept = 0.012;
  // Deterministic alternating noise pattern scaled by noisePct
  const noiseSigns = [0.6, -1.0, 0.4, 0.9, -0.9];
  const noiseAmp = (noisePct / 100) * 0.06;
  const curvFactor = (curvaturePct / 100) * 0.00022;

  const ys = xs.map((x, i) => {
    const raw = baseIntercept + baseSlope * x - curvFactor * x * x + noiseSigns[i] * noiseAmp;
    return Number(Math.max(0, raw).toFixed(4));
  });

  const n = xs.length;
  const meanX = xs.reduce((a, b) => a + b, 0) / n;
  const meanY = ys.reduce((a, b) => a + b, 0) / n;

  let sxx = 0;
  let sxy = 0;
  let sst = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - meanX;
    const dy = ys[i] - meanY;
    sxx += dx * dx;
    sxy += dx * dy;
    sst += dy * dy;
  }

  const slope = sxy / sxx;
  const intercept = meanY - slope * meanX;
  let sse = 0;
  const points = xs.map((x, i) => {
    const yHat = intercept + slope * x;
    const residual = ys[i] - yHat;
    sse += residual * residual;
    return { x, y: ys[i], yHat, residual };
  });

  const r2 = sst > 0 ? 1 - sse / sst : 1;
  const syx = Math.sqrt(sse / Math.max(1, n - 2));
  const lod = slope > 0 ? (3.3 * syx) / slope : 0;
  const loq = slope > 0 ? (10 * syx) / slope : 0;

  let patternHint = 'Residuos pequeños y sin curvatura marcada: comportamiento lineal adecuado.';
  if (curvaturePct >= 35) {
    patternHint = 'Patrón curvo sistemático en U invertida: la recta sobreestima extremos y subestima el centro (pérdida de linealidad).';
  } else if (noisePct >= 45) {
    patternHint = 'Dispersión aleatoria elevada: aumenta s_{y/x} y se elevan significativamente LOD y LOQ.';
  }

  return { points, slope, intercept, r2, syx, lod, loq, patternHint };
}

// ---------------------------------------------------------------------------
// 2. Precisión, sesgo e incertidumbre expandida
// ---------------------------------------------------------------------------

export interface UncertaintyResult {
  bias: number;
  sd: number;
  n: number;
  k: number;
  sem: number;
  expandedU: number;
  classification: string;
  shots: { dx: number; dy: number }[];
}

export function computeUncertaintyModel(
  bias: number,
  sd: number,
  n: number,
  k: number,
): UncertaintyResult {
  const safeN = Math.max(1, Math.round(n));
  const sem = sd / Math.sqrt(safeN);
  const expandedU = k * sem;

  // Deterministic ring of illustrative replicates matching bias & spread
  const angles = [0.2, 1.1, 2.3, 3.0, 4.1, 5.2, 0.8, 2.7, 4.7, 5.9, 1.6, 3.6];
  const radii = [0.85, 0.55, 0.95, 0.4, 0.78, 0.9, 0.35, 0.65, 0.88, 0.5, 0.72, 0.6];
  const shots = Array.from({ length: Math.min(safeN, 12) }, (_, i) => ({
    dx: bias + sd * radii[i] * Math.cos(angles[i]),
    dy: sd * radii[i] * Math.sin(angles[i]),
  }));

  const highAcc = Math.abs(bias) <= 1.0;
  const highPrec = sd <= 1.2;
  const classification =
    highAcc && highPrec
      ? 'Alta veracidad y alta precisión (exacto)'
      : !highAcc && highPrec
      ? 'Preciso pero sesgado (error sistemático dominante)'
      : highAcc && !highPrec
      ? 'Baja precisión, sesgo medio bajo (error aleatorio dominante)'
      : 'Baja precisión y sesgo elevado (requiere revisión integral)';

  return { bias, sd, n: safeN, k, sem, expandedU, classification, shots };
}

// ---------------------------------------------------------------------------
// 3. Efecto del blanco sobre la señal
// ---------------------------------------------------------------------------

export interface BlankEffectResult {
  grossSignal: number;
  blankSignal: number;
  netSignal: number;
  cTrue: number;
  cUncorrected: number;
  relBiasPct: number;
}

export function computeBlankEffect(
  trueConcMgL: number,
  blankAu: number,
  slopeAuPerMgL = 0.025,
): BlankEffectResult {
  const netSignal = slopeAuPerMgL * trueConcMgL;
  const grossSignal = netSignal + blankAu;
  const cUncorrected = grossSignal / slopeAuPerMgL;
  const relBiasPct = trueConcMgL > 0 ? ((cUncorrected - trueConcMgL) / trueConcMgL) * 100 : 0;

  return {
    grossSignal,
    blankSignal: blankAu,
    netSignal,
    cTrue: trueConcMgL,
    cUncorrected,
    relBiasPct,
  };
}

// ---------------------------------------------------------------------------
// 4. Ley de Beer-Lambert y luz parásita
// ---------------------------------------------------------------------------

export interface BeerLambertResult {
  aIdeal: number;
  tIdealPct: number;
  aApparent: number;
  tApparentPct: number;
  deviationPct: number;
  zoneLabel: string;
}

export function computeBeerLambert(
  concM: number,
  epsilon: number,
  pathCm: number,
  strayLightPct: number,
): BeerLambertResult {
  const aIdeal = epsilon * pathCm * concM;
  const tIdeal = Math.pow(10, -aIdeal);
  const f = Math.max(0, strayLightPct / 100);
  const tApp = (tIdeal + f) / (1 + f);
  const aApparent = -Math.log10(Math.max(1e-9, tApp));
  const deviationPct = aIdeal > 0 ? ((aApparent - aIdeal) / aIdeal) * 100 : 0;

  let zoneLabel = 'Zona lineal óptima (A ≈ 0,2–1,0)';
  if (aIdeal < 0.1) zoneLabel = 'Señal muy baja (mayor impacto del ruido basal y blanco)';
  else if (aIdeal > 1.5) zoneLabel = 'Absorbancia alta (fuerte riesgo de desviación instrumental)';
  else if (aIdeal > 1.0) zoneLabel = 'Zona superior (vigilar luz parásita y linealidad)';

  return {
    aIdeal,
    tIdealPct: tIdeal * 100,
    aApparent,
    tApparentPct: tApp * 100,
    deviationPct,
    zoneLabel,
  };
}

// ---------------------------------------------------------------------------
// 5. Cromatograma simulado y ecuación de Purnell
// ---------------------------------------------------------------------------

export interface ChromatogramResult {
  t0: number;
  tR1: number;
  tR2: number;
  k1: number;
  k2: number;
  w1: number;
  w2: number;
  rs: number;
  quality: string;
  samples: { t: number; y1: number; y2: number; sum: number }[];
}

export function computeChromatogram(
  platesN: number,
  alpha: number,
  k1: number,
  t0 = 1.0,
): ChromatogramResult {
  const k2 = alpha * k1;
  const tR1 = t0 * (1 + k1);
  const tR2 = t0 * (1 + k2);
  // N = 16 (tR / wb)^2 => wb = 4 tR / sqrt(N)
  const sqrtN = Math.sqrt(Math.max(100, platesN));
  const w1 = (4 * tR1) / sqrtN;
  const w2 = (4 * tR2) / sqrtN;
  const sigma1 = w1 / 4;
  const sigma2 = w2 / 4;

  // Exact resolution formula Rs = 2(tR2 - tR1) / (w1 + w2)
  const rs = (2 * (tR2 - tR1)) / (w1 + w2);

  let quality = 'Coelución severa (inaceptable para cuantificar)';
  if (rs >= 2.0) quality = 'Separación excelente (holgura para robustez)';
  else if (rs >= 1.5) quality = 'Separación basal completa (criterio típico ≥ 1,5)';
  else if (rs >= 1.0) quality = 'Separación parcial (~2% de solapamiento; mejorar α o N)';

  const tMax = Math.max(8, tR2 + 3.5 * sigma2 + 0.5);
  const steps = 120;
  const samples = Array.from({ length: steps + 1 }, (_, i) => {
    const t = (tMax * i) / steps;
    const y1 = Math.exp(-0.5 * Math.pow((t - tR1) / sigma1, 2));
    const y2 = 0.85 * Math.exp(-0.5 * Math.pow((t - tR2) / sigma2, 2));
    return { t, y1, y2, sum: y1 + y2 };
  });

  return { t0, tR1, tR2, k1, k2, w1, w2, rs, quality, samples };
}

// ---------------------------------------------------------------------------
// 6. Criterios referenciales ICH Q2(R2) / Q14
// ---------------------------------------------------------------------------

export interface IchProfile {
  id: 'assay' | 'impurity' | 'dissolution';
  label: string;
  typicalRange: string;
  maxRsdPct: number;
  recoveryMin: number;
  recoveryMax: number;
  keyParams: string;
}

export const ICH_PROFILES: IchProfile[] = [
  {
    id: 'assay',
    label: 'Valoración de API (Assay)',
    typicalRange: '80–120% de la concentración nominal',
    maxRsdPct: 2.0,
    recoveryMin: 98.0,
    recoveryMax: 102.0,
    keyParams: 'Especificidad, linealidad/respuesta, intervalo, exactitud, precisión (repetibilidad e intermedia) y robustez.',
  },
  {
    id: 'impurity',
    label: 'Impurezas cuantitativas',
    typicalRange: 'Desde límite de reporte hasta 120% de la especificación',
    maxRsdPct: 5.0,
    recoveryMin: 90.0,
    recoveryMax: 110.0,
    keyParams: 'Incluye obligatoriamente límite de cuantificación (LOQ) verificado, especificidad degradativa, linealidad, exactitud y precisión.',
  },
  {
    id: 'dissolution',
    label: 'Perfil / ensayo de disolución',
    typicalRange: '±20% sobre el rango especificado (ej. 30–120%)',
    maxRsdPct: 3.0,
    recoveryMin: 95.0,
    recoveryMax: 105.0,
    keyParams: 'Exactitud en medio de disolución, especificidad frente a excipientes, estabilidad de solución y precisión intermedia.',
  },
];
