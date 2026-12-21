export type PhysChemVisualKey =
  | 'gibbs_equilibrium_composition'
  | 'raoult_vapor_pressure'
  | 'phase_lever_rule'
  | 'nernst_cell_potential'
  | 'arrhenius_plot'
  | 'fick_diffusion_profile';

export const R_GAS = 8.314462618; // J / (mol·K)
export const FARADAY = 96485.33212; // C / mol

export const PHYSCHEM_VISUAL_META: Record<
  PhysChemVisualKey,
  { title: string; subtitle: string; note: string }
> = {
  gibbs_equilibrium_composition: {
    title: 'Energía libre molar G(ξ) y equilibrio químico según composición',
    subtitle: 'Ajusta ΔG° y temperatura T para observar cómo el mínimo de Gibbs fija la fracción de equilibrio ξ_eq y la constante K.',
    note: 'Sistema ideal A ⇌ B en fase única: g(ξ) = ξ·ΔG° + RT·[ξ·ln ξ + (1−ξ)·ln(1−ξ)]. El mínimo cumple Δ_rG = 0 (μ_A = μ_B).',
  },
  raoult_vapor_pressure: {
    title: 'Presión de vapor, ley de Raoult y desviaciones de la idealidad',
    subtitle: 'Varía P_A*, P_B*, la fracción molar x_A y el parámetro de interacción Margules (w) para comparar comportamiento ideal vs. real.',
    note: 'w = 0: solución ideal (Raoult). w > 0: desviación positiva (interacciones A–B más débiles). w < 0: desviación negativa (interacciones A–B más fuertes).',
  },
  phase_lever_rule: {
    title: 'Diagrama de fases binario líquido-vapor y regla de la palanca',
    subtitle: 'Desplaza la composición global z_A y la temperatura T dentro de la campana de equilibrio para calcular las fracciones líquida y vapor.',
    note: 'Modelo binario ideal didáctico (T_eb,A = 65 °C, T_eb,B = 100 °C). Solo en la región bifásica (x_A < z_A < y_A) aplica la regla de la palanca.',
  },
  nernst_cell_potential: {
    title: 'Potencial de celda electroquímica según la ecuación de Nernst',
    subtitle: 'Modifica E°, electrones transferidos n, temperatura T y log₁₀(Q) para identificar espontaneidad (E > 0, ΔG < 0) y el punto de equilibrio (E = 0).',
    note: 'E = E° − (RT / nF)·ln Q. Cuando E = 0 V, Q = K y la celda alcanza el equilibrio termodinámico.',
  },
  arrhenius_plot: {
    title: 'Gráfico linealizado de Arrhenius (ln k vs. 1000/T) y estabilidad',
    subtitle: 'Ajusta la energía de activación E_a, el factor preexponencial ln A y la temperatura T para comparar la constante cinética y vida útil estimada t₉₀.',
    note: 'Modelo educativo de primer orden: k = A·exp(−E_a / RT) y t₉₀ = ln(1/0,9)/k. La catálisis reduce E_a sin alterar ΔG° ni K.',
  },
  fick_diffusion_profile: {
    title: 'Difusión unidimensional y evolución de un gradiente (ley de Fick)',
    subtitle: 'Modifica el coeficiente de difusión D, el tiempo t y la concentración donadora C₀ para visualizar el avance del frente difusivo.',
    note: 'Solución semi-infinita educativa: C(x,t) = C₀·erfc[x / (2√(Dt))]. La longitud característica de difusión crece con √t.',
  },
};

// ---------------------------------------------------------------------------
// 1. Gibbs free energy vs reaction extent (A <-> B)
// ---------------------------------------------------------------------------

export function computeGibbsExtent(deltaG0Kj: number, tempK: number) {
  const safeT = Math.max(200, tempK);
  const dG0 = deltaG0Kj * 1000; // J/mol
  const K = Math.exp(-dG0 / (R_GAS * safeT));
  const xiEq = K / (1 + K);

  const gAt = (xi: number) => {
    const x = Math.min(0.9999, Math.max(0.0001, xi));
    const mix = R_GAS * safeT * (x * Math.log(x) + (1 - x) * Math.log(1 - x));
    return (x * dG0 + mix) / 1000; // kJ/mol
  };

  const curve = Array.from({ length: 51 }, (_, i) => {
    const xi = 0.01 + (0.98 * i) / 50;
    return { xi, gKj: gAt(xi) };
  });

  return {
    deltaG0Kj,
    tempK: safeT,
    K,
    xiEq,
    gEqKj: gAt(xiEq),
    curve,
    gStartKj: 0,
    gEndKj: deltaG0Kj,
  };
}

// ---------------------------------------------------------------------------
// 2. Raoult's law & symmetric Margules non-ideality
// ---------------------------------------------------------------------------

export function computeRaoultMixture(
  xA: number,
  pAStarKpa: number,
  pBStarKpa: number,
  margulesW = 0,
) {
  const x = Math.min(1, Math.max(0, xA));
  const xB = 1 - x;
  const gammaA = Math.exp(margulesW * xB * xB);
  const gammaB = Math.exp(margulesW * x * x);
  const pAIdeal = x * pAStarKpa;
  const pBIdeal = xB * pBStarKpa;
  const pAReal = x * gammaA * pAStarKpa;
  const pBReal = xB * gammaB * pBStarKpa;
  const pTotIdeal = pAIdeal + pBIdeal;
  const pTotReal = pAReal + pBReal;
  const yAReal = pTotReal > 0 ? pAReal / pTotReal : 0;

  return {
    xA: x,
    xB,
    gammaA,
    gammaB,
    pAIdeal,
    pBIdeal,
    pAReal,
    pBReal,
    pTotIdeal,
    pTotReal,
    yAReal,
    deviationLabel:
      Math.abs(margulesW) < 0.05
        ? 'Comportamiento ideal (ley de Raoult)'
        : margulesW > 0
        ? 'Desviación positiva (A–B más débil que A–A / B–B)'
        : 'Desviación negativa (A–B más fuerte que A–A / B–B)',
  };
}

// ---------------------------------------------------------------------------
// 3. Binary T-x-y lever rule (ideal educational envelope)
// ---------------------------------------------------------------------------

export function computeClausiusPressure(
  p1Kpa: number,
  t1K: number,
  t2K: number,
  deltaHVapKj: number,
) {
  const exponent = -(deltaHVapKj * 1000 / R_GAS) * (1 / t2K - 1 / t1K);
  return p1Kpa * Math.exp(exponent);
}

export function computePhaseLever(tempC: number, zA: number) {
  const tMin = 65; // pure A boiling point (°C)
  const tMax = 100; // pure B boiling point (°C)
  const safeZ = Math.min(0.99, Math.max(0.01, zA));
  const safeT = Math.min(tMax, Math.max(tMin, tempC));

  // Smooth monotonic bubble & dew curves matching Raoult-like lens
  const f = (tMax - safeT) / (tMax - tMin); // 1 at 65°C, 0 at 100°C
  const xA = Math.min(0.999, Math.max(0.001, Math.pow(f, 0.85)));
  const alpha = 2.6;
  const yA = (alpha * xA) / (1 + (alpha - 1) * xA);

  let phase = 'Región bifásica (L + V)';
  let fracL = 0;
  let fracV = 0;

  if (safeZ <= xA) {
    phase = 'Líquido subenfriado (100% L)';
    fracL = 1;
    fracV = 0;
  } else if (safeZ >= yA) {
    phase = 'Vapor sobrecalentado (100% V)';
    fracL = 0;
    fracV = 1;
  } else {
    fracL = (yA - safeZ) / (yA - xA);
    fracV = (safeZ - xA) / (yA - xA);
  }

  return { tempC: safeT, zA: safeZ, xA, yA, fracL, fracV, phase };
}

// ---------------------------------------------------------------------------
// 4. Nernst equation
// ---------------------------------------------------------------------------

export function computeNernst(e0V: number, nElectrons: number, tempK: number, log10Q: number) {
  const safeN = Math.max(1, Math.round(nElectrons));
  const safeT = Math.max(200, tempK);
  const slopeV = (R_GAS * safeT * Math.LN10) / (safeN * FARADAY); // V per decade
  const eV = e0V - slopeV * log10Q;
  const deltaGKj = -(safeN * FARADAY * eV) / 1000;
  const log10K = e0V / slopeV;

  return {
    e0V,
    n: safeN,
    tempK: safeT,
    log10Q,
    slopeMv: slopeV * 1000,
    eV,
    deltaGKj,
    log10K,
    spontaneous: eV > 0,
  };
}

// ---------------------------------------------------------------------------
// 5. Arrhenius & 1st-order stability t90
// ---------------------------------------------------------------------------

export function computeArrhenius(eaKj: number, lnA: number, tempC: number) {
  const tempK = tempC + 273.15;
  const lnK = lnA - (eaKj * 1000) / (R_GAS * tempK);
  const k = Math.exp(lnK); // s^-1 (or consistent unit, displayed with unit)
  const kPlus10 = Math.exp(lnA - (eaKj * 1000) / (R_GAS * (tempK + 10)));
  const q10 = kPlus10 / k;
  const t90Hours = Math.log(1 / 0.9) / (k * 3600);
  const slope1000 = -eaKj / (R_GAS / 1000); // wait: -Ea/(R) in K, so ln k vs 1000/T has slope -Ea_kJ / R_J*1000 = -Ea_kJ / 8.31446 * 1000? Let's compute exact!
  // ln k = ln A - (Ea_J / R_J) * (1/T) = ln A - (Ea_kJ / (R_J / 1000)) * (1/T)
  // Using x = 1000/T => 1/T = x/1000 => slope = -Ea_kJ / R_J (dimensionless * K / 1000)
  const exactSlopePer1000 = -eaKj / R_GAS;
  void slope1000;

  return {
    tempC,
    tempK,
    lnK,
    k,
    q10,
    t90Hours,
    slopeVs1000T: exactSlopePer1000,
  };
}

// ---------------------------------------------------------------------------
// 6. Fick diffusion (semi-infinite complementary error function)
// ---------------------------------------------------------------------------

function erfcApprox(x: number): number {
  if (x <= 0) return 1;
  // Abramowitz & Stegun 7.1.26 (max error < 1.5e-7)
  const t = 1 / (1 + 0.3275911 * x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const poly = ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t;
  return poly * Math.exp(-x * x);
}

export function computeFickProfile(
  d10e10: number,
  timeSec: number,
  c0MolM3: number,
  membraneThicknessMm = 0.2,
) {
  const D = d10e10 * 1e-10; // m^2/s
  const safeT = Math.max(1, timeSec);
  const diffLengthMm = Math.sqrt(2 * D * safeT) * 1000;
  const steadyFlux = (D * c0MolM3) / (membraneThicknessMm / 1000); // mol/(m^2·s)

  const xMaxMm = 0.5;
  const samples = Array.from({ length: 41 }, (_, i) => {
    const xMm = (xMaxMm * i) / 40;
    const xM = xMm / 1000;
    const c = c0MolM3 * erfcApprox(xM / (2 * Math.sqrt(D * safeT)));
    return { xMm, c };
  });

  return { D, timeSec: safeT, c0MolM3, diffLengthMm, steadyFlux, samples };
}
