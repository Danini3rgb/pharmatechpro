export type CellVisualKey =
  | 'cell_compare'
  | 'membrane_transport'
  | 'gradient_osmosis'
  | 'central_dogma'
  | 'cell_cycle';

export const CELL_VISUAL_META: Record<
  CellVisualKey,
  { key: CellVisualKey; title: string; subtitle: string }
> = {
  cell_compare: {
    key: 'cell_compare',
    title: 'Comparación esquemática: célula procariota y eucariota',
    subtitle: 'Selecciona una estructura para destacar su función y presencia diferencial.',
  },
  membrane_transport: {
    key: 'membrane_transport',
    title: 'Membrana plasmática y mecanismos de transporte transmembrana',
    subtitle: 'Distingue el paso pasivo a favor del gradiente del transporte activo con gasto de ATP.',
  },
  gradient_osmosis: {
    key: 'gradient_osmosis',
    title: 'Gradiente de concentración, tonicidad y ósmosis celular',
    subtitle: 'Ajusta la osmolaridad externa frente a un medio intracelular de referencia (300 mOsm/L).',
  },
  central_dogma: {
    key: 'central_dogma',
    title: 'Flujo conceptual de la información genética: ADN → ARN → proteína',
    subtitle: 'Explora cada etapa molecular y su relevancia conceptual en farmacología.',
  },
  cell_cycle: {
    key: 'cell_cycle',
    title: 'Fases del ciclo celular eucariota y puntos de control',
    subtitle: 'Selecciona una fase o punto de control para revisar sus eventos esenciales.',
  },
};

export interface OsmosisResult {
  externalMosm: number;
  internalMosm: number;
  deltaMosm: number;
  tonicity: 'Hipotónica' | 'Isotónica' | 'Hipertónica';
  waterDirection: string;
  cellEffect: string;
  relativeVolumePct: number;
}

export function evaluateOsmosis(externalMosm: number, internalMosm = 300): OsmosisResult {
  const deltaMosm = externalMosm - internalMosm;
  if (Math.abs(deltaMosm) <= 15) {
    return {
      externalMosm,
      internalMosm,
      deltaMosm,
      tonicity: 'Isotónica',
      waterDirection: 'Flujo neto nulo (equilibrio dinámico)',
      cellEffect: 'Mantiene su volumen normal.',
      relativeVolumePct: 100,
    };
  }
  if (deltaMosm < 0) {
    const ratio = Math.min(1.38, Math.max(1.05, 1 + (internalMosm - externalMosm) / 700));
    return {
      externalMosm,
      internalMosm,
      deltaMosm,
      tonicity: 'Hipotónica',
      waterDirection: 'Entrada neta de agua hacia la célula',
      cellEffect: 'La célula se hincha (riesgo de lisis en eritrocitos).',
      relativeVolumePct: Math.round(ratio * 100),
    };
  }
  const ratio = Math.max(0.68, Math.min(0.95, 1 - (externalMosm - internalMosm) / 900));
  return {
    externalMosm,
    internalMosm,
    deltaMosm,
    tonicity: 'Hipertónica',
    waterDirection: 'Salida neta de agua hacia el exterior',
    cellEffect: 'La célula pierde volumen (crenación en eritrocitos).',
    relativeVolumePct: Math.round(ratio * 100),
  };
}

export const CELL_COMPARE_ITEMS = [
  {
    id: 'nucleo',
    label: 'Núcleo / nucleoide',
    prok: 'Región nucleoide sin envoltura nuclear; ADN circular libre en citosol.',
    euk: 'Núcleo delimitado por doble membrana con poros; cromatina lineal organizada.',
  },
  {
    id: 'organelos',
    label: 'Organelos membranosos',
    prok: 'Ausentes (compartimentación interna muy limitada).',
    euk: 'Presentes: RE, Golgi, lisosomas, peroxisomas y mitocondrias.',
  },
  {
    id: 'ribosomas',
    label: 'Ribosomas',
    prok: 'Ribosomas 70S (blanco selectivo de diversos antibacterianos).',
    euk: 'Ribosomas citosólicos 80S (mitocondrias poseen ribosomas propios 70S).',
  },
  {
    id: 'pared',
    label: 'Pared y membrana',
    prok: 'Membrana plasmática + pared rígida de peptidoglucano en bacterias.',
    euk: 'Membrana plasmática (sin pared en células animales; celulosa en plantas).',
  },
] as const;

export const DOGMA_STAGES = [
  {
    id: 'replicacion',
    label: 'Replicación (ADN → ADN)',
    location: 'Núcleo (fase S)',
    summary: 'Duplicación semiconservativa del ADN antes de la división celular para heredar copias fieles.',
    pharma: 'Diversos citostáticos y antivirales interfieren conceptualmente con la síntesis o replicación del ácido nucleico.',
  },
  {
    id: 'transcripcion',
    label: 'Transcripción (ADN → ARNm)',
    location: 'Núcleo',
    summary: 'La ARN polimerasa copia un gen en una cadena complementaria de ARN mensajero pre-procesado.',
    pharma: 'Receptores nucleares (p. ej., corticoides) modulan factores de transcripción cambiando qué genes se expresan.',
  },
  {
    id: 'maduracion',
    label: 'Maduración (ARNm maduro)',
    location: 'Núcleo → citosol',
    summary: 'Adición de casquete 5′, cola poli-A y empalme (splicing) para eliminar intrones y exportar el ARNm.',
    pharma: 'Permite generar isoformas proteicas y asegura la estabilidad del transcrito antes de su lectura.',
  },
  {
    id: 'traduccion',
    label: 'Traducción (ARNm → proteína)',
    location: 'Ribosomas (citosol / RER)',
    summary: 'Lectura de codones de tres nucleótidos en el ribosoma con ARNt para ensamblar la cadena de aminoácidos.',
    pharma: 'Varios antibióticos aprovechan las diferencias entre ribosomas bacterianos (70S) y humanos (80S).',
  },
  {
    id: 'destino',
    label: 'Plegamiento y destino',
    location: 'RE → Golgi → destino',
    summary: 'Chaperonas pliegan la proteína; modificaciones postraduccionales y señales la dirigen a membrana o secreción.',
    pharma: 'Fundamental para la producción biotecnológica de anticuerpos monoclonales e insulina recombinante.',
  },
] as const;

export const CELL_CYCLE_PHASES = [
  {
    id: 'G1',
    label: 'Fase G1',
    role: 'Crecimiento celular, síntesis de proteínas/organelos y preparación metabólica.',
    checkpoint: 'Control G1/S (restricción): verifica tamaño celular, nutrientes, señales mitogénicas e integridad del ADN.',
  },
  {
    id: 'S',
    label: 'Fase S',
    role: 'Replicación completa del ADN y duplicación del centrosoma.',
    checkpoint: 'Monitoreo continuo de daño en el ADN para impedir mutaciones heredables.',
  },
  {
    id: 'G2',
    label: 'Fase G2',
    role: 'Síntesis final de proteínas de división y comprobación de la duplicación genómica.',
    checkpoint: 'Control G2/M: exige que todo el ADN esté replicado sin roturas antes de entrar a mitosis.',
  },
  {
    id: 'M',
    label: 'Fase M (Mitosis + Citocinesis)',
    role: 'Segregación equitativa de cromosomas hermanos (profase, metafase, anafase, telofase) y división citoplasmática.',
    checkpoint: 'Control del huso mitótico: asegura que cada cromátida esté anclada correctamente a microtúbulos.',
  },
  {
    id: 'G0',
    label: 'Estado G0 (quiescencia)',
    role: 'Salida reversible o permanente del ciclo (p. ej., neuronas diferenciadas o hepatocitos en reposo).',
    checkpoint: 'Algunas células pueden reingresar a G1 ante señales de reparación tisular.',
  },
] as const;
