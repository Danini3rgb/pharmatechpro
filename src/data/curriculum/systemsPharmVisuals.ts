export type SystemsPharmVisualKey =
  | 'autonomic_receptors_organs'
  | 'conc_response_curves'
  | 'raas_pathway'
  | 'cardio_hemodynamics'
  | 'nephron_diuretics'
  | 'coagulation_cascade';

export const SYS_PHARM_VISUAL_META: Record<
  SystemsPharmVisualKey,
  { title: string; subtitle: string; badge: string }
> = {
  autonomic_receptors_organs: {
    title: 'Receptores autonómicos, señalización y órganos efectores',
    subtitle:
      'Explora el acoplamiento molecular (proteínas G o canales iónicos), el segundo mensajero predominante y la respuesta fisiológica esperada en tejidos diana.',
    badge: 'Simulación educativa · Sistema nervioso autónomo',
  },
  conc_response_curves: {
    title: 'Curvas concentración–respuesta: agonismo, antagonismo y selectividad',
    subtitle:
      'Compara cómo un agonista parcial, un antagonista competitivo reversible o un antagonista no competitivo desplazan EC50 aparente y Emax en escala logarítmica.',
    badge: 'Simulación educativa · Farmacodinámica cuantitativa',
  },
  raas_pathway: {
    title: 'Sistema renina–angiotensina–aldosterona (SRAA) y puntos de bloqueo',
    subtitle:
      'Selecciona una clase farmacológica para visualizar qué paso enzimático o receptor se inhibe y cómo cambian angiotensina II, aldosterona, bradicinina y presión arterial.',
    badge: 'Simulación educativa · Fisiología y bloqueo del SRAA',
  },
  cardio_hemodynamics: {
    title: 'Hemodinámica cardiovascular y demanda miocárdica de oxígeno',
    subtitle:
      'Modifica frecuencia cardíaca, precarga, poscarga y contractilidad (o aplica un perfil farmacológico ilustrativo) para observar gasto cardíaco, PAM y doble producto.',
    badge: 'Simulación educativa · Modelo hemodinámico simplificado',
  },
  nephron_diuretics: {
    title: 'Nefrona y sitios de acción de los diuréticos',
    subtitle:
      'Haz clic sobre cada segmento tubular para inspeccionar el transportador inhibido, la fracción de Na⁺ no reabsorbida estimada y las alteraciones hidroelectrolíticas típicas.',
    badge: 'Simulación educativa · Transporte tubular renal',
  },
  coagulation_cascade: {
    title: 'Hemostasia, cascada de coagulación y dianas farmacológicas',
    subtitle:
      'Identifica dónde actúan antiagregantes, heparinas, warfarina, anticoagulantes orales directos y fibrinolíticos, junto con su parámetro conceptual de monitoreo.',
    badge: 'Simulación educativa · Hemostasia y antitrombóticos',
  },
};

/* ============================================================================
 * 1. Receptores autonómicos y órganos efectores
 * ============================================================================ */

export interface AutonomicReceptorInfo {
  id: string;
  name: string;
  system: 'Simpático (adrenérgico)' | 'Parasimpático (colinérgico)' | 'Autonómico ganglionar / placa';
  coupling: string;
  secondMessenger: string;
  organs: string[];
  effect: string;
  agonistExample: string;
  antagonistExample: string;
  safetyNote: string;
}

export const AUTONOMIC_RECEPTORS: AutonomicReceptorInfo[] = [
  {
    id: 'alpha1',
    name: 'α1',
    system: 'Simpático (adrenérgico)',
    coupling: 'GPCR acoplado a Gq/11',
    secondMessenger: '↑ PLC → ↑ IP3/DAG → ↑ Ca²⁺ citosólico',
    organs: ['Arteriolas y venas periféricas', 'Músculo radial del iris', 'Cuello vesical y próstata'],
    effect: 'Vasoconstricción (↑ RVP y PA), midriasis sin cicloplejía y contracción del esfínter uretral.',
    agonistExample: 'Fenilefrina (vasoconstrictor / descongestionante)',
    antagonistExample: 'Prazosina, tamsulosina (α1A uroseletivo)',
    safetyNote: 'El bloqueo α1 puede provocar hipotensión ortostática y mareos, especialmente con la primera dosis.',
  },
  {
    id: 'alpha2',
    name: 'α2',
    system: 'Simpático (adrenérgico)',
    coupling: 'GPCR acoplado a Gi/o',
    secondMessenger: '↓ Adenilil ciclasa → ↓ AMPc / ↓ entrada de Ca²⁺',
    organs: ['Terminales presinápticas simpáticas', 'SNC (tronco encefálico)', 'Células β pancreáticas'],
    effect: 'Autorreceptor inhibitorio: reduce liberación de noradrenalina, disminuye tono simpático central y modera secreción de insulina.',
    agonistExample: 'Clonidina, metildopa (α-metilnoradrenalina)',
    antagonistExample: 'Yohimbina (referencia experimental)',
    safetyNote: 'La suspensión abrupta de agonistas α2 centrales puede desencadenar hipertensión de rebote.',
  },
  {
    id: 'beta1',
    name: 'β1',
    system: 'Simpático (adrenérgico)',
    coupling: 'GPCR acoplado a Gs',
    secondMessenger: '↑ Adenilil ciclasa → ↑ AMPc → ↑ PKA',
    organs: ['Nodo SA, AV y miocardio ventricular', 'Células yuxtaglomerulares renales'],
    effect: '↑ cronotropismo (FC), ↑ dromotropismo (conducción AV), ↑ inotropismo (contractilidad) y ↑ liberación de renina.',
    agonistExample: 'Dobutamina (predominio β1)',
    antagonistExample: 'Metoprolol, bisoprolol, atenolol (cardioselectivos)',
    safetyNote: 'La cardioselectividad β1 es relativa y disminuye a concentraciones altas; vigilar bradicardia y bloqueo AV.',
  },
  {
    id: 'beta2',
    name: 'β2',
    system: 'Simpático (adrenérgico)',
    coupling: 'GPCR acoplado a Gs',
    secondMessenger: '↑ AMPc → PKA (↓ activación MLCK en músculo liso)',
    organs: ['Músculo liso bronquial', 'Arteriolas del músculo esquelético', 'Útero e hígado / músculo esquelético'],
    effect: 'Broncodilatación, vasodilatación muscular, relajación uterina, glucogenólisis y captación intracelular de K⁺.',
    agonistExample: 'Salbutamol (SABA), salmeterol (LABA)',
    antagonistExample: 'Propranolol (bloqueo no selectivo β1/β2)',
    safetyNote: 'Bloqueo β2 no selectivo puede precipitar broncoespasmo en asma y enmascarar síntomas adrenérgicos de hipoglucemia.',
  },
  {
    id: 'beta3',
    name: 'β3',
    system: 'Simpático (adrenérgico)',
    coupling: 'GPCR acoplado a Gs',
    secondMessenger: '↑ AMPc → PKA',
    organs: ['Músculo detrusor vesical', 'Tejido adiposo'],
    effect: 'Relajación del detrusor vesical (aumenta capacidad de llenado) y lipólisis.',
    agonistExample: 'Mirabegrón (vejiga hiperactiva)',
    antagonistExample: 'Sin antagonistas clínicos de uso común',
    safetyNote: 'Puede asociarse a elevaciones leves de presión arterial; considerar comorbilidad cardiovascular.',
  },
  {
    id: 'M1',
    name: 'M1',
    system: 'Parasimpático (colinérgico)',
    coupling: 'GPCR acoplado a Gq/11',
    secondMessenger: '↑ PLC → ↑ IP3/DAG → ↑ Ca²⁺ citosólico',
    organs: ['SNC (corteza e hipocampo)', 'Ganglios entéricos / células parietales'],
    effect: 'Modulación cognitiva y memoria, excitación neuronal y estímulo indirecto de secreción ácida gástrica.',
    agonistExample: 'Cevimelina (referencia mixta)',
    antagonistExample: 'Atropina (no selectivo), pirenzepina (selectivo)',
    safetyNote: 'El bloqueo M1 central en adultos mayores aumenta riesgo de confusión, somnolencia y deterioro cognitivo.',
  },
  {
    id: 'M2',
    name: 'M2',
    system: 'Parasimpático (colinérgico)',
    coupling: 'GPCR acoplado a Gi/o',
    secondMessenger: '↓ AMPc y apertura de canales K⁺ (GIRK)',
    organs: ['Nodo SA, nodo AV y aurículas cardíacas'],
    effect: 'Hiperpolarización del nodo SA/AV: ↓ frecuencia cardíaca y ↓ velocidad de conducción auriculoventricular.',
    agonistExample: 'Acetilcolina, metacolina (uso diagnóstico)',
    antagonistExample: 'Atropina (revierte bradicardia vagal)',
    safetyNote: 'Agonistas colinérgicos sistémicos pueden producir bradicardia severa o bloqueo AV en sujetos susceptibles.',
  },
  {
    id: 'M3',
    name: 'M3',
    system: 'Parasimpático (colinérgico)',
    coupling: 'GPCR acoplado a Gq/11',
    secondMessenger: '↑ IP3/DAG → ↑ Ca²⁺ (y NO endotelial en vasos intactos)',
    organs: ['Glándulas exocrinas', 'Bronquios', 'Tubo digestivo y detrusor', 'Músculo esfínter del iris'],
    effect: 'Secreción salival/lagrimal/bronquial, broncoconstricción, peristaltismo, vaciamiento vesical y miosis.',
    agonistExample: 'Pilocarpina, betanecol',
    antagonistExample: 'Ipratropio, tiotropio (inhalados), oxibutinina',
    safetyNote: 'Los antimuscarínicos producen xerostomía, estreñimiento, retención urinaria, visión borrosa y riesgo en glaucoma de ángulo cerrado.',
  },
  {
    id: 'NN',
    name: 'NN',
    system: 'Autonómico ganglionar / placa',
    coupling: 'Canal iónico dependiente de ligando (pentámero)',
    secondMessenger: 'Entrada rápida de Na⁺/Ca²⁺ → despolarización',
    organs: ['Ganglios simpáticos y parasimpáticos', 'Médula suprarrenal', 'SNC'],
    effect: 'Transmisión excitatoria rápida en ambas divisiones autonómicas y liberación suprarrenal de adrenalina.',
    agonistExample: 'Nicotina (activación inicial seguida de desensibilización)',
    antagonistExample: 'Mecamilamina (uso histórico/experimental)',
    safetyNote: 'Al estar en ambas ramas, la respuesta global depende del tono basal predominante en cada órgano.',
  },
  {
    id: 'NM',
    name: 'NM',
    system: 'Autonómico ganglionar / placa',
    coupling: 'Canal iónico dependiente de ligando (pentámero)',
    secondMessenger: 'Entrada rápida de Na⁺ → potencial de placa motora',
    organs: ['Unión neuromuscular del músculo esquelético'],
    effect: 'Contración voluntaria y refleja del músculo esquelético (vía somática, no estrictamente autonómica).',
    agonistExample: 'Acetilcolina, succinilcolina (despolarizante)',
    antagonistExample: 'Rocuronio, vecuronio (bloqueadores no despolarizantes)',
    safetyNote: 'Los bloqueadores neuromusculares paralizan musculatura respiratoria y requieren soporte ventilatorio controlado.',
  },
];

/* ============================================================================
 * 2. Curvas concentración–respuesta (agonismo, antagonismo, selectividad)
 * ============================================================================ */

export type CurveMode =
  | 'partial_agonist'
  | 'competitive_antagonist'
  | 'noncompetitive_antagonist'
  | 'selectivity_window';

export interface CurveModeMeta {
  id: CurveMode;
  label: string;
  mechanism: string;
  ec50Effect: string;
  emaxEffect: string;
}

export const CURVE_MODES: CurveModeMeta[] = [
  {
    id: 'partial_agonist',
    label: 'Agonista parcial',
    mechanism: 'Se une al mismo sitio ortostérico pero con menor eficacia intrínseca (α < 1).',
    ec50Effect: 'Puede ser más o menos potente que el agonista completo.',
    emaxEffect: 'Emax reducido; puede antagonizar al agonista completo cuando coexisten.',
  },
  {
    id: 'competitive_antagonist',
    label: 'Antagonista competitivo reversible',
    mechanism: 'Compite por el sitio activo; su bloqueo es superable aumentando [agonista].',
    ec50Effect: 'Aumenta EC50 aparente (desplaza la curva hacia la derecha).',
    emaxEffect: 'Se conserva el Emax con concentraciones suficientemente altas.',
  },
  {
    id: 'noncompetitive_antagonist',
    label: 'Antagonista no competitivo',
    mechanism: 'Bloqueo irreversible o alostérico negativo que reduce receptores funcionales.',
    ec50Effect: 'EC50 aparente similar (si no hay receptores de reserva significativos).',
    emaxEffect: 'Disminuye Emax de forma insuperable aun elevando [agonista].',
  },
  {
    id: 'selectivity_window',
    label: 'Ventana de selectividad (diana vs. off-target)',
    mechanism: 'Compara el efecto terapéutico deseado frente a un efecto adverso por afinidad secundaria.',
    ec50Effect: 'A mayor separación de EC50, mayor selectividad relativa.',
    emaxEffect: 'A concentraciones altas la selectividad se pierde y aparece el efecto adverso.',
  },
];

export interface CurveParams {
  mode: CurveMode;
  potencyFactor: number; // Antagonist ratio [I]/Ki or selectivity fold (1..30)
  partialAlpha: number; // 0.2..0.9 for partial agonist or fraction remaining for noncompetitive
  hillN: number; // 0.6..2.0
}

export function hillResponse(concNm: number, eMax: number, ec50Nm: number, hillN = 1): number {
  if (concNm <= 0 || ec50Nm <= 0 || eMax <= 0) return 0;
  const cn = Math.pow(concNm, hillN);
  const kn = Math.pow(ec50Nm, hillN);
  return (eMax * cn) / (kn + cn);
}

export function computeCurveComparison(params: CurveParams) {
  const baseEMax = 100;
  const baseEC50 = 10; // nM (simulado)
  const { mode, potencyFactor, partialAlpha, hillN } = params;

  let modEMax = baseEMax;
  let modEC50 = baseEC50;
  let modLabel = 'Curva comparada';

  if (mode === 'partial_agonist') {
    modEMax = baseEMax * partialAlpha;
    modEC50 = baseEC50 * (potencyFactor / 3);
    modLabel = 'Agonista parcial';
  } else if (mode === 'competitive_antagonist') {
    // Schild-like apparent EC50 shift: EC50' = EC50 * (1 + [I]/Ki)
    modEC50 = baseEC50 * (1 + potencyFactor);
    modEMax = baseEMax;
    modLabel = 'Agonista + antagonista competitivo';
  } else if (mode === 'noncompetitive_antagonist') {
    modEMax = baseEMax * partialAlpha;
    modEC50 = baseEC50;
    modLabel = 'Agonista + antagonista no competitivo';
  } else {
    modEMax = baseEMax;
    modEC50 = baseEC50 * potencyFactor;
    modLabel = 'Respuesta no deseada (receptor secundario)';
  }

  return {
    baseEMax,
    baseEC50,
    basePEC50: -Math.log10(baseEC50 * 1e-9),
    modEMax,
    modEC50,
    modPEC50: -Math.log10(modEC50 * 1e-9),
    shiftRatio: modEC50 / baseEC50,
    modLabel,
    hillN,
  };
}

/* ============================================================================
 * 3. Sistema Renina–Angiotensina–Aldosterona (SRAA)
 * ============================================================================ */

export type RaasBlockadeId = 'none' | 'beta_blocker' | 'renin_inh' | 'acei' | 'arb' | 'mra';

export interface RaasState {
  id: RaasBlockadeId;
  label: string;
  drugExample: string;
  targetNode: string;
  blockedStep: string;
  angI: 'Normal' | '↑' | '↓';
  angII: 'Normal' | '↑' | '↓';
  aldosterone: 'Normal' | '↑' | '↓';
  bradykinin: 'Normal' | '↑↑';
  potassium: 'Normal' | 'Riesgo de ↑ K⁺';
  bpTrend: string;
  keySafety: string;
}

export const RAAS_STATES: RaasState[] = [
  {
    id: 'none',
    label: 'Sin bloqueo',
    drugExample: 'Eje fisiológico basal',
    targetNode: 'Ninguno',
    blockedStep: 'Flujo completo de activación',
    angI: 'Normal',
    angII: 'Normal',
    aldosterone: 'Normal',
    bradykinin: 'Normal',
    potassium: 'Normal',
    bpTrend: 'Tono basal vasoconstrictor y retención de Na⁺/H₂O según volemia.',
    keySafety: 'La hiperactivación crónica favorece hipertensión, hipertrofia cardíaca y progresión renal.',
  },
  {
    id: 'beta_blocker',
    label: 'Betabloqueador (β1)',
    drugExample: 'Metoprolol, bisoprolol',
    targetNode: 'renin_release',
    blockedStep: 'Receptor β1 en células yuxtaglomerulares → ↓ liberación de renina',
    angI: '↓',
    angII: '↓',
    aldosterone: '↓',
    bradykinin: 'Normal',
    potassium: 'Normal',
    bpTrend: 'Descenso gradual de PA por menor renina y menor gasto cardíaco.',
    keySafety: 'Vigilar bradicardia, fatiga y precaución en asma según cardioselectividad.',
  },
  {
    id: 'renin_inh',
    label: 'Inhibidor directo de renina',
    drugExample: 'Aliskireno',
    targetNode: 'renin_enz',
    blockedStep: 'Bloquea la conversión de angiotensinógeno → angiotensina I',
    angI: '↓',
    angII: '↓',
    aldosterone: '↓',
    bradykinin: 'Normal',
    potassium: 'Riesgo de ↑ K⁺',
    bpTrend: 'Reduce actividad plasmática de renina y formación de Ang II.',
    keySafety: 'No combinar con IECA o ARA-II (doble bloqueo SRAA aumenta hiperkalemia y daño renal); contraindicado en embarazo.',
  },
  {
    id: 'acei',
    label: 'IECA',
    drugExample: 'Enalapril, lisinopril, ramipril',
    targetNode: 'ace',
    blockedStep: 'Inhibe la ECA: ↓ Ang I → Ang II y ↓ degradación de bradicinina',
    angI: '↑',
    angII: '↓',
    aldosterone: '↓',
    bradykinin: '↑↑',
    potassium: 'Riesgo de ↑ K⁺',
    bpTrend: 'Vasodilatación arteriolar y venosa, menos aldosterona y menor poscarga.',
    keySafety: 'Tos seca (bradicinina), angioedema raro pero grave, hiperkalemia, creatinina y contraindicación en embarazo.',
  },
  {
    id: 'arb',
    label: 'ARA-II',
    drugExample: 'Losartán, valsartán, candesartán',
    targetNode: 'at1',
    blockedStep: 'Antagoniza selectivamente el receptor AT1 de angiotensina II',
    angI: '↑',
    angII: '↑',
    aldosterone: '↓',
    bradykinin: 'Normal',
    potassium: 'Riesgo de ↑ K⁺',
    bpTrend: 'Bloquea vasoconstricción e hipertrofia mediada por AT1 sin elevar bradicinina.',
    keySafety: 'Menor tos seca que IECA, pero comparte riesgo de hiperkalemia, hipotensión, deterioro renal y teratogenicidad.',
  },
  {
    id: 'mra',
    label: 'ARM (ahorrador K⁺)',
    drugExample: 'Espironolactona, eplerenona',
    targetNode: 'aldosterone',
    blockedStep: 'Bloquea receptor de mineralocorticoides en el túbulo colector',
    angI: 'Normal',
    angII: 'Normal',
    aldosterone: '↑',
    bradykinin: 'Normal',
    potassium: 'Riesgo de ↑ K⁺',
    bpTrend: 'Reduce retención de Na⁺/H₂O y atenúa fibrosis cardíaca y vascular.',
    keySafety: 'Vigilar hiperkalemia y función renal; espironolactona puede causar ginecomastia (efecto antiandrogénico).',
  },
];

/* ============================================================================
 * 4. Hemodinámica cardiovascular
 * ============================================================================ */

export interface HemodynamicInputs {
  hr: number; // lpm (45..130)
  svBase: number; // mL (45..100)
  preload: number; // 0.7..1.3
  afterload: number; // RVP factor 0.65..1.45
  contractility: number; // 0.7..1.35
}

export interface HemodynamicPreset {
  id: string;
  label: string;
  note: string;
  inputs: HemodynamicInputs;
}

export const HEMODYNAMIC_PRESETS: HemodynamicPreset[] = [
  {
    id: 'basal',
    label: 'Basal simulado',
    note: 'Condición de referencia en reposo.',
    inputs: { hr: 72, svBase: 70, preload: 1.0, afterload: 1.0, contractility: 1.0 },
  },
  {
    id: 'bb',
    label: 'Betabloqueador',
    note: '↓ FC y ↓ contractilidad → cae el doble producto (menor demanda de O₂).',
    inputs: { hr: 56, svBase: 70, preload: 1.02, afterload: 0.96, contractility: 0.85 },
  },
  {
    id: 'acei_arb',
    label: 'IECA / ARA-II',
    note: '↓ poscarga (RVP) y leve ↓ precarga → menor PAM y trabajo sistólico.',
    inputs: { hr: 74, svBase: 70, preload: 0.92, afterload: 0.78, contractility: 1.0 },
  },
  {
    id: 'dhp',
    label: 'Calcioantagonista DHP',
    note: 'Potente vasodilatación arteriolar (↓ RVP); posible taquicardia refleja.',
    inputs: { hr: 84, svBase: 70, preload: 0.98, afterload: 0.74, contractility: 1.0 },
  },
  {
    id: 'nitrate',
    label: 'Nitrato orgánico',
    note: 'Predomina venodilatación → ↓ precarga y ↓ tensión parietal (antianginoso).',
    inputs: { hr: 82, svBase: 70, preload: 0.78, afterload: 0.92, contractility: 1.0 },
  },
  {
    id: 'loop_diuretic',
    label: 'Diurético de asa',
    note: '↓ volemia efectiva y precarga → alivio de congestión pulmonar.',
    inputs: { hr: 76, svBase: 70, preload: 0.82, afterload: 0.95, contractility: 1.0 },
  },
];

export function computeHemodynamics(inp: HemodynamicInputs) {
  // Educational simplified relationship:
  // Frank-Starling preload boosts SV; higher afterload modestly impedes ejection; contractility increases SV.
  const svMl = inp.svBase * Math.pow(inp.preload, 0.75) * inp.contractility / Math.pow(inp.afterload, 0.35);
  const coLMin = (inp.hr * svMl) / 1000;
  // Base TPR ~ 18.5 mmHg·min/L so basal MAP ≈ 93 mmHg
  const tpr = 18.5 * inp.afterload;
  const mapMmHg = coLMin * tpr;
  // Conceptual myocardial O2 demand index (proportional to HR × MAP × preload^0.3)
  const o2DemandIndex = (inp.hr * mapMmHg * Math.pow(inp.preload, 0.3)) / 1000;
  return {
    svMl,
    coLMin,
    tpr,
    mapMmHg,
    o2DemandIndex,
  };
}

/* ============================================================================
 * 5. Nefrona y sitios de acción de diuréticos
 * ============================================================================ */

export interface DiureticSite {
  id: 'proximal' | 'loop' | 'dct' | 'collecting' | 'osmotic';
  segment: string;
  drugClass: string;
  examples: string;
  target: string;
  naExcretionPct: number; // max fractional Na+ excretion (simulated educational range)
  naExcretionLabel: string;
  electrolytes: string;
  acidBase: string;
  adverseEffects: string;
}

export const DIURETIC_SITES: DiureticSite[] = [
  {
    id: 'proximal',
    segment: 'Túbulo contorneado proximal (TCP)',
    drugClass: 'Inhibidores de anhidrasa carbónica',
    examples: 'Acetazolamida',
    target: 'Anhidrasa carbónica luminal y citosólica (reabsorción de NaHCO₃)',
    naExcretionPct: 5,
    naExcretionLabel: '3–5 % del Na⁺ filtrado (baja potencia natriurética sostenida)',
    electrolytes: '↑ excreción de Na⁺, HCO₃⁻ y K⁺',
    acidBase: 'Tendencia a acidosis metabólica hiperclorémica',
    adverseEffects: 'Parestesias, somnolencia, cálculos renales (fosfato de calcio) y depleción de K⁺.',
  },
  {
    id: 'osmotic',
    segment: 'TCP y rama descendente del asa de Henle',
    drugClass: 'Diuréticos osmóticos',
    examples: 'Manitol (intravenoso)',
    target: 'Gradiente osmótico intraluminal que retiene agua (no bloquea un único cotransportador)',
    naExcretionPct: 12,
    naExcretionLabel: 'Variable (~10–15 % agua/solutos en uso agudo)',
    electrolytes: 'Expansión intravascular transitoria seguida de pérdida de agua libre y Na⁺',
    acidBase: 'Neutra (riesgo de alteración osmótica/volémica)',
    adverseEffects: 'Sobrecarga de volumen aguda (riesgo en IC), deshidratación e hipernatremia.',
  },
  {
    id: 'loop',
    segment: 'Rama ascendente gruesa del asa de Henle',
    drugClass: 'Diuréticos de asa',
    examples: 'Furosemida, torasemida, bumetanida',
    target: 'Cotransportador Na⁺/K⁺/2Cl⁻ (NKCC2)',
    naExcretionPct: 25,
    naExcretionLabel: '20–25 % del Na⁺ filtrado (alta eficacia / techo alto)',
    electrolytes: '↓ K⁺, ↓ Mg²⁺, ↑ excreción renal de Ca²⁺',
    acidBase: 'Tendencia a alcalosis metabólica por contracción y pérdida de H⁺ distal',
    adverseEffects: 'Hipokalemia, hipovolemia, hipotensión, hiperuricemia y ototoxicidad a dosis altas/rápidas.',
  },
  {
    id: 'dct',
    segment: 'Túbulo contorneado distal (TCD)',
    drugClass: 'Tiazidas y análogos',
    examples: 'Hidroclorotiazida, clortalidona, indapamida',
    target: 'Cotransportador Na⁺/Cl⁻ (NCC)',
    naExcretionPct: 8,
    naExcretionLabel: '5–10 % del Na⁺ filtrado (eficacia moderada)',
    electrolytes: '↓ K⁺, ↓ Na⁺ (hiponatremia), ↓ Mg²⁺ y ↓ excreción de Ca²⁺ (retiene Ca²⁺)',
    acidBase: 'Tendencia a alcalosis metabólica leve',
    adverseEffects: 'Hipokalemia, hiponatremia (adultos mayores), hiperuricemia, hiperglucemia y fotosensibilidad.',
  },
  {
    id: 'collecting',
    segment: 'Túbulo colector cortical',
    drugClass: 'Ahorradores de potasio (ARM y bloqueadores ENaC)',
    examples: 'Espironolactona, eplerenona; amilorida',
    target: 'Receptor de mineralocorticoides (MR) o canal epitelial de sodio (ENaC)',
    naExcretionPct: 3,
    naExcretionLabel: '1–3 % del Na⁺ filtrado (baja potencia; clave para retener K⁺)',
    electrolytes: 'Retiene K⁺ (riesgo de hiperkalemia) y H⁺; discreta natriuresis',
    acidBase: 'Tendencia a acidosis metabólica leve',
    adverseEffects: 'Hiperkalemia grave si se combina con IECA/ARA-II o ERC; ginecomastia con espironolactona.',
  },
];

/* ============================================================================
 * 6. Cascada de coagulación y antitrombóticos
 * ============================================================================ */

export interface CoagDrugInfo {
  id: string;
  label: string;
  group: 'Basal' | 'Antiagregante' | 'Anticoagulante parenteral' | 'Anticoagulante oral' | 'Fibrinolítico';
  examples: string;
  targetNodes: string[]; // SVG node ids to highlight
  mechanism: string;
  monitoring: string;
  reversalConcept: string;
  safetyNote: string;
}

export const COAG_DRUGS: CoagDrugInfo[] = [
  {
    id: 'none',
    label: 'Cascada basal',
    group: 'Basal',
    examples: 'Equilibrio hemostático',
    targetNodes: [],
    mechanism: 'La adhesión/agregación plaquetaria (hemostasia primaria) se estabiliza por la malla de fibrina generada por la cascada de coagulación (hemostasia secundaria).',
    monitoring: 'En condiciones basales: TP/INR (vía extrínseca/común) y TTPa (vía intrínseca/común).',
    reversalConcept: 'Regulación fisiológica por antitrombina, proteína C/S y plasmina.',
    safetyNote: 'Todo fármaco antitrombótico desplaza el balance hacia menor trombosis con mayor riesgo de sangrado.',
  },
  {
    id: 'asa',
    label: 'AAS (COX-1)',
    group: 'Antiagregante',
    examples: 'Ácido acetilsalicílico (dosis antiagregante)',
    targetNodes: ['platelets'],
    mechanism: 'Acetilación irreversible de COX-1 plaquetaria → ↓ síntesis de tromboxano A2 (TXA2) durante toda la vida de la plaqueta (~7–10 días).',
    monitoring: 'No requiere laboratorio de rutina; vigilancia clínica de sangrado digestivo.',
    reversalConcept: 'No posee antídoto farmacológico específico; la recuperación depende de plaquetas nuevas.',
    safetyNote: 'Riesgo de úlcera y hemorragia gastrointestinal, especialmente con AINE o anticoagulantes.',
  },
  {
    id: 'p2y12',
    label: 'Inhibidor P2Y12',
    group: 'Antiagregante',
    examples: 'Clopidogrel (profármaco), ticagrelor',
    targetNodes: ['platelets'],
    mechanism: 'Bloquea el receptor de ADP P2Y12 plaquetario, impidiendo la activación secundaria de GP IIb/IIIa.',
    monitoring: 'Vigilancia clínica; considerar interacciones (clopidogrel requiere activación por CYP2C19).',
    reversalConcept: 'Suspensión anticipada según tipo de fármaco en procedimientos de riesgo.',
    safetyNote: 'La doble antiagregación eleva significativamente el riesgo hemorrágico; evitar interacciones que resten activación a clopidogrel.',
  },
  {
    id: 'ufh',
    label: 'HNF (Heparina no fraccionada)',
    group: 'Anticoagulante parenteral',
    examples: 'Heparina sódica IV/SC',
    targetNodes: ['xa', 'iia'],
    mechanism: 'Potencia a la antitrombina III para inhibir de forma similar el factor Xa y la trombina (IIa).',
    monitoring: 'TTPa (o actividad anti-Xa según protocolo institucional) y recuento plaquetario.',
    reversalConcept: 'Sulfato de protamina (neutralización completa conceptual de HNF).',
    safetyNote: 'Vigilar trombocitopenia inducida por heparina (TIH) y osteoporosis en uso prolongado.',
  },
  {
    id: 'lmwh',
    label: 'HBPM',
    group: 'Anticoagulante parenteral',
    examples: 'Enoxaparina, dalteparina',
    targetNodes: ['xa'],
    mechanism: 'Cadenas más cortas: vía antitrombina inhiben preferentemente el factor Xa respecto a IIa.',
    monitoring: 'No suele requerir control rutinario; actividad anti-Xa en poblaciones especiales o deterioro renal.',
    reversalConcept: 'Reversión parcial con protamina (no neutraliza por completo el anti-Xa).',
    safetyNote: 'Eliminación predominantemente renal: riesgo de acumulación en enfermedad renal avanzada.',
  },
  {
    id: 'vka',
    label: 'Antagonista de vitamina K',
    group: 'Anticoagulante oral',
    examples: 'Warfarina, acenocumarol',
    targetNodes: ['vii', 'ix', 'x_prot', 'ii_prot'],
    mechanism: 'Inhibe VKORC1, reduciendo la γ-carboxilación hepática de factores dependientes de vitamina K (II, VII, IX, X, y proteínas C y S).',
    monitoring: 'INR (derivado del TP). Inicio y fin lentos (días).',
    reversalConcept: 'Vitamina K (efecto gradual); en emergencia se emplean concentrados protrombínicos según protocolo.',
    safetyNote: 'Múltiples interacciones con alimentos ricos en vitamina K, CYP2C9, antibióticos y fitoterapéuticos; teratógeno.',
  },
  {
    id: 'xa_inh',
    label: 'Inhibidor directo Factor Xa',
    group: 'Anticoagulante oral',
    examples: 'Rivaroxabán, apixabán, edoxabán',
    targetNodes: ['xa'],
    mechanism: 'Inhibición directa, reversible y selectiva del factor Xa libre y unido al coágulo.',
    monitoring: 'No requiere INR de rutina; se evalúa función renal, adherencia e interacciones (P-gp / CYP3A4).',
    reversalConcept: 'Estrategias de reversión específicas (p. ej., andexanet alfa donde esté disponible) o soporte hemostático.',
    safetyNote: 'Inicio rápido y vida media corta: omitir dosis reduce rápidamente la protección antitrombótica.',
  },
  {
    id: 'iia_inh',
    label: 'Inhibidor directo Trombina',
    group: 'Anticoagulante oral',
    examples: 'Dabigatrán',
    targetNodes: ['iia'],
    mechanism: 'Inhibe directamente el sitio activo de la trombina (IIa), impidiendo conversión de fibrinógeno a fibrina.',
    monitoring: 'No requiere INR rutinario; vigilar estrictamente función renal (alta excreción renal).',
    reversalConcept: 'Idarucizumab (anticuerpo monoclonal específico de reversión).',
    safetyNote: 'Interacciones con moduladores de P-gp; riesgo de dispepsia y sangrado digestivo.',
  },
  {
    id: 'fibrinolytic',
    label: 'Fibrinolítico',
    group: 'Fibrinolítico',
    examples: 'Alteplasa (tPA), tenecteplasa',
    targetNodes: ['fibrin'],
    mechanism: 'Activa plasminógeno → plasmina para degradar la malla de fibrina ya formada en trombos agudos.',
    monitoring: 'Uso exclusivamente hospitalario de urgencia bajo protocolos estrictos de sangrado.',
    reversalConcept: 'Antifibrinolíticos conceptuales según protocolo médico.',
    safetyNote: 'Mayor riesgo de hemorragia mayor e intracraneal; exige descartar contraindicaciones absolutas antes de su uso.',
  },
];
