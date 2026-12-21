export type PharmacologyVisualKey =
  | 'bioavailability_auc'
  | 'pk_one_compartment'
  | 'accumulation_steady_state'
  | 'concentration_response_ec50'
  | 'agonism_antagonism_compare'
  | 'pk_variability_interactions';

export const PHARM_VISUAL_META: Record<
  PharmacologyVisualKey,
  { title: string; subtitle: string; disclaimer: string }
> = {
  bioavailability_auc: {
    title: 'Biodisponibilidad absoluta y comparación de AUC (IV vs. extravascular)',
    subtitle: 'Modifica biodisponibilidad (F), constante de absorción (k_a) y dosis extravascular para comparar las curvas concentración-tiempo y el AUC frente a un bolo IV de referencia (200 mg).',
    disclaimer: 'DATOS SIMULADOS EDUCATIVOS. Supuestos: modelo monocompartimental lineal, cinética de primer orden, V_d = 40 L y CL = 4 L/h constantes. No representa equivalencia terapéutica ni permite ajustar dosis en pacientes reales.',
  },
  pk_one_compartment: {
    title: 'Perfil concentración-tiempo y vida media (modelo monocompartimental IV)',
    subtitle: 'Ajusta dosis, volumen de distribución (V_d) y aclaramiento (CL) para observar k_e, C₀, t½, AUC₀₋∞ y el cambio entre escala lineal y semilogarítmica.',
    disclaimer: 'DATOS SIMULADOS EDUCATIVOS. Supuestos: distribución instantánea en un único compartimento homogéneo y eliminación de primer orden (no lineal/saturable ni bifásica). Sin aplicación a dosificación clínica individual.',
  },
  accumulation_steady_state: {
    title: 'Acumulación plasmática y estado estacionario en dosis múltiples',
    subtitle: 'Explora cómo la relación entre intervalo posológico (τ) y vida media (t½) determina el índice de acumulación (R_ac), la fluctuación y el tiempo hasta ~97 % del estado estacionario.',
    disclaimer: 'DATOS SIMULADOS EDUCATIVOS. Supuestos: bolos IV repetidos idénticos, adherencia del 100 %, farmacocinética lineal estacionaria (V_d = 40 L fijo) y ausencia de inducción/autoinhibición enzimática.',
  },
  concentration_response_ec50: {
    title: 'Curva concentración-respuesta (modelo de Hill: EC₅₀, E_max y pendiente)',
    subtitle: 'Ajusta eficacia máxima (E_max), potencia (EC₅₀) y coeficiente de Hill (n) en eje logarítmico de concentración y compáralo contra un fármaco de referencia.',
    disclaimer: 'DATOS SIMULADOS EDUCATIVOS. Curvas idealizadas in vitro/receptoriales; no reflejan variabilidad biológica, tolerancia, señales sesgadas ni respuestas clínicas multifactoriales en pacientes.',
  },
  agonism_antagonism_compare: {
    title: 'Comparador de agonismo y antagonismo farmacodinámico',
    subtitle: 'Alterna entre agonista total, agonista parcial, antagonista competitivo reversible (Schild) y antagonista no competitivo/irreversible, y varía la razón [I]/K_i.',
    disclaimer: 'DATOS SIMULADOS EDUCATIVOS. Ecuaciones clásicas de ocupación en equilibrio (sin receptores de reserva complejos ni alosterismo). Ilustra el desplazamiento paralelo vs. la reducción de E_max.',
  },
  pk_variability_interactions: {
    title: 'Escenarios simulados de variabilidad farmacocinética e interacciones CYP',
    subtitle: 'Compara el perfil de un fármaco modelo (base: D = 100 mg IV, V_d = 40 L, CL = 5 L/h, τ = 12 h) frente a escenarios educativos de inhibición, inducción, función renal o farmacogenética.',
    disclaimer: 'DATOS SIMULADOS EDUCATIVOS. Los factores multiplicativos ilustran tendencias teóricas de exposición (AUC, C_ss,avg, t½); las decisiones reales requieren monitoreo, guías clínicas y criterio profesional.',
  },
};

// ---------------------------------------------------------------------------
// 1. One-compartment IV bolus model
// ---------------------------------------------------------------------------

export function computeOneCompartmentIV(doseMg: number, vdL: number, clLh: number) {
  const safeDose = Math.max(0, doseMg);
  const safeVd = Math.max(1, vdL);
  const safeCl = Math.max(0.1, clLh);
  const ke = safeCl / safeVd; // h^-1
  const c0 = safeDose / safeVd; // mg/L
  const tHalf = Math.LN2 / ke; // h
  const aucInf = safeDose / safeCl; // mg*h/L
  const concAt = (t: number) => c0 * Math.exp(-ke * Math.max(0, t));
  return { ke, c0, tHalf, aucInf, concAt };
}

// ---------------------------------------------------------------------------
// 2. Bioavailability & extravascular Bateman equation vs IV reference
// ---------------------------------------------------------------------------

export function computeBatemanModel(params: {
  ivDoseMg: number;
  evDoseMg: number;
  F: number;
  ka: number;
  vdL?: number;
  clLh?: number;
}) {
  const vd = Math.max(1, params.vdL ?? 40);
  const cl = Math.max(0.1, params.clLh ?? 4);
  const ke = cl / vd;
  const safeF = Math.min(1, Math.max(0, params.F));
  const safeKa = Math.max(0.05, params.ka);
  const ivDose = Math.max(0, params.ivDoseMg);
  const evDose = Math.max(0, params.evDoseMg);

  const aucIV = ivDose / cl;
  const aucEV = (safeF * evDose) / cl;
  const fRecovered =
    ivDose > 0 && evDose > 0 && aucIV > 0 ? (aucEV / evDose) / (aucIV / ivDose) : 0;

  const isFlipFlopEqual = Math.abs(safeKa - ke) < 1e-3;
  const concIV = (t: number) => (ivDose / vd) * Math.exp(-ke * Math.max(0, t));
  const concEV = (t: number) => {
    const time = Math.max(0, t);
    if (isFlipFlopEqual) {
      return ((safeF * evDose) / vd) * ke * time * Math.exp(-ke * time);
    }
    return ((safeF * evDose * safeKa) / (vd * (safeKa - ke))) * (Math.exp(-ke * time) - Math.exp(-safeKa * time));
  };

  const tMax = isFlipFlopEqual ? 1 / ke : Math.log(safeKa / ke) / (safeKa - ke);
  const cMax = concEV(tMax);

  return { vd, cl, ke, aucIV, aucEV, fRecovered, tMax, cMax, concIV, concEV };
}

// ---------------------------------------------------------------------------
// 3. Multiple-dose accumulation & steady state (IV bolus)
// ---------------------------------------------------------------------------

export function computeAccumulationModel(
  doseMg: number,
  tHalfH: number,
  tauH: number,
  vdL = 40,
) {
  const safeDose = Math.max(0, doseMg);
  const safeTHalf = Math.max(0.5, tHalfH);
  const safeTau = Math.max(0.5, tauH);
  const safeVd = Math.max(1, vdL);

  const ke = Math.LN2 / safeTHalf;
  const cl = ke * safeVd;
  const c0Single = safeDose / safeVd;
  const expFactor = Math.exp(-ke * safeTau);
  const rAc = 1 / (1 - expFactor);
  const cssMax = c0Single * rAc;
  const cssMin = cssMax * expFactor;
  const cssAvg = safeDose / (cl * safeTau);
  const peakTroughRatio = cssMin > 1e-9 ? cssMax / cssMin : Infinity;
  const time97SS = 5 * safeTHalf;

  const fractionSSAfterDoses = (nDoses: number) => 1 - Math.exp(-Math.max(0, nDoses) * ke * safeTau);

  const concAt = (t: number) => {
    const time = Math.max(0, t);
    const n = Math.floor(time / safeTau) + 1; // number of doses given up to t
    const tSinceLast = time - (n - 1) * safeTau;
    const geom = (1 - Math.exp(-n * ke * safeTau)) / (1 - expFactor);
    return c0Single * geom * Math.exp(-ke * tSinceLast);
  };

  return {
    ke,
    cl,
    c0Single,
    rAc,
    cssMax,
    cssMin,
    cssAvg,
    peakTroughRatio,
    time97SS,
    fractionSSAfterDoses,
    concAt,
  };
}

// ---------------------------------------------------------------------------
// 4. Hill concentration-response equation (EC50, Emax, Hill slope n)
// ---------------------------------------------------------------------------

export function computeHillEffect(concNm: number, eMaxPct: number, ec50Nm: number, hillN = 1) {
  const c = Math.max(0, concNm);
  const eMax = Math.max(0, eMaxPct);
  const ec50 = Math.max(1e-6, ec50Nm);
  const n = Math.max(0.1, hillN);
  const cn = Math.pow(c, n);
  const en = Math.pow(ec50, n);
  return (eMax * cn) / (en + cn);
}

export function computePEC50(ec50Nm: number): number {
  const molar = Math.max(1e-18, ec50Nm) * 1e-9;
  return -Math.log10(molar);
}

// ---------------------------------------------------------------------------
// 5. Agonism & antagonism comparator
// ---------------------------------------------------------------------------

export type PdModelMode =
  | 'competitive'
  | 'noncompetitive'
  | 'partial_agonist';

export const PD_MODE_INFO: Record<
  PdModelMode,
  { label: string; description: string; equation: string }
> = {
  competitive: {
    label: 'Antagonista competitivo reversible',
    description: 'Desplaza la curva del agonista hacia la derecha (mayor EC₅₀ aparente) manteniendo E_max intacto si se eleva suficientemente la concentración de agonista.',
    equation: 'EC₅₀,ap = EC₅₀ · (1 + [I]/K_i)   |   E_max,ap = E_max',
  },
  noncompetitive: {
    label: 'Antagonista no competitivo / irreversible',
    description: 'Reduce E_max aparente de forma proporcional a 1/(1 + [I]/K_i) sin desplazar EC₅₀; aumentar la dosis del agonista no supera el techo reducido.',
    equation: 'E_max,ap = E_max / (1 + [I]/K_i)   |   EC₅₀,ap = EC₅₀',
  },
  partial_agonist: {
    label: 'Agonista parcial (solo vs. junto a agonista total)',
    description: 'Solo alcanza una eficacia intrínseca menor (E_max = 45 %). En presencia de un agonista total a alta concentración, compite por el receptor y actúa como antagonista funcional.',
    equation: 'E_parcial = 45 · C / (EC₅₀ + C)   |   Efecto combinado competitivo',
  },
};

export function computeAntagonismCurve(params: {
  mode: PdModelMode;
  concNm: number;
  baseEMax?: number;
  baseEC50Nm?: number;
  inhibitorRatio?: number; // [I]/Ki
}) {
  const eMax = params.baseEMax ?? 100;
  const ec50 = params.baseEC50Nm ?? 10;
  const ratio = Math.max(0, params.inhibitorRatio ?? 3);

  if (params.mode === 'competitive') {
    const ec50App = ec50 * (1 + ratio);
    return {
      eMaxApp: eMax,
      ec50App,
      effect: computeHillEffect(params.concNm, eMax, ec50App, 1),
    };
  }
  if (params.mode === 'noncompetitive') {
    const eMaxApp = eMax / (1 + ratio);
    return {
      eMaxApp,
      ec50App: ec50,
      effect: computeHillEffect(params.concNm, eMaxApp, ec50, 1),
    };
  }
  // Partial agonist competing with full agonist (Emax_P = 45, [P]/Kp = ratio)
  const pEMax = 45;
  const aTerm = params.concNm / ec50;
  const effect = (eMax * aTerm + pEMax * ratio) / (1 + aTerm + ratio);
  return {
    eMaxApp: eMax, // asymptotically approaches Emax when [A] >> [P]
    ec50App: ec50 * (1 + ratio),
    effect,
  };
}

// ---------------------------------------------------------------------------
// 6. Simulated PK variability & interaction scenarios
// ---------------------------------------------------------------------------

export interface PkScenario {
  id: string;
  label: string;
  clFactor: number;
  vdFactor: number;
  fFactor: number; // relative to baseline F=1.0 for oral conceptual note
  summary: string;
  riskTag: string;
}

export const PK_SCENARIOS: PkScenario[] = [
  {
    id: 'baseline',
    label: 'Referencia modelo',
    clFactor: 1.0,
    vdFactor: 1.0,
    fFactor: 1.0,
    summary: 'Adulto estándar ficticio: D = 100 mg, V_d = 40 L, CL = 5 L/h, τ = 12 h.',
    riskTag: 'Exposición basal (1,0× AUC)',
  },
  {
    id: 'cyp_inhibition',
    label: 'Inhibición CYP intensa',
    clFactor: 0.4,
    vdFactor: 1.0,
    fFactor: 1.0,
    summary: 'Reducción simulada del 60 % en aclaramiento hepático por interacción metabólica inhibidora.',
    riskTag: '↑ Riesgo de toxicidad (2,5× AUC)',
  },
  {
    id: 'cyp_induction',
    label: 'Inducción CYP enzimática',
    clFactor: 1.8,
    vdFactor: 1.0,
    fFactor: 1.0,
    summary: 'Aumento simulado del 80 % en expresión metabólica (proceso lento de días/semanas).',
    riskTag: '↑ Riesgo de falla terapéutica (0,56× AUC)',
  },
  {
    id: 'renal_impairment',
    label: 'Aclaramiento renal reducido',
    clFactor: 0.5,
    vdFactor: 1.0,
    fFactor: 1.0,
    summary: 'Fármaco ficticio de eliminación predominantemente renal con pérdida simulada del 50 % del CL total.',
    riskTag: 'Acumulación prolongada (2,0× t½ y AUC)',
  },
  {
    id: 'high_vd',
    label: 'Mayor V_d (hipoalbuminemia/edema)',
    clFactor: 1.0,
    vdFactor: 1.5,
    fFactor: 1.0,
    summary: 'Aumento del volumen aparente de distribución manteniendo CL constante: se prolonga t½ sin cambiar AUC.',
    riskTag: 'C_max inicial menor, t½ 1,5× (1,0× AUC)',
  },
  {
    id: 'poor_metabolizer',
    label: 'Metabolizador lento (genético)',
    clFactor: 0.35,
    vdFactor: 1.0,
    fFactor: 1.0,
    summary: 'Escenario farmacogenético ficticio con variante de baja actividad enzimática (CL reducido en 65 %).',
    riskTag: 'Exposición muy elevada (~2,9× AUC)',
  },
];

export function evaluatePkScenario(scenario: PkScenario) {
  const baseDose = 100;
  const baseVd = 40;
  const baseCl = 5;
  const tau = 12;

  const base = computeAccumulationModel(baseDose, (Math.LN2 * baseVd) / baseCl, tau, baseVd);
  const vd = baseVd * scenario.vdFactor;
  const cl = baseCl * scenario.clFactor;
  const tHalf = (Math.LN2 * vd) / cl;
  const sim = computeAccumulationModel(baseDose, tHalf, tau, vd);
  const aucRatio = ((baseDose * scenario.fFactor) / cl) / (baseDose / baseCl);

  return {
    base,
    sim,
    vd,
    cl,
    tHalf,
    aucRatio,
    baseAuc: baseDose / baseCl,
    simAuc: (baseDose * scenario.fFactor) / cl,
  };
}
