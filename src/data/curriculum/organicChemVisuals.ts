export type OrganicVisualKey =
  | 'huckel_aromaticity'
  | 'eas_substituent_map'
  | 'carbonyl_reactivity'
  | 'stereochemistry_chirality'
  | 'ir_spectrum_sim'
  | 'nmr_spectrum_sim';

export const ORGANIC_VISUAL_META: Record<
  OrganicVisualKey,
  { title: string; subtitle: string; note: string }
> = {
  huckel_aromaticity: {
    title: 'Evaluador interactivo de aromaticidad y regla de Hückel (4n + 2)',
    subtitle: 'Selecciona un sistema cíclico para comprobar planitud, conjugación continua, número de electrones π y clasificación aromática.',
    note: 'Esquema conceptual original. La aromaticidad requiere simultáneamente: ciclo, planitud, conjugación completa y 4n + 2 electrones π (n = 0, 1, 2…).',
  },
  eas_substituent_map: {
    title: 'Mapa de orientación y reactividad en sustitución aromática electrofílica (SEAr)',
    subtitle: 'Haz clic en un sustituyente unido al benceno para visualizar efectos inductivo/resonante y posiciones preferentes del nuevo electrófilo.',
    note: 'Los halógenos (−Cl, −Br) son un caso clásico: desactivantes netos por efecto inductivo (−I), pero orientadores orto/para por donación resonante (+M).',
  },
  carbonyl_reactivity: {
    title: 'Reactividad relativa de compuestos carbonílicos y derivados de ácido',
    subtitle: 'Compara electrofilia del carbono C=O, estabilización por resonancia y capacidad del grupo saliente (Z⁻).',
    note: 'Aldehídos y cetonas suelen experimentar adición nucleofílica; los derivados de ácido (cloruros, anhídridos, ésteres, amidas) siguen sustitución nucleofílica acílica.',
  },
  stereochemistry_chirality: {
    title: 'Quiralidad, relaciones estereoisoméricas y basicidad de aminas/heterociclos',
    subtitle: 'Explora enantiómeros frente a diastereómeros y compara cómo la hibridación y la aromaticidad modifican la disponibilidad del par libre del nitrógeno.',
    note: 'Datos de pKₐH aproximados en agua (25 °C) con fines educativos. Las drogas quirales pueden diferir drásticamente en afinidad y metabolismo entre enantiómeros.',
  },
  ir_spectrum_sim: {
    title: 'Espectro infrarrojo (IR) simulado por grupo funcional',
    subtitle: 'Alterna entre cuatro familias orgánicas para identificar sus bandas diagnósticas en la región 4000–500 cm⁻¹.',
    note: 'Espectro educativo esquematizado (transmitancia vs. número de onda). No reemplaza espectros experimentales FTIR de referencia certificada.',
  },
  nmr_spectrum_sim: {
    title: 'Espectro simulado de RMN ¹H (desplazamiento δ y multiplicidad n + 1)',
    subtitle: 'Selecciona una molécula modelo e inspecciona desplazamiento químico (ppm), integración relativa y patrón de acoplamiento.',
    note: 'Simulación didáctica simplificada (sin acoplamientos de largo alcance ni efectos de solvente específicos).',
  },
};

export interface HuckelSpecies {
  id: string;
  name: string;
  formula: string;
  sides: number;
  piElectrons: number;
  cyclic: boolean;
  planar: boolean;
  conjugated: boolean;
  classification: 'Aromático' | 'Anti-aromático' | 'No aromático';
  explanation: string;
}

export const HUCKEL_SPECIES: HuckelSpecies[] = [
  {
    id: 'cyclopropenyl',
    name: 'Catión ciclopropenilo',
    formula: 'C₃H₃⁺',
    sides: 3,
    piElectrons: 2,
    cyclic: true,
    planar: true,
    conjugated: true,
    classification: 'Aromático',
    explanation: 'Cumple 4n + 2 con n = 0 (2 e⁻ π). Un orbital p vacío en el carbocatión permite conjugación continua y gran estabilización relativa.',
  },
  {
    id: 'cyclobutadiene',
    name: 'Ciclobutadieno',
    formula: 'C₄H₄',
    sides: 4,
    piElectrons: 4,
    cyclic: true,
    planar: true,
    conjugated: true,
    classification: 'Anti-aromático',
    explanation: 'Posee 4n e⁻ π (n = 1 → 4 e⁻). En geometría cuadrada plana resulta fuertemente desestabilizado y muy reactivo.',
  },
  {
    id: 'cyclopentadienyl',
    name: 'Anión ciclopentadienilo',
    formula: 'C₅H₅⁻',
    sides: 5,
    piElectrons: 6,
    cyclic: true,
    planar: true,
    conjugated: true,
    classification: 'Aromático',
    explanation: 'Al desprotonar el ciclopentadieno (pKₐ ≈ 16), el par libre ocupa un orbital p y completa un sexteto aromático (n = 1 → 6 e⁻ π).',
  },
  {
    id: 'benzene',
    name: 'Benceno',
    formula: 'C₆H₆',
    sides: 6,
    piElectrons: 6,
    cyclic: true,
    planar: true,
    conjugated: true,
    classification: 'Aromático',
    explanation: 'Arquetipo aromático: seis enlaces C–C equivalentes (~1,39 Å), 4n + 2 = 6 e⁻ π y energía de resonancia ≈ 150 kJ/mol.',
  },
  {
    id: 'cot',
    name: 'Ciclooctatetraeno',
    formula: 'C₈H₈',
    sides: 8,
    piElectrons: 8,
    cyclic: true,
    planar: false,
    conjugated: false,
    classification: 'No aromático',
    explanation: 'Si fuera plano tendría 8 e⁻ π (4n, anti-aromático). Evita la desestabilización adoptando conformación en “tina” no plana.',
  },
];

export interface EasSubstituent {
  id: 'oh' | 'ch3' | 'cl' | 'no2';
  label: string;
  inductive: string;
  resonance: string;
  activity: 'Activante fuerte' | 'Activante débil' | 'Desactivante débil' | 'Desactivante fuerte';
  orientation: 'ortho-para' | 'meta';
  exampleNote: string;
}

export const EAS_SUBSTITUENTS: EasSubstituent[] = [
  {
    id: 'oh',
    label: '−OH / −NH₂',
    inductive: '−I (electronegativo)',
    resonance: '+M fuerte (dona par libre)',
    activity: 'Activante fuerte',
    orientation: 'ortho-para',
    exampleNote: 'La donación resonante estabiliza extraordinariamente el complejo σ en posiciones orto y para; domina sobre −I.',
  },
  {
    id: 'ch3',
    label: '−CH₃ (alquilo)',
    inductive: '+I débil',
    resonance: 'Hiperconjugación',
    activity: 'Activante débil',
    orientation: 'ortho-para',
    exampleNote: 'El tolueno reacciona más rápido que el benceno en nitración, privilegiando sustitución en orto y para.',
  },
  {
    id: 'cl',
    label: '−Cl / −Br',
    inductive: '−I fuerte',
    resonance: '+M débil (pares libres)',
    activity: 'Desactivante débil',
    orientation: 'ortho-para',
    exampleNote: 'Excepción clásica: −I frena la velocidad global frente al benceno, pero +M estabiliza específicamente los intermediarios orto y para.',
  },
  {
    id: 'no2',
    label: '−NO₂ / −COOH',
    inductive: '−I fuerte',
    resonance: '−M fuerte (atractor)',
    activity: 'Desactivante fuerte',
    orientation: 'meta',
    exampleNote: 'Empobrece la densidad electrónica del anillo; el intermediario meta evita colocar la carga positiva junto al sustituyente atractor.',
  },
];

export interface CarbonylEntry {
  id: string;
  name: string;
  groupZ: string;
  reactivityScore: number; // 0-100 qualitative educational scale
  reactionType: string;
  leavingGroup: string;
  summary: string;
}

export const CARBONYL_SERIES: CarbonylEntry[] = [
  {
    id: 'acyl_cl',
    name: 'Cloruro de acilo',
    groupZ: 'Cl',
    reactivityScore: 98,
    reactionType: 'Sustitución nucleofílica acílica',
    leavingGroup: 'Cl⁻ (excelente; base muy débil)',
    summary: 'Muy electrófilo: efecto −I del cloro y escaso solapamiento resonante con el carbonilo.',
  },
  {
    id: 'anhydride',
    name: 'Anhídrido',
    groupZ: 'OCOR',
    reactivityScore: 84,
    reactionType: 'Sustitución nucleofílica acílica',
    leavingGroup: 'RCOO⁻ (muy bueno; estabilizado por resonancia)',
    summary: 'Alta reactividad; ampliamente empleado en acetilaciones como la síntesis clásica de ácido acetilsalicílico.',
  },
  {
    id: 'aldehyde',
    name: 'Aldehído',
    groupZ: 'H',
    reactivityScore: 68,
    reactionType: 'Adición nucleofílica',
    leavingGroup: 'Sin grupo saliente (H⁻ es pésimo saliente)',
    summary: 'Más reactivo que las cetonas por menor impedimento estérico y menor donación inductiva.',
  },
  {
    id: 'ketone',
    name: 'Cetona',
    groupZ: 'R',
    reactivityScore: 52,
    reactionType: 'Adición nucleofílica',
    leavingGroup: 'Sin grupo saliente (R⁻ es pésimo saliente)',
    summary: 'Dos grupos alquilo donan densidad (+I) y aumentan el impedimento estérico frente al nucleófilo.',
  },
  {
    id: 'ester',
    name: 'Éster',
    groupZ: 'OR',
    reactivityScore: 34,
    reactionType: 'Sustitución nucleofílica acílica',
    leavingGroup: 'RO⁻ (moderado/pobre sin catálisis)',
    summary: 'Resonancia moderada del oxígeno con C=O; requiere catálisis ácida o hidrólisis básica (saponificación).',
  },
  {
    id: 'amide',
    name: 'Amida',
    groupZ: 'NR₂',
    reactivityScore: 14,
    reactionType: 'Sustitución nucleofílica acílica (lenta)',
    leavingGroup: 'R₂N⁻ (pésimo grupo saliente)',
    summary: 'Fuerte resonancia del par libre del nitrógeno otorga carácter parcial de doble enlace C–N (estabilidad de enlaces peptídicos y fármacos amídicos).',
  },
];

export interface BasicityEntry {
  id: string;
  name: string;
  hybridization: string;
  pkaH: number;
  lonePairStatus: string;
  role: string;
}

export const AMINE_BASICITY: BasicityEntry[] = [
  { id: 'ethylamine', name: 'Etilamina (alifática)', hybridization: 'sp³', pkaH: 10.7, lonePairStatus: 'Localizado y muy disponible', role: 'Base moderada; protonada a pH fisiológico (7,4).' },
  { id: 'aniline', name: 'Anilina (aromática)', hybridization: 'sp² parcial', pkaH: 4.6, lonePairStatus: 'Deslocalizado por resonancia en el benceno', role: '≈10⁶ veces menos básica que una amina alifática.' },
  { id: 'pyridine', name: 'Piridina (heterociclo 6)', hybridization: 'sp²', pkaH: 5.2, lonePairStatus: 'En orbital sp² perpendicular al sistema π (disponible)', role: 'Aromática y moderadamente básica; el par libre no rompe el sexteto.' },
  { id: 'pyrrole', name: 'Pirrol (heterociclo 5)', hybridization: 'sp² aromático', pkaH: -3.8, lonePairStatus: 'Integrado dentro del sexteto aromático (6 e⁻ π)', role: 'Prácticamente no básico; protonarse destruiría la aromaticidad.' },
];

export interface IrBand {
  cm1: number;
  width: number; // wavenumber visual width
  transmittance: number; // 0-100 (lower = stronger dip)
  label: string;
}

export const IR_SPECTRA: Record<string, { title: string; formula: string; bands: IrBand[]; note: string }> = {
  ketone: {
    title: 'Cetona alifática (ej. acetona)',
    formula: 'CH₃–CO–CH₃',
    bands: [
      { cm1: 2960, width: 90, transmittance: 48, label: 'C–H sp³' },
      { cm1: 1715, width: 65, transmittance: 12, label: 'C=O aguda' },
      { cm1: 1360, width: 85, transmittance: 40, label: 'CH₃ flex.' },
    ],
    note: 'Banda C=O intensa y estrecha alrededor de 1715 cm⁻¹; ausencia total de bandas anchas sobre 3200 cm⁻¹.',
  },
  acid: {
    title: 'Ácido carboxílico (ej. ácido propanoico)',
    formula: 'CH₃CH₂COOH',
    bands: [
      { cm1: 3000, width: 520, transmittance: 22, label: 'O–H muy ancha' },
      { cm1: 1710, width: 70, transmittance: 12, label: 'C=O ácida' },
      { cm1: 1280, width: 95, transmittance: 36, label: 'C–O' },
    ],
    note: 'Firma diagnóstica inconfundible: O–H extremadamente ancha (2500–3300 cm⁻¹) superpuesta a C–H más C=O intensa (~1710 cm⁻¹).',
  },
  ester: {
    title: 'Éster (ej. acetato de etilo)',
    formula: 'CH₃COOCH₂CH₃',
    bands: [
      { cm1: 2980, width: 100, transmittance: 42, label: 'C–H sp³' },
      { cm1: 1740, width: 65, transmittance: 10, label: 'C=O éster' },
      { cm1: 1240, width: 85, transmittance: 18, label: 'C–O' },
    ],
    note: 'Carbonilo ligeramente más alto (~1735–1750 cm⁻¹) acompañado de banda C–O muy fuerte (~1200–1250 cm⁻¹), sin O–H.',
  },
  amide: {
    title: 'Amida primaria (ej. benzamida / acetamida)',
    formula: 'R–CONH₂',
    bands: [
      { cm1: 3350, width: 70, transmittance: 30, label: 'N–H asim.' },
      { cm1: 3180, width: 70, transmittance: 34, label: 'N–H sim.' },
      { cm1: 1655, width: 80, transmittance: 14, label: 'C=O amida I' },
    ],
    note: 'La fuerte resonancia debilita el enlace C=O y desplaza su banda hacia ~1640–1670 cm⁻¹; dos picos N–H en amidas primarias.',
  },
};

export interface NmrPeak {
  ppm: number;
  multiplicity: string;
  integration: string;
  assignment: string;
  relHeights: number[]; // relative subpeak heights
}

export const NMR_SPECTRA: Record<string, { title: string; formula: string; peaks: NmrPeak[]; carbons: string; takeaway: string }> = {
  ethanol: {
    title: 'Etanol (modelo clásico de acoplamiento)',
    formula: 'CH₃–CH₂–OH',
    peaks: [
      { ppm: 1.22, multiplicity: 'Triplete (t)', integration: '3H', assignment: '−CH₃ (2 vecinos)', relHeights: [0.32, 0.68, 0.32] },
      { ppm: 2.60, multiplicity: 'Singlete (s, ancho)', integration: '1H', assignment: '−OH (intercambiable)', relHeights: [0.55] },
      { ppm: 3.68, multiplicity: 'Cuartete (q)', integration: '2H', assignment: '−CH₂−O (3 vecinos)', relHeights: [0.18, 0.54, 0.54, 0.18] },
    ],
    carbons: '¹³C RMN: 2 señales (δ ~18 ppm CH₃; δ ~58 ppm CH₂–O).',
    takeaway: 'El patrón triplete (3H) + cuartete (2H) cerca de 3,7 ppm identifica inequívocamente un grupo etoxi (−OCH₂CH₃).',
  },
  p_methoxybenzaldehyde: {
    title: '4-metoxibenzaldehído (anillo para-disustituido)',
    formula: 'CH₃O–C₆H₄–CHO',
    peaks: [
      { ppm: 3.88, multiplicity: 'Singlete (s)', integration: '3H', assignment: '−OCH₃', relHeights: [0.95] },
      { ppm: 7.00, multiplicity: 'Doblete (d)', integration: '2H', assignment: 'Ar–H orto a OCH₃', relHeights: [0.65, 0.65] },
      { ppm: 7.84, multiplicity: 'Doblete (d)', integration: '2H', assignment: 'Ar–H orto a CHO', relHeights: [0.65, 0.65] },
      { ppm: 9.88, multiplicity: 'Singlete (s)', integration: '1H', assignment: '−CHO (aldehído)', relHeights: [0.75] },
    ],
    carbons: '¹³C RMN: 6 señales (δ ~55 OCH₃; 114, 130, 132, 165 aromáticos; δ ~191 ppm C=O aldehído).',
    takeaway: 'Dos dobletes aromáticos (2H + 2H) delatan sustitución para; el singlete en ~9,9 ppm confirma aldehído.',
  },
  ethyl_propanoate: {
    title: 'Propanoato de etilo (éster alifático)',
    formula: 'CH₃CH₂–COO–CH₂CH₃',
    peaks: [
      { ppm: 1.14, multiplicity: 'Triplete (t)', integration: '3H', assignment: 'CH₃–CH₂–C=O', relHeights: [0.28, 0.56, 0.28] },
      { ppm: 1.25, multiplicity: 'Triplete (t)', integration: '3H', assignment: '−O–CH₂–CH₃', relHeights: [0.28, 0.56, 0.28] },
      { ppm: 2.32, multiplicity: 'Cuartete (q)', integration: '2H', assignment: '−CH₂–C=O', relHeights: [0.18, 0.54, 0.54, 0.18] },
      { ppm: 4.12, multiplicity: 'Cuartete (q)', integration: '2H', assignment: '−O–CH₂–CH₃', relHeights: [0.18, 0.54, 0.54, 0.18] },
    ],
    carbons: '¹³C RMN: 5 señales (δ ~9, 14, 28, 60 y C=O éster en δ ~174 ppm).',
    takeaway: 'El −CH₂− unido a oxígeno aparece mucho más desapantallado (~4,1 ppm) que el −CH₂− vecino al carbonilo (~2,3 ppm).',
  },
};
