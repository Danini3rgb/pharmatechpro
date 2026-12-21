export type BiochemVisualKey =
  | 'amino_acid_titration'
  | 'michaelis_menten_kinetics'
  | 'enzyme_inhibition_compare'
  | 'metabolic_atp_balance'
  | 'glycolysis_cac_integration'
  | 'fed_fasting_integration';

export const BIOCHEM_META: Record<
  BiochemVisualKey,
  { title: string; subtitle: string; note: string }
> = {
  amino_acid_titration: {
    title: 'Curva de titulación ácido-base y punto isoeléctrico (pI) de aminoácidos',
    subtitle: 'Selecciona el aminoácido y ajusta el pH para inspeccionar carga neta, pK_a, zona amortiguadora y pI.',
    note: 'Modelo basado en la ecuación de Henderson-Hasselbalch (25 °C, fuerza iónica ideal). Los pK_a reales varían ligeramente dentro de un péptido plegado.',
  },
  michaelis_menten_kinetics: {
    title: 'Cinética enzimática de Michaelis-Menten: v = (Vmax · [S]) / (Km + [S])',
    subtitle: 'Modifica Vmax, Km y [S] para analizar saturación, régimen de pseudo-primer orden y eficiencia catalítica.',
    note: 'Supuestos: estado estacionario (Briggs-Haldane), enzima única monomérica, [S] ≫ [E]_T y velocidad inicial v₀ sin producto significativo.',
  },
  enzyme_inhibition_compare: {
    title: 'Patrones de inhibición reversible: competitiva, no competitiva, acompetitiva y mixta',
    subtitle: 'Compara la curva hiperbólica con inhibidor frente al control sin inhibidor y revisa Km,ap y Vmax,ap.',
    note: 'Factores α = 1 + [I]/K_I (unión a E) y α′ = 1 + [I]/K_I′ (unión a ES). Válido para inhibición reversible en equilibrio.',
  },
  metabolic_atp_balance: {
    title: 'Balance energético simplificado de rutas catabólicas (ATP neto)',
    subtitle: 'Alterna entre glucólisis anaeróbica, oxidación completa de glucosa (dos lanzaderas) y β-oxidación de palmitato.',
    note: 'Estándar bioenergético moderno: 1 NADH ≈ 2,5 ATP y 1 FADH₂ ≈ 1,5 ATP (no 3 y 2). El rendimiento real varía por fuga protónica y transporte.',
  },
  glycolysis_cac_integration: {
    title: 'Integración metabólica: glucólisis citosólica, piruvato y ciclo del ácido cítrico',
    subtitle: 'Explora los puntos de control irreversibles, enzimas reguladoras, cofactores redox y destinos del piruvato.',
    note: 'Representación esquemática de la compartimentación citosol–mitocondria en eucariotas con oxígeno disponible.',
  },
  fed_fasting_integration: {
    title: 'Regulación hormonal e integración hígado–músculo–tejido adiposo–cerebro',
    subtitle: 'Compara la razón insulina/glucagón y el destino de los sustratos energéticos en alimentación, ayuno y ejercicio.',
    note: 'Modelo cualitativo-didáctico; las transiciones horarias reales dependen de reservas previas de glucógeno, dieta y estado metabólico.',
  },
};

// ---------------------------------------------------------------------------
// 1. Amino acid titration & pI
// ---------------------------------------------------------------------------

export interface AminoAcidProfile {
  id: 'glycine' | 'alanine' | 'glutamate' | 'histidine' | 'lysine';
  name: string;
  code: string;
  category: string;
  pKa1: number; // alpha-COOH
  pKa2: number; // alpha-NH3+
  pKaR?: number;
  rType?: 'acidic' | 'basic';
}

export const AMINO_ACIDS: AminoAcidProfile[] = [
  { id: 'glycine', name: 'Glicina', code: 'Gly (G)', category: 'Alifático neutro', pKa1: 2.34, pKa2: 9.60 },
  { id: 'alanine', name: 'Alanina', code: 'Ala (A)', category: 'Alifático apolar', pKa1: 2.34, pKa2: 9.69 },
  { id: 'glutamate', name: 'Glutamato', code: 'Glu (E)', category: 'Ácido (aniónico a pH 7)', pKa1: 2.19, pKa2: 9.67, pKaR: 4.25, rType: 'acidic' },
  { id: 'histidine', name: 'Histidina', code: 'His (H)', category: 'Básico aromático (imidazol)', pKa1: 1.82, pKa2: 9.17, pKaR: 6.00, rType: 'basic' },
  { id: 'lysine', name: 'Lisina', code: 'Lys (K)', category: 'Básico (catiónico a pH 7)', pKa1: 2.18, pKa2: 8.95, pKaR: 10.53, rType: 'basic' },
];

export function computeAminoAcidPI(aa: AminoAcidProfile): number {
  if (aa.pKaR === undefined || !aa.rType) {
    return (aa.pKa1 + aa.pKa2) / 2;
  }
  if (aa.rType === 'acidic') {
    const vals = [aa.pKa1, aa.pKaR].sort((a, b) => a - b);
    return (vals[0] + vals[1]) / 2;
  }
  const vals = [aa.pKaR, aa.pKa2].sort((a, b) => a - b);
  return (vals[0] + vals[1]) / 2;
}

export function computeNetChargeAtPH(aa: AminoAcidProfile, pH: number): number {
  // COOH -> COO- contributes -1 / (1 + 10^(pKa - pH))
  const alphaCarboxyl = -1 / (1 + Math.pow(10, aa.pKa1 - pH));
  // NH3+ -> NH2 contributes +1 / (1 + 10^(pH - pKa))
  const alphaAmino = 1 / (1 + Math.pow(10, pH - aa.pKa2));
  let rCharge = 0;
  if (aa.pKaR !== undefined && aa.rType === 'acidic') {
    rCharge = -1 / (1 + Math.pow(10, aa.pKaR - pH));
  } else if (aa.pKaR !== undefined && aa.rType === 'basic') {
    rCharge = 1 / (1 + Math.pow(10, pH - aa.pKaR));
  }
  return alphaCarboxyl + alphaAmino + rCharge;
}

export function computeTitrationCurve(aa: AminoAcidProfile) {
  const maxCharge = aa.rType === 'basic' ? 2 : 1;
  const samples: { eqOH: number; pH: number; charge: number }[] = [];
  for (let i = 0; i <= 60; i++) {
    const pH = 0.5 + (i / 60) * 12.5;
    const charge = computeNetChargeAtPH(aa, pH);
    const eqOH = maxCharge - charge;
    samples.push({ eqOH, pH, charge });
  }
  return { pI: computeAminoAcidPI(aa), samples, maxEq: aa.pKaR !== undefined ? 3 : 2 };
}

// ---------------------------------------------------------------------------
// 2. Michaelis-Menten kinetics
// ---------------------------------------------------------------------------

export function computeMichaelisMenten(
  vMax: number, // µmol/(L·min) or µM/min
  kM: number, // mM
  sConc: number, // mM
  eTotalUm = 0.5, // µM
) {
  const safeKm = Math.max(0.1, kM);
  const safeVmax = Math.max(1, vMax);
  const safeS = Math.max(0, sConc);
  const v0 = (safeVmax * safeS) / (safeKm + safeS);
  const fracVmax = (v0 / safeVmax) * 100;
  // kcat in min^-1 = Vmax (µM/min) / [E]T (µM)
  const kCatMin = eTotalUm > 0 ? safeVmax / eTotalUm : 0;
  // efficiency in mM^-1 min^-1
  const effMmMin = safeKm > 0 ? kCatMin / safeKm : 0;

  const curve = Array.from({ length: 41 }, (_, i) => {
    const s = (i / 40) * 50; // 0..50 mM
    return { s, v: (safeVmax * s) / (safeKm + s) };
  });

  const regime =
    safeS < 0.2 * safeKm
      ? 'Pseudo-primer orden (v ≈ [Vmax/Km]·[S], proporcional a [S])'
      : safeS > 5 * safeKm
      ? 'Saturación cercana a orden cero (v se aproxima a Vmax)'
      : 'Régimen mixto intermedio alrededor de Km (v = 50 % Vmax en [S] = Km)';

  return { v0, fracVmax, kCatMin, effMmMin, curve, regime };
}

// ---------------------------------------------------------------------------
// 3. Reversible enzyme inhibition comparison
// ---------------------------------------------------------------------------

export type InhibitionType = 'competitive' | 'noncompetitive' | 'uncompetitive' | 'mixed';

export function computeInhibition(
  type: InhibitionType,
  vMax: number,
  kM: number,
  alpha: number, // >= 1 (binding to free E)
  alphaPrime: number, // >= 1 (binding to ES)
) {
  const a = type === 'uncompetitive' ? 1 : Math.max(1, alpha);
  const ap =
    type === 'competitive'
      ? 1
      : type === 'noncompetitive'
      ? a
      : Math.max(1, alphaPrime);

  const vMaxApp = vMax / ap;
  const kMApp = (kM * a) / ap;

  const curve = Array.from({ length: 41 }, (_, i) => {
    const s = (i / 40) * 50;
    return {
      s,
      vControl: (vMax * s) / (kM + s),
      vInhibited: (vMax * s) / (a * kM + ap * s),
    };
  });

  // Lineweaver-Burk summary: 1/v = (α·Km/Vmax)(1/[S]) + α'/Vmax
  const slopeControl = kM / vMax;
  const slopeInhibited = (a * kM) / vMax;
  const yInterceptControl = 1 / vMax;
  const yInterceptInhibited = ap / vMax;

  return {
    type,
    a,
    ap,
    vMaxApp,
    kMApp,
    slopeControl,
    slopeInhibited,
    yInterceptControl,
    yInterceptInhibited,
    curve,
  };
}

// ---------------------------------------------------------------------------
// 4. Simplified metabolic ATP balance
// ---------------------------------------------------------------------------

export interface AtpBalanceModel {
  id: 'anaerobic' | 'glucose_malate' | 'glucose_g3p' | 'palmitate';
  label: string;
  substrate: string;
  totalAtp: number;
  directAtp: number;
  nadhCount: number;
  fadh2Count: number;
  breakdown: [string, string][];
  limitNote: string;
}

export const ATP_BALANCE_MODELS: AtpBalanceModel[] = [
  {
    id: 'anaerobic',
    label: 'Fermentación láctica (anaeróbica)',
    substrate: '1 mol Glucosa → 2 mol Lactato',
    totalAtp: 2,
    directAtp: 2,
    nadhCount: 0,
    fadh2Count: 0,
    breakdown: [
      ['Fase de inversión (HK + PFK-1)', '−2 ATP'],
      ['Fase de rendimiento (PGK + PK ×2)', '+4 ATP'],
      ['Regeneración de NAD⁺ (LDH ×2)', '2 NADH consumidos (0 ATP extra)'],
    ],
    limitNote: 'No requiere O₂ ni mitocondrias (ej. eritrocitos), pero extrae apenas ~6 % del ATP potencial aerobio.',
  },
  {
    id: 'glucose_malate',
    label: 'Glucosa aeróbica (lanzadera malato-aspartato)',
    substrate: '1 mol Glucosa + 6 O₂ → 6 CO₂ + 6 H₂O',
    totalAtp: 32,
    directAtp: 4,
    nadhCount: 10,
    fadh2Count: 2,
    breakdown: [
      ['Glucólisis (citosol)', '+2 ATP, +2 NADH (5 ATP vía malato-aspartato)'],
      ['Piruvato deshidrogenasa (×2)', '+2 NADH (5 ATP)'],
      ['Ciclo del ácido cítrico (×2)', '+2 GTP/ATP, +6 NADH (15 ATP), +2 FADH₂ (3 ATP)'],
    ],
    limitNote: 'Máximo teórico moderno (~32 ATP, típico de hígado y corazón) usando 2,5 ATP/NADH y 1,5 ATP/FADH₂.',
  },
  {
    id: 'glucose_g3p',
    label: 'Glucosa aeróbica (lanzadera glicerol-3-fosfato)',
    substrate: '1 mol Glucosa + 6 O₂ → 6 CO₂ + 6 H₂O',
    totalAtp: 30,
    directAtp: 4,
    nadhCount: 8,
    fadh2Count: 4,
    breakdown: [
      ['Glucólisis (citosol)', '+2 ATP, +2 NADH → 2 FADH₂ mit. (3 ATP)'],
      ['Piruvato deshidrogenasa (×2)', '+2 NADH (5 ATP)'],
      ['Ciclo del ácido cítrico (×2)', '+2 GTP/ATP, +6 NADH (15 ATP), +2 FADH₂ (3 ATP)'],
    ],
    limitNote: 'Típico de músculo esquelético y cerebro: pierde 1 ATP por cada NADH citosólico respecto de malato-aspartato.',
  },
  {
    id: 'palmitate',
    label: 'β-oxidación de palmitato (C₁₆:₀)',
    substrate: '1 mol Palmitato → 8 Acetil-CoA → 16 CO₂',
    totalAtp: 106,
    directAtp: 6, // 8 GTP from CAC minus 2 ATP-equivalents activation
    nadhCount: 31, // 7 + 24
    fadh2Count: 15, // 7 + 8
    breakdown: [
      ['Activación a palmitoil-CoA', '−2 equivalentes ATP (ATP → AMP + PPi)'],
      ['7 ciclos de β-oxidación', '+7 NADH (17,5 ATP) + 7 FADH₂ (10,5 ATP)'],
      ['8 Acetil-CoA en CAC', '+8 GTP + 24 NADH (60 ATP) + 8 FADH₂ (12 ATP) = 80 ATP'],
    ],
    limitNote: '108 ATP brutos − 2 ATP activación = 106 ATP netos. No considera transporte mitocondrial de carnitina ni fuga protónica.',
  },
];

// ---------------------------------------------------------------------------
// 5. Glycolysis & CAC interactive hub
// ---------------------------------------------------------------------------

export interface PathwayNode {
  id: string;
  label: string;
  compartment: 'Citosol' | 'Mitocondria';
  enzyme: string;
  energy: string;
  regulation: string;
}

export const PATHWAY_NODES: PathwayNode[] = [
  {
    id: 'hk',
    label: 'Glucosa → G6P',
    compartment: 'Citosol',
    enzyme: 'Hexoquinasa / Glucoquinasa',
    energy: '−1 ATP (irreversible)',
    regulation: 'HK inhibida por G6P (baja Km); glucoquinasa hepática con alta Km y regulada por insulina/F6P.',
  },
  {
    id: 'pfk1',
    label: 'F6P → F1,6BP',
    compartment: 'Citosol',
    enzyme: 'Fosfofructoquinasa-1 (PFK-1)',
    energy: '−1 ATP (paso comprometido)',
    regulation: 'Activada por AMP y F2,6BP; inhibida por ATP, citrato y H⁺. Principal marcapasos glucolítico.',
  },
  {
    id: 'pk',
    label: 'PEP → Piruvato',
    compartment: 'Citosol',
    enzyme: 'Piruvato quinasa (PK)',
    energy: '+1 ATP por triosa (+2 por glucosa)',
    regulation: 'Activada por F1,6BP (prealimentación); inhibida por ATP, alanina y fosforilación por glucagón en hígado.',
  },
  {
    id: 'pdh',
    label: 'Piruvato → Acetil-CoA',
    compartment: 'Mitocondria',
    enzyme: 'Complejo piruvato deshidrogenasa (PDH)',
    energy: '+1 NADH, libera 1 CO₂ (irreversible)',
    regulation: 'Requiere 5 cofactores (TPP/B₁, FAD/B₂, NAD⁺/B₃, CoA/B₅, lipoato). Inhibida por NADH, acetil-CoA y ATP.',
  },
  {
    id: 'cs_idh',
    label: 'Acetil-CoA → α-Cetoglutarato',
    compartment: 'Mitocondria',
    enzyme: 'Citrato sintasa e isocitrato deshidrogenasa',
    energy: '+1 NADH y 1 CO₂ por vuelta (IDH)',
    regulation: 'Citrato sintasa e IDH se inhiben por ATP/NADH y se activan por ADP y Ca²⁺ (acoplamiento a contracción).',
  },
  {
    id: 'kgdh_end',
    label: 'α-CG → Oxalacetato (cierre CAC)',
    compartment: 'Mitocondria',
    enzyme: 'α-CG deshidrogenasa, succinil-CoA sintetasa, SDH, MDH',
    energy: '+2 NADH, +1 FADH₂, +1 GTP, +1 CO₂',
    regulation: 'SDH (Complejo II) conecta físicamente el ciclo de Krebs con la cadena respiratoria mitocondrial.',
  },
];

// ---------------------------------------------------------------------------
// 6. Fed / fasting / stress multi-organ integration
// ---------------------------------------------------------------------------

export interface MetabolicStateInfo {
  id: 'fed' | 'early_fast' | 'prolonged_fast' | 'exercise';
  label: string;
  ratio: string;
  liver: string;
  muscle: string;
  adipose: string;
  brain: string;
}

export const METABOLIC_STATES: MetabolicStateInfo[] = [
  {
    id: 'fed',
    label: 'Estado alimentado (posprandial)',
    ratio: 'Insulina / Glucagón ↑↑ ALTA',
    liver: 'Glucólisis, glucogénesis y lipogénesis (VLDL). Captación vía GLUT2.',
    muscle: 'Captación vía GLUT4 estimulada por insulina; síntesis de glucógeno y proteínas.',
    adipose: 'Captación de glucosa (GLUT4), síntesis de triglicéridos; lipólisis inhibida (LSH inactiva).',
    brain: 'Oxida glucosa exclusivamente (captación GLUT1/GLUT3 independiente de insulina).',
  },
  {
    id: 'early_fast',
    label: 'Ayuno temprano (4–12 h)',
    ratio: 'Insulina / Glucagón ↓ BAJA',
    liver: 'Activa glucogenólisis (sostiene glucemia) e inicia gluconeogénesis progresiva.',
    muscle: 'Reduce captación de glucosa; comienza a oxidar ácidos grasos libres.',
    adipose: 'Activa lipasa sensible a hormonas (LSH) liberando ácidos grasos y glicerol.',
    brain: 'Mantiene consumo obligatorio de glucosa (~100–120 g/día).',
  },
  {
    id: 'prolonged_fast',
    label: 'Ayuno prolongado (>24 h)',
    ratio: 'Insulina / Glucagón ↓↓ MUY BAJA',
    liver: 'Glucógeno agotado; gluconeogénesis intensa (glicerol, lactato, aa) y cetogénesis.',
    muscle: 'Usa ácidos grasos y reserva cuerpos cetónicos; minimiza proteólisis progresivamente.',
    adipose: 'Lipólisis elevada sostenida proveyendo combustible principal al organismo.',
    brain: 'Se adapta gradualmente a oxidar cuerpos cetónicos (β-hidroxibutirato/acetoacetato), ahorrando proteína.',
  },
  {
    id: 'exercise',
    label: 'Ejercicio / estrés adrenérgico',
    ratio: 'Insulina ↓ · Glucagón / Adrenalina ↑↑',
    liver: 'Glucogenólisis rápida (adrenalina/glucagón) y gluconeogénesis desde lactato (ciclo de Cori).',
    muscle: 'Translocación de GLUT4 por contracción (AMPK/Ca²⁺), glucogenólisis y β-oxidación.',
    adipose: 'Lipólisis activada por receptores β-adrenérgicos (AMPc/PKA).',
    brain: 'Sostenido por glucemia hepática constante; mayor perfusión coordinada con SNC.',
  },
];
