export type BotanyVisualKey =
  | 'plant_organs_compare'
  | 'plant_tissues_micro'
  | 'metabolite_families'
  | 'marker_batch_variability'
  | 'chromatogram_compare'
  | 'evidence_traceability_panel';

export const BOTANY_VISUAL_META: Record<
  BotanyVisualKey,
  { title: string; subtitle: string; disclaimer: string }
> = {
  plant_organs_compare: {
    title: 'Comparador de órganos y caracteres botánicos (esquemas originales)',
    subtitle: 'Selecciona un órgano vegetal para examinar sus estructuras diagnósticas macroscópicas, función biológica y relevancia en la identificación de drogas vegetales.',
    disclaimer: 'ESQUEMA EDUCATIVO SIMPLIFICADO. La identificación botánica definitiva requiere ejemplares testigo de herbario, claves taxonómicas vigentes (p. ej., POWO / Kew) y análisis microscópico o molecular cuando existe riesgo de confusión.',
  },
  plant_tissues_micro: {
    title: 'Identificación visual de tejidos vegetales en corte transversal foliar',
    subtitle: 'Pulsa cualquier etiqueta o región del esquema anatómico para revisar tipo de tejido, función celular y valor diagnóstico frente a adulteraciones.',
    disclaimer: 'DIAGRAMA ESQUEMÁTICO ORIGINAL (no corresponde a una especie específica a escala real). Las dimensiones y disposición de haces vasculares, estomas y tricomas varían ampliamente entre familias.',
  },
  metabolite_families: {
    title: 'Comparador de familias de metabolitos secundarios y propiedades generales',
    subtitle: 'Explora las seis clases principales de metabolitos de interés farmacognóstico, sus motivos estructurales esquemáticos, tendencias fisicoquímicas y límites de generalización.',
    disclaimer: 'MODELO CONCEPTUAL EDUCATIVO. No describe protocolos de extracción, aislamiento ni concentración. La solubilidad y bioactividad real dependen de sustituyentes, estado de oxidación, glicosilación y matriz vegetal.',
  },
  marker_batch_variability: {
    title: 'Simulador de variabilidad de marcadores químicos entre lotes ficticios',
    subtitle: 'Alterna entre conjuntos de lotes simulados y ajusta la ventana de especificación para evaluar media, desviación estándar, RSD% y conformidad por lote.',
    disclaimer: 'DATOS SIMULADOS EDUCATIVOS. Los porcentajes de marcador representan ejemplos ficticios para estudiar dispersión biológica y criterios de calidad; no sustituyen monografías farmacopeicas oficiales.',
  },
  chromatogram_compare: {
    title: 'Comparador de perfiles cromatográficos simulados (huella dactilar tipo HPLC)',
    subtitle: 'Superpón el cromatograma simulado de referencia frente a un lote problema para detectar coincidencias de t_R, pérdida de picos, picos extraños o posible sustitución.',
    disclaimer: 'PERFIL CROMATOGRÁFICO SIMULADO CON FINES DIDÁCTICOS. Un único tiempo de retención (t_R) no confirma identidad por sí solo: se requiere confirmación con detector espectral (DAD/MS), patrón certificado y microscopía.',
  },
  evidence_traceability_panel: {
    title: 'Panel interactivo de evaluación documental, evidencia y trazabilidad',
    subtitle: 'Activa o desactiva criterios en tres expedientes ficticios para comparar madurez regulatoria (MHT NT-133, fitoterapéutico registrado o producto informal) y distinguir tradición de evidencia clínica.',
    disclaimer: 'SIMULACIÓN EDUCATIVA DE AUDITORÍA DOCUMENTAL. No constituye evaluación regulatoria real ante ISP/ANAMED ni reemplaza el texto vigente del Decreto N° 3/2010, NT N° 128 o NT N° 133.',
  },
};

// ---------------------------------------------------------------------------
// 1. Plant organs comparator
// ---------------------------------------------------------------------------

export type PlantOrganId = 'leaf' | 'root' | 'stem' | 'flower' | 'fruit';

export interface PlantOrganInfo {
  id: PlantOrganId;
  name: string;
  system: 'Sistema de vástago' | 'Sistema radicular' | 'Órgano reproductivo';
  characters: string[];
  diagnosticUse: string;
  exampleRole: string;
}

export const PLANT_ORGANS: PlantOrganInfo[] = [
  {
    id: 'leaf',
    name: 'Hoja',
    system: 'Sistema de vástago',
    characters: ['Lámina (borde, ápice, base)', 'Pecíolo y estípulas', 'Nervadura reticulada (eudicot.) vs. paralela (monocot.)', 'Estomas y tricomas epidérmicos'],
    diagnosticUse: 'Distingue especies similares mediante forma del margen, venación, olor al frotar y patrón de tricomas.',
    exampleRole: 'Órgano fotosintético; parte empleada con frecuencia como droga vegetal (ej. hojas desecadas de especies aromáticas).',
  },
  {
    id: 'root',
    name: 'Raíz',
    system: 'Sistema radicular',
    characters: ['Raíz pivotante vs. fasciculada', 'Cofia (caliptra) protectora', 'Zona pilífera (pelos absorbentes)', 'Ausencia de nudos, entrenudos y hojas'],
    diagnosticUse: 'Caracteres de corte transversal (disposición radial xilema/floema), gránulos de almidón y presencia de canales secretores.',
    exampleRole: 'Anclaje, absorción de agua/minerales y reserva de carbohidratos o metabolitos especializados.',
  },
  {
    id: 'stem',
    name: 'Tallo / Corteza',
    system: 'Sistema de vástago',
    characters: ['Nudos y entrenudos bien definidos', 'Yemas apicales y axilares', 'Lenticelas y fisuras en cortezas', 'Haces vasculares colaterales o anillos de crecimiento'],
    diagnosticUse: 'Permite diferenciar tallos verdaderos de raíces (nudos/yemas) e identificar rizomas o cortezas medicinales por fibras y radios medulares.',
    exampleRole: 'Sostén, conducción xilemática/floemática y órgano de reserva en rizomas/tubérculos.',
  },
  {
    id: 'flower',
    name: 'Flor / Inflorescencia',
    system: 'Órgano reproductivo',
    characters: ['Cáliz (sépalos) y corola (pétalos)', 'Androceo (estambres: antera y filamento)', 'Gineceo (carpelo: estigma, estilo, ovario)', 'Simetría actinomorfa vs. cigomorfa'],
    diagnosticUse: 'Máximo valor taxonómico para asignar familia y género; el polen y los tricomas florales son marcadores microscópicos clave.',
    exampleRole: 'Reproducción sexual; capítulos florales o pétalos desecados son frecuentes en productos herbarios.',
  },
  {
    id: 'fruit',
    name: 'Fruto / Semilla',
    system: 'Órgano reproductivo',
    characters: ['Pericarpo (exocarpo, mesocarpo, endocarpo)', 'Fruto seco vs. carnoso; dehiscente vs. indehiscente', 'Cubierta seminal (testa), endospermo y embrión', 'Canales oleíferos (vitas) en frutos de Apiaceae'],
    diagnosticUse: 'Textura superficial, número de semillas, patrón de la testa y aceites fijos/volátiles característicos.',
    exampleRole: 'Protección y dispersión de semillas; reservorio de lípidos, mucílagos, lignanos o compuestos aromáticos.',
  },
];

// ---------------------------------------------------------------------------
// 2. Plant tissues microscopic cross-section
// ---------------------------------------------------------------------------

export interface PlantTissueInfo {
  id: string;
  label: string;
  group: 'Dérmico' | 'Fundamental' | 'Vascular' | 'Sostén';
  description: string;
  diagnosticNote: string;
}

export const PLANT_TISSUES: PlantTissueInfo[] = [
  {
    id: 'epidermis',
    label: 'Cutícula y epidermis',
    group: 'Dérmico',
    description: 'Capa celular externa recubierta por cutícula cerosa que limita la transpiración y protege frente a patógenos y radiación.',
    diagnosticNote: 'Su contorno celular (recto o sinuoso) y el grosor cuticular ayudan a autenticar fragmentos de hoja pulverizada.',
  },
  {
    id: 'palisade',
    label: 'Parénquima en empalizada',
    group: 'Fundamental',
    description: 'Células columnares ricas en cloroplastos bajo la epidermis adaxial; principal zona de fotosíntesis.',
    diagnosticNote: 'La relación de empalizada (número de células bajo una célula epidérmica) es un índice cuantitativo clásico en farmacognosia.',
  },
  {
    id: 'spongy',
    label: 'Parénquima esponjoso',
    group: 'Fundamental',
    description: 'Células irregulares con amplios espacios intercelulares que facilitan la difusión de CO₂, O₂ y vapor de agua.',
    diagnosticNote: 'Puede albergar idioblastos, cristales de oxalato de calcio (drusas, rafidios, prismas) o glándulas secretoras.',
  },
  {
    id: 'xylem',
    label: 'Xilema (vasos / traqueidas)',
    group: 'Vascular',
    description: 'Tejido conductor lignificado que transporta agua y sales minerales desde la raíz hacia el vástago.',
    diagnosticNote: 'Los engrosamientos de pared (espiralados, anillados, punteados) persisten tras la molienda y delatan mezclas de tallo en muestras foliares.',
  },
  {
    id: 'phloem',
    label: 'Floema (tubos cribosos)',
    group: 'Vascular',
    description: 'Tejido conductor vivo encargado de transportar fotoasimilados (azúcares) y señales orgánicas bidireccionalmente.',
    diagnosticNote: 'Se sitúa habitualmente hacia la cara abaxial (inferior) del haz vascular foliar.',
  },
  {
    id: 'collenchyma',
    label: 'Colénquima / esclerénquima',
    group: 'Sostén',
    description: 'Colénquima: paredes primarias celulósicas flexibles (órganos jóvenes). Esclerénquima: fibras y esclereidas lignificadas rígidas.',
    diagnosticNote: 'La presencia excesiva de esclereidas o fibras gruesas puede señalar adulteración con partes leñosas o cáscaras.',
  },
  {
    id: 'stomata',
    label: 'Estomas y tricomas',
    group: 'Dérmico',
    description: 'Estomas: poros regulados por células oclusivas para intercambio gaseoso. Tricomas: pelos epidérmicos protectores o glandulares.',
    diagnosticNote: 'El tipo de estoma (anomocítico, diacítico, paracítico, anisocítico) y la forma del tricoma son huellas microscópicas de alto valor diagnóstico.',
  },
];

// ---------------------------------------------------------------------------
// 3. Secondary metabolite families
// ---------------------------------------------------------------------------

export interface MetaboliteFamilyInfo {
  id: string;
  name: string;
  motif: string;
  skeleton: string;
  solubility: string;
  bioRole: string;
  cautionLimit: string;
}

export const METABOLITE_FAMILIES: MetaboliteFamilyInfo[] = [
  {
    id: 'flavonoids',
    name: 'Flavonoides',
    motif: 'Esqueleto C6–C3–C6',
    skeleton: 'Dos anillos aromáticos (A y B) unidos por un heterociclo oxigenado (C); incluye flavonas, flavonoles, flavanonas y antocianidinas.',
    solubility: 'Agliconas moderadamente lipofílicas; glicósidos solubles en agua/mezclas hidroalcohólicas.',
    bioRole: 'Protección UV, pigmentación floral (polinización) y defensa frente a estrés oxidativo vegetal.',
    cautionLimit: 'El ensayo antioxidante in vitro NO demuestra eficacia clínica en humanos; la biodisponibilidad oral suele ser baja y variable.',
  },
  {
    id: 'terpenes',
    name: 'Terpenos y terpenoides',
    motif: 'Unidades isopreno (C₅)ₙ',
    skeleton: 'Monoterpenos (C₁₀), sesquiterpenos (C₁₅), diterpenos (C₂₀), triterpenos (C₃₀) y carotenoides (C₄₀).',
    solubility: 'Generalmente lipofílicos y volátiles (monoterpenos/sesquiterpenos); los saponósidos triterpénicos son anfipáticos.',
    bioRole: 'Atracción de polinizadores, señalización química y defensa frente a herbívoros/microorganismos.',
    cautionLimit: 'Su volatilidad provoca pérdidas severas durante un secado o almacenamiento inadecuado; algunos monoterpenos son irritantes.',
  },
  {
    id: 'alkaloids',
    name: 'Alcaloides',
    motif: 'Anillo con N (básico)',
    skeleton: 'Compuestos nitrogenados heterocíclicos derivados frecuentemente de aminoácidos (triptófano, tirosina, lisina, ornitina).',
    solubility: 'Forma base libre más lipofílica; forma salina protonada más hidrosoluble (dependiente del pH).',
    bioRole: 'Defensa química potente frente a herbivoría e insectos.',
    cautionLimit: 'Alta potencia farmacológica implica con frecuencia margen terapéutico estrecho y toxicidad grave; nunca extrapolar seguridad por origen "natural".',
  },
  {
    id: 'tannins',
    name: 'Taninos',
    motif: 'Polifenoles astringentes',
    skeleton: 'Hidrolizables (ésteres de ácido gálico/elágico) y condensados (proantocianidinas poliméricas).',
    solubility: 'Hidrosolubles (oligómeros); forman complejos precipitables con proteínas y cationes metálicos.',
    bioRole: 'Defensa contra herbívoros (astringencia) y microorganismos.',
    cautionLimit: 'Pueden interferir en la absorción de hierro/fármacos o generar resultados inespecíficos (falsos positivos) en ensayos biológicos in vitro.',
  },
  {
    id: 'glycosides',
    name: 'Heterósidos (glicósidos)',
    motif: 'Aglicona + azúcar (enlace O/C/S/N)',
    skeleton: 'Unión de una fracción glucídica (glicona) con una molécula no azucarada (aglicona o genina) que suele definir la actividad.',
    solubility: 'La fracción azucarada incrementa notablemente la solubilidad en agua frente a la aglicona libre.',
    bioRole: 'Almacenamiento estable, transporte y liberación modulada por hidrólisis enzimática.',
    cautionLimit: 'Hidrólisis enzimática o ácida durante conservación mal controlada altera el perfil químico; algunos heterósidos (p. ej., cianogénicos/cardiotónicos) son muy tóxicos.',
  },
  {
    id: 'phenolics',
    name: 'Compuestos fenólicos simples',
    motif: 'Anillo aromático + –OH',
    skeleton: 'Ácidos fenólicos (benzoicos/cinámicos), cumarinas, estilbenos y lignanos.',
    solubility: 'Moderadamente polares a polares según número de hidroxilos y carboxilos.',
    bioRole: 'Precursores estructurales (lignina), defensa alelopática y respuesta a daño.',
    cautionLimit: 'Su medición mediante métodos colorimétricos totales (p. ej., reactivo de Folin) carece de selectividad frente a otros reductores.',
  },
];

// ---------------------------------------------------------------------------
// 4. Simulated batch marker variability
// ---------------------------------------------------------------------------

export interface BatchDataset {
  id: string;
  label: string;
  markerName: string;
  values: number[]; // % m/m
  defaultMin: number;
  defaultMax: number;
  contextNote: string;
}

export const BATCH_DATASETS: BatchDataset[] = [
  {
    id: 'stable_lots',
    label: 'Lotes controlados (6 lotes)',
    markerName: 'Marcador fenólico ficticio (% m/m)',
    values: [2.05, 2.18, 2.12, 1.98, 2.24, 2.09],
    defaultMin: 1.8,
    defaultMax: 2.4,
    contextNote: 'Escenario simulado con cosecha estandarizada y secado controlado: baja dispersión y cumplimiento integral.',
  },
  {
    id: 'seasonal_shift',
    label: 'Variabilidad estacional / geográfica',
    markerName: 'Marcador terpénico ficticio (% m/m)',
    values: [1.55, 1.92, 2.38, 2.61, 1.78, 2.15],
    defaultMin: 1.8,
    defaultMax: 2.4,
    contextNote: 'Escenario simulado con distintos orígenes climáticos y épocas de recolección: varios lotes salen de la ventana de especificación.',
  },
  {
    id: 'storage_loss',
    label: 'Degradación por almacenamiento',
    markerName: 'Marcador lábil ficticio (% m/m)',
    values: [2.22, 2.10, 1.86, 1.62, 1.48, 1.35],
    defaultMin: 1.8,
    defaultMax: 2.4,
    contextNote: 'Tendencia decreciente simulada por exposición a humedad, luz o calor prolongado durante el almacenamiento.',
  },
];

export function computeBatchStats(values: number[], minSpec: number, maxSpec: number) {
  const clean = values.filter(v => Number.isFinite(v));
  const n = clean.length;
  if (n === 0) {
    return { n: 0, mean: 0, sd: 0, rsdPct: 0, min: 0, max: 0, passCount: 0, failCount: 0 };
  }
  const mean = clean.reduce((acc, v) => acc + v, 0) / n;
  const variance = n > 1 ? clean.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / (n - 1) : 0;
  const sd = Math.sqrt(variance);
  const rsdPct = mean > 0 ? (sd / mean) * 100 : 0;
  const min = Math.min(...clean);
  const max = Math.max(...clean);
  const passCount = clean.filter(v => v >= minSpec && v <= maxSpec).length;
  return { n, mean, sd, rsdPct, min, max, passCount, failCount: n - passCount };
}

// ---------------------------------------------------------------------------
// 5. Simulated HPLC chromatogram comparator
// ---------------------------------------------------------------------------

export interface ChromPeak {
  tr: number; // retention time in min (0..20)
  height: number; // 0..100 mAU
  width: number; // sigma in min
  label: string;
}

export interface ChromProfile {
  id: string;
  label: string;
  peaks: ChromPeak[];
  diagnosis: string;
  limitation: string;
}

export const REF_CHROM_PEAKS: ChromPeak[] = [
  { tr: 3.2, height: 42, width: 0.32, label: 'P1 (ác. fenólico)' },
  { tr: 6.5, height: 88, width: 0.35, label: 'P2 (marcador ppal.)' },
  { tr: 10.4, height: 61, width: 0.38, label: 'P3 (flavonoide A)' },
  { tr: 14.8, height: 36, width: 0.40, label: 'P4 (comp. minor.)' },
];

export const SAMPLE_CHROM_PROFILES: ChromProfile[] = [
  {
    id: 'conforme',
    label: 'Lote conforme (simulado)',
    peaks: [
      { tr: 3.2, height: 40, width: 0.32, label: 'P1' },
      { tr: 6.5, height: 84, width: 0.35, label: 'P2' },
      { tr: 10.4, height: 59, width: 0.38, label: 'P3' },
      { tr: 14.8, height: 34, width: 0.40, label: 'P4' },
    ],
    diagnosis: 'Coincidencia de tiempos de retención (Δt_R < 0,1 min) y proporciones relativas de picos similares a la referencia.',
    limitation: 'Debe acompañarse de espectro UV/DAD o MS, verificación de ausencia de contaminantes y documentación botánica del lote.',
  },
  {
    id: 'diluted',
    label: 'Lote diluido / agotado',
    peaks: [
      { tr: 3.2, height: 18, width: 0.32, label: 'P1' },
      { tr: 6.5, height: 38, width: 0.35, label: 'P2' },
      { tr: 10.4, height: 26, width: 0.38, label: 'P3' },
      { tr: 14.8, height: 15, width: 0.40, label: 'P4' },
    ],
    diagnosis: 'Todos los picos mantienen su t_R y proporción relativa, pero con intensidad ~43 % de la referencia (posible dilución, baja calidad agronómica o agotamiento previo).',
    limitation: 'El perfil cualitativo solo no basta: se requiere cuantificación frente a curva de calibración y evaluación de materia extraña/cenizas.',
  },
  {
    id: 'adulterated',
    label: 'Posible sustitución / adulteración',
    peaks: [
      { tr: 3.2, height: 32, width: 0.32, label: 'P1' },
      { tr: 6.5, height: 14, width: 0.35, label: 'P2 ↓' },
      { tr: 8.7, height: 76, width: 0.36, label: 'Pico anómalo' },
      { tr: 10.4, height: 12, width: 0.38, label: 'P3 ↓' },
    ],
    diagnosis: 'Discrepancia mayor: caída abrupta de P2/P3 y aparición de un pico intenso ajeno a la huella en t_R = 8,7 min (compatible con sustitución de especie o adición no declarada).',
    limitation: 'El cromatograma no identifica por sí solo la identidad química del pico anómalo sin espectrometría de masas o patrones adicionales.',
  },
  {
    id: 'degraded',
    label: 'Lote degradado (oxidación/calor)',
    peaks: [
      { tr: 2.1, height: 55, width: 0.35, label: 'Prod. degradación' },
      { tr: 3.2, height: 29, width: 0.32, label: 'P1' },
      { tr: 6.5, height: 48, width: 0.35, label: 'P2 ↓' },
      { tr: 10.4, height: 30, width: 0.38, label: 'P3 ↓' },
      { tr: 14.8, height: 16, width: 0.40, label: 'P4 ↓' },
    ],
    diagnosis: 'Disminución selectiva de picos más apolares y aparición temprana de un pico polar (t_R = 2,1 min) sugerente de hidrólisis u oxidación por mal almacenamiento.',
    limitation: 'Para confirmar degradación deben revisarse humedad, temperatura histórica y estudios de estabilidad.',
  },
];

export function evaluateChromAt(peaks: ChromPeak[], t: number): number {
  let sum = 0;
  for (const p of peaks) {
    const z = (t - p.tr) / Math.max(0.05, p.width);
    sum += p.height * Math.exp(-0.5 * z * z);
  }
  return Math.min(100, sum);
}

// ---------------------------------------------------------------------------
// 6. Evidence & traceability documentary evaluation panel
// ---------------------------------------------------------------------------

export interface AuditCriterion {
  id: string;
  label: string;
  weight: number;
  category: 'Identidad' | 'Calidad' | 'Evidencia' | 'Regulación';
}

export const AUDIT_CRITERIA: AuditCriterion[] = [
  { id: 'latin_name', label: 'Nombre científico completo (binomio + autoría) y parte usada declarada', weight: 20, category: 'Identidad' },
  { id: 'traceability', label: 'Origen geográfico, fecha de recolección, lote y respaldo de proveedor (EMHT/BPD)', weight: 20, category: 'Identidad' },
  { id: 'qc_identity', label: 'Control macroscópico/microscópico y perfil cromatográfico frente a referencia', weight: 20, category: 'Calidad' },
  { id: 'contaminants', label: 'Verificación documental de contaminantes (humedad, cenizas, microorganismos, metales pesados)', weight: 15, category: 'Calidad' },
  { id: 'evidence_label', label: 'Distinción explícita entre uso tradicional reconocido y evidencia clínica demostrada (sin exageraciones)', weight: 15, category: 'Evidencia' },
  { id: 'reg_status', label: 'Encuadre regulatorio claro (MHT NT-133 o registro ISP) e inclusión de advertencias/interacciones', weight: 10, category: 'Regulación' },
];

export interface DossierPreset {
  id: string;
  label: string;
  checkedIds: string[];
  note: string;
}

export const DOSSIER_PRESETS: DossierPreset[] = [
  {
    id: 'mht_compliant',
    label: 'Expediente MHT modelo (completo)',
    checkedIds: ['latin_name', 'traceability', 'qc_identity', 'contaminants', 'evidence_label', 'reg_status'],
    note: 'Especie incluida en NT-133 (envasado artesanal, sin mezclas ni promesas curativas). Cumple trazabilidad e identidad básica.',
  },
  {
    id: 'phyto_partial',
    label: 'Fitoterapéutico ficticio (incompleto)',
    checkedIds: ['latin_name', 'qc_identity', 'reg_status'],
    note: 'Faltan certificados de contaminantes, trazabilidad de origen y distinción rigurosa entre datos preclínicos y eficacia clínica.',
  },
  {
    id: 'informal_risk',
    label: 'Producto sin trazabilidad (riesgo alto)',
    checkedIds: ['evidence_label'],
    note: 'Solo incluye nombre común y declaraciones vagas. Carece de respaldo de identidad botánica, calidad y encuadre regulatorio.',
  },
];

export function scoreAuditCriteria(checkedIds: string[]) {
  const checkedSet = new Set(checkedIds);
  const totalWeight = AUDIT_CRITERIA.reduce((acc, c) => acc + c.weight, 0);
  const score = AUDIT_CRITERIA.reduce((acc, c) => acc + (checkedSet.has(c.id) ? c.weight : 0), 0);
  const pct = totalWeight > 0 ? (score / totalWeight) * 100 : 0;
  const status =
    pct >= 90
      ? 'Documentación sólida (formato educativo)'
      : pct >= 60
      ? 'Documentación parcial: requiere subsanar brechas críticas'
      : 'No conforme / riesgo elevado de identidad o seguridad';
  const missing = AUDIT_CRITERIA.filter(c => !checkedSet.has(c.id));
  return { score, totalWeight, pct, status, missing };
}
