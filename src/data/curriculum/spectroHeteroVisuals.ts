export type SpectroHeteroVisualKey =
  | 'heterocycle_aromaticity'
  | 'heterocycle_protonation'
  | 'ir_simulated_bands'
  | 'uv_vis_beer_lambert'
  | 'ms_isotope_pattern'
  | 'nmr_simulated_spectrum';

export const SPECTRO_META: Record<
  SpectroHeteroVisualKey,
  { title: string; subtitle: string; note: string }
> = {
  heterocycle_aromaticity: {
    title: 'Comparador de aromaticidad y pares electrónicos en heterociclos',
    subtitle: 'Selecciona un heterociclo para analizar electrones π, ubicación de pares solitarios (p vs. sp²), basicidad y carácter electrónico.',
    note: 'Modelo orbital simplificado de Hückel (4n+2 electrones π). Los valores de pK_aH corresponden a agua a 25 °C (referencias educativas aproximadas).',
  },
  heterocycle_protonation: {
    title: 'Especiación ácido-base y protonación de heterociclos según pH y pK_aH',
    subtitle: 'Selecciona una base heterocíclica (o ajusta pK_aH) y varía el pH para cuantificar % protonado [BH⁺] y % neutro [B].',
    note: 'Supuestos: solución acuosa diluida a 25 °C, equilibrio monoprótico ideal (Henderson-Hasselbalch) sin considerar efectos de solvente no acuoso ni tautomería múltiple.',
  },
  ir_simulated_bands: {
    title: 'Espectro IR simulado con bandas diagnósticas seleccionables',
    subtitle: 'Elige un compuesto heterocíclico simulado y haz clic en cualquier banda para revisar el grupo funcional y sus limitaciones.',
    note: 'ESPECTRO SIMULADO CON FINES EDUCATIVOS (transmitancia idealizada). Las bandas reales varían por fase (sólido/KBr, película, ATR), puentes de hidrógeno y acoplamiento vibracional.',
  },
  uv_vis_beer_lambert: {
    title: 'Absorción UV-Vis de cromóforos heterocíclicos y ley de Beer-Lambert',
    subtitle: 'Selecciona el cromóforo y modifica concentración (c) y paso óptico (b) para calcular absorbancia (A = ε·b·c) y transmitancia (%T).',
    note: 'ESPECTRO Y VALORES ε SIMULADOS. La ley de Beer-Lambert pierde linealidad por desviaciones químicas, luz parásita y absorbancias elevadas (típicamente A > 1,2–1,5).',
  },
  ms_isotope_pattern: {
    title: 'Espectro de masas simulado: regla del nitrógeno, patrones isotópicos y aductos ESI⁺',
    subtitle: 'Alterna entre compuestos halogenados/nitrogenados y aductos simulados para inspeccionar M, M+1, M+2, M+4 y picos [M+H]⁺/[M+Na]⁺.',
    note: 'ESPECTRO SIMULADO (resolución unitaria nominal). Los patrones isotópicos confirman presencia de Cl/Br, pero por sí solos no determinan la conectividad exacta del isómero.',
  },
  nmr_simulated_spectrum: {
    title: 'Espectro de RMN de ¹H simulado con integración, multiplicidad y acoplamiento',
    subtitle: 'Selecciona un heterociclo o derivado modelo y pulsa cada señal para examinar δ (ppm), integración (H) y regla n+1.',
    note: 'ESPECTRO SIMULADO (primer orden ideal en CDCl₃). Una señal única o patrón sencillo no basta para asignación estructural inequívoca sin cruzar IR, MS y RMN ¹³C.',
  },
};

// ---------------------------------------------------------------------------
// 1. Aromaticity & lone pair comparator
// ---------------------------------------------------------------------------

export interface HeterocycleInfo {
  id: string;
  name: string;
  ringSize: string;
  formula: string;
  piElectrons: number;
  lonePairRole: string;
  electronicType: 'π-deficiente' | 'π-excedente' | 'Mixto (pirrol + piridina)' | 'Fusionado';
  pKaH: string;
  note: string;
}

export const HETEROCYCLES: HeterocycleInfo[] = [
  {
    id: 'pyridine',
    name: 'Piridina',
    ringSize: '6 miembros (1 N)',
    formula: 'C₅H₅N',
    piElectrons: 6,
    lonePairRole: 'En orbital sp² (fuera del sexteto π, disponible para protonación)',
    electronicType: 'π-deficiente',
    pKaH: '5,23',
    note: 'Base débil aromática; el N atrae densidad electrónica del anillo favoreciendo ataques nucleofílicos en C2/C4 frente a SEA.',
  },
  {
    id: 'pyrrole',
    name: 'Pirrol',
    ringSize: '5 miembros (1 N)',
    formula: 'C₄H₅N',
    piElectrons: 6,
    lonePairRole: 'En orbital p (aportado al sexteto π; NO disponible para base)',
    electronicType: 'π-excedente',
    pKaH: '−3,8 (prácticamente no básico)',
    note: 'Protonar el N destruye la aromaticidad; altamente reactivo frente a sustitución electrofílica aromática (C2).',
  },
  {
    id: 'furan',
    name: 'Furano',
    ringSize: '5 miembros (1 O)',
    formula: 'C₄H₄O',
    piElectrons: 6,
    lonePairRole: '1 par en orbital p (aromático) y 1 par en sp² (no aromático)',
    electronicType: 'π-excedente',
    pKaH: 'No básico en agua',
    note: 'Menor energía de resonancia que tiofeno o pirrol debido a la alta electronegatividad del oxígeno.',
  },
  {
    id: 'thiophene',
    name: 'Tiofeno',
    ringSize: '5 miembros (1 S)',
    formula: 'C₄H₄S',
    piElectrons: 6,
    lonePairRole: '1 par en orbital p (aromático) y 1 par en sp²',
    electronicType: 'π-excedente',
    pKaH: 'No básico en agua',
    note: 'Mayor aromaticidad del trío de 5 miembros (más parecido al benceno) y frecuente bioisóstero del anillo fenilo.',
  },
  {
    id: 'imidazole',
    name: 'Imidazol',
    ringSize: '5 miembros (2 N: pirrólico + piridínico)',
    formula: 'C₃H₄N₂',
    piElectrons: 6,
    lonePairRole: 'N1 (p, aromático) + N3 (sp², básico y nucleofílico)',
    electronicType: 'Mixto (pirrol + piridina)',
    pKaH: '6,99',
    note: 'Estabilización por resonancia simétrica de su ácido conjugado explica por qué es ~60 veces más básico que la piridina.',
  },
  {
    id: 'indole',
    name: 'Indol',
    ringSize: 'Fusionado 6+5 (1 N)',
    formula: 'C₈H₇N',
    piElectrons: 10,
    lonePairRole: 'En orbital p del N1 (forma parte de los 10 e⁻ π de Hückel, n=2)',
    electronicType: 'Fusionado',
    pKaH: '−3,5 (no básico)',
    note: 'Núcleo de triptófano y serotonina; reactivo electrofílicamente en C3 conservando la aromaticidad bencénica.',
  },
  {
    id: 'quinoline',
    name: 'Quinolina',
    ringSize: 'Fusionado 6+6 (1 N)',
    formula: 'C₉H₇N',
    piElectrons: 10,
    lonePairRole: 'En orbital sp² (fuera del sistema π de 10 e⁻, n=2)',
    electronicType: 'Fusionado',
    pKaH: '4,90',
    note: 'Basicidad similar a la piridina; combina anillo piridínico π-deficiente con anillo bencénico.',
  },
];

// ---------------------------------------------------------------------------
// 2. Protonation by pH and pKaH (monoprotic base)
// ---------------------------------------------------------------------------

export function computeProtonation(pKaH: number, pH: number) {
  // For B + H+ <-> BH+: pH = pKaH + log10([B]/[BH+])
  const ratioBOverBH = Math.pow(10, pH - pKaH);
  const pctNeutral = (ratioBOverBH / (1 + ratioBOverBH)) * 100;
  const pctProtonated = 100 - pctNeutral;
  return {
    pKaH,
    pH,
    pctNeutral,
    pctProtonated,
    ratioBOverBH,
  };
}

export const BASE_PRESETS = [
  { id: 'imidazole', label: 'Imidazol', pKaH: 6.99 },
  { id: 'pyridine', label: 'Piridina', pKaH: 5.23 },
  { id: 'quinoline', label: 'Quinolina', pKaH: 4.90 },
  { id: 'pyrrole', label: 'Pirrol (límite)', pKaH: -3.8 },
];

// ---------------------------------------------------------------------------
// 3. Simulated IR bands
// ---------------------------------------------------------------------------

export interface IrBand {
  cm1: number;
  depth: number; // 0..0.95 drop from 100% transmittance
  width: number;
  label: string;
  assignment: string;
  limitation: string;
}

export interface IrProfile {
  id: string;
  name: string;
  summary: string;
  bands: IrBand[];
}

export const IR_PROFILES: IrProfile[] = [
  {
    id: 'pyridine_sim',
    name: 'Piridina (simulado)',
    summary: 'Ausencia de N–H/O–H y C=O; dominan estiramientos C–H aromáticos y C=C/C=N del anillo.',
    bands: [
      { cm1: 3045, depth: 0.35, width: 32, label: 'C–H arom.', assignment: 'Estiramiento =C–H sp² (> 3000 cm⁻¹).', limitation: 'No distingue por sí solo piridina de benceno monosustituido.' },
      { cm1: 1580, depth: 0.68, width: 22, label: 'C=C / C=N', assignment: 'Vibraciones del esqueleto aromático heterocíclico.', limitation: 'Se solapa con múltiples anillos aromáticos sustituidos.' },
      { cm1: 1440, depth: 0.62, width: 20, label: 'Anillo', assignment: 'Deformación/estiramiento del anillo piridínico.', limitation: 'Región de huella dactilar dependiente de sustituyentes.' },
      { cm1: 705, depth: 0.78, width: 24, label: 'δ C–H fuera plano', assignment: 'Flexión fuera del plano típica de 5 H adyacentes.', limitation: 'Cambia drásticamente al introducir sustituyentes en C2/C3/C4.' },
    ],
  },
  {
    id: 'indole_sim',
    name: 'Indol / Pirrol N–H (simulado)',
    summary: 'Banda aguda característica N–H (en solución diluida) alrededor de 3400 cm⁻¹ sin banda C=O.',
    bands: [
      { cm1: 3405, depth: 0.72, width: 26, label: 'N–H', assignment: 'Estiramiento N–H del nitrógeno pirrólico/indólico.', limitation: 'Los puentes de hidrógeno en sólido ensanchan y desplazan la banda a menores cm⁻¹.' },
      { cm1: 3055, depth: 0.28, width: 30, label: 'C–H arom.', assignment: 'Estiramiento =C–H aromático.', limitation: 'Débil intensidad relativa frente al estiramiento N–H.' },
      { cm1: 1455, depth: 0.58, width: 24, label: 'C=C fusión', assignment: 'Vibración del anillo aromático fusionado.', limitation: 'No confirma la posición exacta de sustitución sin RMN.' },
      { cm1: 740, depth: 0.80, width: 22, label: 'δ C–H orto', assignment: 'Flexión fuera del plano de 4 H adyacentes (anillo bencénico del indol).', limitation: 'Puede solaparse con solventes clorados residuales.' },
    ],
  },
  {
    id: 'nicotinic_sim',
    name: 'Ácido nicotínico modelo (simulado)',
    summary: 'Banda ancha O–H carboxílica (3300–2500 cm⁻¹) acompañada de C=O intenso (~1710 cm⁻¹).',
    bands: [
      { cm1: 2950, depth: 0.58, width: 240, label: 'O–H (ácido)', assignment: 'Estiramiento O–H muy ancho asociado por dímeros de H.', limitation: 'La anchura extrema puede enmascarar bandas C–H alifáticas/aromáticas.' },
      { cm1: 1712, depth: 0.85, width: 22, label: 'C=O', assignment: 'Estiramiento carbonilo de ácido carboxílico conjugado.', limitation: 'Solapa con cetonas o ésteres; requiere ver la banda O–H y RMN ¹³C.' },
      { cm1: 1595, depth: 0.52, width: 22, label: 'C=N / C=C', assignment: 'Vibraciones del anillo piridínico.', limitation: 'En forma zwitteriónica (pH intermedio) aparecen bandas COO⁻ cerca de 1560–1610 cm⁻¹.' },
      { cm1: 1295, depth: 0.65, width: 28, label: 'C–O', assignment: 'Estiramiento C–O acoplado con flexión O–H.', limitation: 'Región densa en solapamientos.' },
    ],
  },
];

// ---------------------------------------------------------------------------
// 4. UV-Vis & Beer-Lambert
// ---------------------------------------------------------------------------

export interface ChromophorePreset {
  id: string;
  name: string;
  lambdaMaxNm: number;
  epsilon: number; // L/(mol·cm)
  transition: string;
}

export const CHROMOPHORES: ChromophorePreset[] = [
  { id: 'pyridine', name: 'Piridina', lambdaMaxNm: 257, epsilon: 2750, transition: 'π→π* (y débil n→π* ~270 nm)' },
  { id: 'indole', name: 'Indol', lambdaMaxNm: 270, epsilon: 5600, transition: 'π→π* del sistema fusionado 10 e⁻' },
  { id: 'quinoline', name: 'Quinolina', lambdaMaxNm: 313, epsilon: 3100, transition: 'π→π* / n→π* extendido' },
  { id: 'conjugate', name: 'Heterociclo conjugado', lambdaMaxNm: 360, epsilon: 14000, transition: 'π→π* batocrómica por conjugación' },
];

export function computeBeerLambert(epsilon: number, pathCm: number, concM: number) {
  const safeEps = Math.max(0, epsilon);
  const safeB = Math.max(0, pathCm);
  const safeC = Math.max(0, concM);
  const absorbance = safeEps * safeB * safeC;
  const transmittancePct = Math.pow(10, -absorbance) * 100;
  const warning =
    absorbance > 1.2
      ? 'Fuera del rango lineal óptimo (A > 1,2): mayor riesgo de desviación instrumental/luz parásita; considere dilución en un ensayo real.'
      : absorbance < 0.05
      ? 'Señal muy baja (A < 0,05): cerca del límite de ruido fotométrico.'
      : 'Rango fotométrico óptimo aproximado (0,05–1,2 UA).';
  return { absorbance, transmittancePct, warning };
}

// ---------------------------------------------------------------------------
// 5. Simulated Mass Spectrometry & Isotope Patterns
// ---------------------------------------------------------------------------

export interface MsPeak {
  mz: number;
  relInt: number; // 0..100
  label: string;
  note: string;
}

export interface MsProfile {
  id: string;
  name: string;
  mode: string;
  nominalMass: number;
  nitrogenCount: number;
  peaks: MsPeak[];
  interpretation: string;
}

export const MS_PROFILES: MsProfile[] = [
  {
    id: 'pyridine_ei',
    name: 'Piridina (C₅H₅N)',
    mode: 'EI simulado (70 eV)',
    nominalMass: 79,
    nitrogenCount: 1,
    peaks: [
      { mz: 52, relInt: 72, label: 'm/z 52', note: '[M − HCN]⁺•: pérdida característica de 27 Da en anillos con N.' },
      { mz: 78, relInt: 12, label: 'M−1', note: 'Pérdida de H• minoritaria.' },
      { mz: 79, relInt: 100, label: 'M⁺•', note: 'Masa impar (79) → regla del nitrógeno sugiere número impar de átomos de N (1 N).' },
      { mz: 80, relInt: 5.8, label: 'M+1', note: 'Aporte isotópico ¹³C (~5 × 1,1 % = 5,5 %) + ¹⁵N (~0,37 %).' },
    ],
    interpretation: 'Regla del nitrógeno cumplida: M = 79 (impar) ↔ 1 N impar. La pérdida neutra de 27 Da (HCN) apoya un anillo piridínico o nitrogenado aromático.',
  },
  {
    id: 'chloro_het',
    name: 'Cloropiridina (C₅H₄ClN)',
    mode: 'EI simulado (70 eV)',
    nominalMass: 113,
    nitrogenCount: 1,
    peaks: [
      { mz: 78, relInt: 68, label: '[M−Cl]⁺', note: 'Pérdida de 35 Da (³⁵Cl•) formando catión piridilo.' },
      { mz: 113, relInt: 100, label: 'M⁺• (³⁵Cl)', note: 'Pico molecular impar (1 N) con isótopo mayoritario ³⁵Cl.' },
      { mz: 114, relInt: 5.9, label: 'M+1', note: 'Aporte de ¹³C y ¹⁵N.' },
      { mz: 115, relInt: 32.5, label: 'M+2 (³⁷Cl)', note: 'Relación M : M+2 ≈ 3 : 1 (firma diagnóstica de 1 átomo de Cl).' },
    ],
    interpretation: 'El doblete M : M+2 ≈ 100 : 32,5 (~3:1) indica 1 Cl. La masa nominal 113 impar indica 1 N impar.',
  },
  {
    id: 'bromo_het',
    name: 'Bromopiridina (C₅H₄BrN)',
    mode: 'EI simulado (70 eV)',
    nominalMass: 157,
    nitrogenCount: 1,
    peaks: [
      { mz: 78, relInt: 84, label: '[M−Br]⁺', note: 'Pérdida fácil de 79 Da / 81 Da por enlace C–Br más débil.' },
      { mz: 157, relInt: 100, label: 'M⁺• (⁷⁹Br)', note: 'Masa impar (157) → 1 N.' },
      { mz: 159, relInt: 97.3, label: 'M+2 (⁸¹Br)', note: 'Relación M : M+2 ≈ 1 : 1 (firma diagnóstica de 1 átomo de Br).' },
    ],
    interpretation: 'Un doblete casi idéntico separado por 2 m/z (157 y 159) identifica inequívocamente la presencia de 1 Br.',
  },
  {
    id: 'dichloro_het',
    name: 'Dicloropiridina (C₅H₃Cl₂N)',
    mode: 'EI simulado (70 eV)',
    nominalMass: 147,
    nitrogenCount: 1,
    peaks: [
      { mz: 112, relInt: 55, label: '[M−Cl]⁺', note: 'Pérdida de un átomo de cloro.' },
      { mz: 147, relInt: 100, label: 'M (³⁵Cl₂)', note: 'Proporción teórica 9 : 6 : 1 → 100 : 65 : 10,6 aprox.' },
      { mz: 149, relInt: 65, label: 'M+2 (³⁵Cl³⁷Cl)', note: 'Pico intermedio intenso por combinación de isótopos.' },
      { mz: 151, relInt: 10.6, label: 'M+4 (³⁷Cl₂)', note: 'Confirma la presencia de 2 átomos de Cl.' },
    ],
    interpretation: 'Patrón M : M+2 : M+4 ≈ 9 : 6 : 1 confirma 2 Cl (no permite distinguir entre isómeros 2,3-, 2,6- o 3,5- sin RMN).',
  },
  {
    id: 'esi_adducts',
    name: 'Derivado modelo ESI⁺ (M = 180 Da)',
    mode: 'ESI⁺ simulado (ión molecular par)',
    nominalMass: 180,
    nitrogenCount: 0,
    peaks: [
      { mz: 181, relInt: 100, label: '[M+H]⁺', note: 'Aducto protonado: m/z = M + 1 = 181.' },
      { mz: 203, relInt: 45, label: '[M+Na]⁺', note: 'Aducto sodiado típico de ESI⁺: m/z = M + 23 = 203.' },
      { mz: 219, relInt: 18, label: '[M+K]⁺', note: 'Aducto potasiado: m/z = M + 39 = 219.' },
    ],
    interpretation: 'Separaciones Δ(m/z) = 22 (203−181) y 38 (219−181) confirman que los tres picos representan la misma molécula neutra M = 180 Da en forma de distintos aductos.',
  },
];

// ---------------------------------------------------------------------------
// 6. Simulated 1H NMR spectra
// ---------------------------------------------------------------------------

export interface NmrSignal {
  ppm: number;
  integration: number;
  multiplicity: string;
  label: string;
  jHint: string;
  assignment: string;
}

export interface NmrProfile {
  id: string;
  name: string;
  formula: string;
  signals: NmrSignal[];
  c13CountNote: string;
  ambiguityNote: string;
}

export const NMR_PROFILES: NmrProfile[] = [
  {
    id: '2_methylpyridine',
    name: '2-Metilpiridina (α-picolina, simulado)',
    formula: 'C₆H₇N',
    signals: [
      { ppm: 8.51, integration: 1, multiplicity: 'd', label: 'H6 (8,51)', jHint: '³J ≈ 5 Hz', assignment: 'Protón α contiguo al N (fuertemente desapantallado); acopla con H5 (n+1 = 2 → d).' },
      { ppm: 7.55, integration: 1, multiplicity: 't (td)', label: 'H4 (7,55)', jHint: '³J ≈ 8 Hz', assignment: 'Protón γ acoplado principalmente a H3 y H5 (triple señal aproximada).' },
      { ppm: 7.12, integration: 2, multiplicity: 'm', label: 'H3/H5 (7,12)', jHint: 'Solapamiento', assignment: 'Dos protones aromáticos en posiciones β que se solapan en un multiplete de integración 2H.' },
      { ppm: 2.55, integration: 3, multiplicity: 's', label: 'CH₃ (2,55)', jHint: 'Sin vecinos H', assignment: 'Grupo metilo unido a anillo piridínico aromático (singulete 3H).' },
    ],
    c13CountNote: '¹³C esperado: 6 señales distintas (5 aromáticas, una cuaternaria en C2 ~158 ppm, más 1 metilo ~24 ppm).',
    ambiguityNote: 'Las posiciones 2- y 3-metilpiridina comparten fórmula C₆H₇N y metilo en ~2,5 ppm; distinguirlas requiere analizar simetría y constantes ³J.',
  },
  {
    id: '4_methylpyridine',
    name: '4-Metilpiridina (γ-picolina, simulado)',
    formula: 'C₆H₇N',
    signals: [
      { ppm: 8.46, integration: 2, multiplicity: 'd', label: 'H2/H6 (8,46)', jHint: '³J ≈ 6 Hz', assignment: 'Dos protones equivalentes α al N (alta simetría C₂v): doblete limpio de 2H.' },
      { ppm: 7.10, integration: 2, multiplicity: 'd', label: 'H3/H5 (7,10)', jHint: '³J ≈ 6 Hz', assignment: 'Dos protones equivalentes β: doblete limpio de 2H (patrón AA′XX′ simplificado).' },
      { ppm: 2.34, integration: 3, multiplicity: 's', label: 'CH₃ (2,34)', jHint: 'Sin vecinos H', assignment: 'Metilo aromático simétrico (singulete 3H).' },
    ],
    c13CountNote: '¹³C esperado: solo 4 señales distintas por plano de simetría (3 aromáticas: C2/6, C3/5, C4 cuat. + 1 metilo).',
    ambiguityNote: 'La reducción de 6 a 4 señales en ¹³C y los dos dobletes 2H:2H en ¹H diferencian claramente el isómero 4-sustituido del 2- y 3-sustituido.',
  },
  {
    id: 'ethyl_nicotinate',
    name: 'Nicotinato de etilo modelo (simulado)',
    formula: 'C₈H₉NO₂',
    signals: [
      { ppm: 9.22, integration: 1, multiplicity: 's', label: 'H2 (9,22)', jHint: 'Flanqueado N y C=O', assignment: 'Protón muy desapantallado entre N1 y el grupo éster en C3.' },
      { ppm: 8.76, integration: 1, multiplicity: 'd', label: 'H6 (8,76)', jHint: '³J ≈ 5 Hz', assignment: 'Protón α al N.' },
      { ppm: 8.29, integration: 1, multiplicity: 'd', label: 'H4 (8,29)', jHint: '³J ≈ 8 Hz', assignment: 'Protón orto al grupo éster.' },
      { ppm: 7.39, integration: 1, multiplicity: 'dd', label: 'H5 (7,39)', jHint: 'Acopla H4 y H6', assignment: 'Doble doblete entre H4 y H6.' },
      { ppm: 4.41, integration: 2, multiplicity: 'q', label: 'OCH₂ (4,41)', jHint: 'n=3 → cuadruplete', assignment: 'Metileno unido a oxígeno de éster, dividido por el CH₃ vecino.' },
      { ppm: 1.40, integration: 3, multiplicity: 't', label: 'CH₃ (1,40)', jHint: 'n=2 → triplete', assignment: 'Metilo terminal del grupo etilo, dividido por el CH₂ vecino.' },
    ],
    c13CountNote: '¹³C esperado: 8 señales (incluido C=O éster ~165 ppm, OCH₂ ~61 ppm y CH₃ ~14 ppm).',
    ambiguityNote: 'Confirma el fragmento etilo (q 2H + t 3H) y la piridina 3-sustituida; para confirmar que no es un isómero de ácido o amida debe verificarse IR (~1720 cm⁻¹ sin O–H ancho) y MS (M=151 impar).',
  },
];

export function computeIntegrationRatio(values: number[]): number[] {
  const minVal = Math.min(...values.filter(v => v > 0));
  if (!Number.isFinite(minVal) || minVal <= 0) return values.map(() => 0);
  return values.map(v => v / minVal);
}

export function computeNitrogenRule(nominalMass: number): 'impar (N impar)' | 'par (0 o N par)' {
  return Math.round(nominalMass) % 2 === 1 ? 'impar (N impar)' : 'par (0 o N par)';
}
