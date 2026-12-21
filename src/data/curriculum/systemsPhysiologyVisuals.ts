export type SystemsPhysioVisualKey =
  | 'cardiac_output_hemodynamics'
  | 'pulmonary_ventilation_vq'
  | 'renal_gfr_clearance'
  | 'raas_feedback_axis'
  | 'endocrine_feedback_loop'
  | 'glucose_insulin_curve';

export const SYS_PHYSIO_META: Record<
  SystemsPhysioVisualKey,
  { title: string; subtitle: string; note: string }
> = {
  cardiac_output_hemodynamics: {
    title: 'Ciclo cardíaco, gasto cardíaco y hemodinámica (GC = FC × VS)',
    subtitle: 'Ajusta frecuencia cardíaca (FC), volumen telediastólico (VFD), telesistólico (VFS) y resistencia vascular (RVS) para observar FE, GC y PAM.',
    note: 'Modelo educativo simplificado (PAM ≈ GC × RVS, asumiendo PVC ≈ 0 mmHg). No sustituye evaluación hemodinámica clínica.',
  },
  pulmonary_ventilation_vq: {
    title: 'Volúmenes pulmonares, ventilación alveolar y ecuación del gas alveolar',
    subtitle: 'Modifica frecuencia respiratoria (FR), volumen corriente (V_T) y P_aCO₂ para comparar ventilación total (V_E), alveolar (V_A) y P_AO₂ estimada.',
    note: 'Espacio muerto anatómico referencial V_D = 150 mL; aire ambiente F_iO₂ = 0,21, P_atm = 760 mmHg, P_H₂O = 47 mmHg y R = 0,8.',
  },
  renal_gfr_clearance: {
    title: 'Filtración glomerular (Starling), aclaramiento renal y manejo tubular',
    subtitle: 'Ajusta presión hidrostática glomerular (P_CG), presión oncótica (π_CG) y flujo urinario para estimar PNF, TFG referencial y aclaramiento Cl = (U·V̇)/P.',
    note: 'Modelo didáctico con P_CB = 15 mmHg y K_f = 12,5 mL/(min·mmHg). El aclaramiento de creatinina es una aproximación de la TFG real.',
  },
  raas_feedback_axis: {
    title: 'Regulación hidroelectrolítica: eje SRAA, ADH y retroalimentación negativa',
    subtitle: 'Alterna entre escenarios fisiológicos para visualizar el efecto integrado sobre renina, angiotensina II, aldosterona, ADH, excreción de Na⁺ y PA.',
    note: 'Esquema conceptual con fines educativos; no constituye recomendación terapéutica ni protocolo clínico individual.',
  },
  endocrine_feedback_loop: {
    title: 'Control neuroendocrino por retroalimentación negativa (hipotálamo-hipófisis)',
    subtitle: 'Explora cómo responden las hormonas tróficas y efectoras ante distintos estados fisiopatológicos conceptuales.',
    note: 'Las flechas de inhibición ilustran el asa de retroalimentación negativa larga que mantiene los niveles hormonales dentro de rango.',
  },
  glucose_insulin_curve: {
    title: 'Curva conceptual de homeostasis glucosa–insulina y ayuno',
    subtitle: 'Selecciona el perfil metabólico y la carga glucémica conceptual para observar la dinámica de glucemia (0–180 min) frente al rango basal.',
    note: 'Curvas educativas simuladas (mg/dL vs. min). No deben emplearse para diagnóstico, cribado ni ajuste de dosis en personas reales.',
  },
};

// ---------------------------------------------------------------------------
// 1. Hemodynamics & cardiac cycle
// ---------------------------------------------------------------------------

export function computeHemodynamics(
  hrBpm: number,
  edvMl: number,
  esvMl: number,
  svrWood: number, // mmHg·min/L
) {
  const safeEdv = Math.max(40, edvMl);
  const safeEsv = Math.max(10, Math.min(safeEdv - 10, esvMl));
  const svMl = safeEdv - safeEsv;
  const efPct = (svMl / safeEdv) * 100;
  const coLMin = (hrBpm * svMl) / 1000;
  const mapMmHg = coLMin * svrWood; // assuming CVP ~ 0

  return {
    hrBpm,
    edvMl: safeEdv,
    esvMl: safeEsv,
    svMl,
    efPct,
    coLMin,
    mapMmHg,
    svrWood,
    summary:
      mapMmHg < 65
        ? 'PAM baja en el modelo (riesgo conceptual de hipoperfusión tisular).'
        : mapMmHg > 105
        ? 'PAM elevada en el modelo (mayor poscarga ventricular).'
        : 'PAM en rango fisiológico referencial (70–100 mmHg aprox.).',
  };
}

// ---------------------------------------------------------------------------
// 2. Pulmonary ventilation & alveolar gas equation
// ---------------------------------------------------------------------------

export function computeVentilation(
  rrMin: number,
  vtMl: number,
  vdMl = 150,
  paCo2MmHg = 40,
  fiO2 = 0.21,
  rq = 0.8,
) {
  const veLMin = (rrMin * vtMl) / 1000;
  const vaLMin = (rrMin * Math.max(0, vtMl - vdMl)) / 1000;
  const pAO2 = fiO2 * (760 - 47) - paCo2MmHg / rq;
  const effPct = veLMin > 0 ? (vaLMin / veLMin) * 100 : 0;

  return {
    rrMin,
    vtMl,
    vdMl,
    veLMin,
    vaLMin,
    pAO2,
    effPct,
  };
}

// ---------------------------------------------------------------------------
// 3. Glomerular filtration & renal clearance
// ---------------------------------------------------------------------------

export function computeRenalBalance(
  pGcMmHg: number,
  piGcMmHg: number,
  pBcMmHg = 15,
  kf = 12.5,
  uConc = 100,
  pConc = 1.0,
  vFlowMlMin = 1.0,
) {
  const nfpMmHg = pGcMmHg - (pBcMmHg + piGcMmHg);
  const gfrMlMin = Math.max(0, kf * nfpMmHg);
  const clearanceMlMin = pConc > 0 ? (uConc * vFlowMlMin) / pConc : 0;
  const ratio = gfrMlMin > 0 ? clearanceMlMin / gfrMlMin : 0;

  let handling = 'Similar a filtración libre (sin reabsorción ni secreción neta marcada)';
  if (ratio < 0.85) handling = 'Reabsorción tubular neta predominante';
  else if (ratio > 1.15) handling = 'Secreción tubular neta predominante';

  return {
    nfpMmHg,
    gfrMlMin,
    clearanceMlMin,
    ratio,
    handling,
  };
}

// ---------------------------------------------------------------------------
// 4. RAAS & ADH scenarios
// ---------------------------------------------------------------------------

export interface RaasScenario {
  id: 'normal' | 'hypovolemia' | 'water_excess' | 'ace_block_concept';
  label: string;
  renin: string;
  angII: string;
  aldosterone: string;
  adh: string;
  naExcretion: string;
  bpEffect: string;
  note: string;
}

export const RAAS_SCENARIOS: RaasScenario[] = [
  {
    id: 'normal',
    label: 'Equilibrio basal',
    renin: 'Basal',
    angII: 'Basal',
    aldosterone: 'Basal',
    adh: 'Basal',
    naExcretion: 'Equilibrada',
    bpEffect: 'PAM estable',
    note: 'Las presiones de perfusión renal y la osmolalidad plasmática (~285–295 mOsm/kg) se mantienen dentro de rango fisiológico.',
  },
  {
    id: 'hypovolemia',
    label: 'Hipovolemia / baja PA',
    renin: '↑ Alta',
    angII: '↑ Alta',
    aldosterone: '↑ Alta',
    adh: '↑ Alta',
    naExcretion: '↓ Retención Na⁺/agua',
    bpEffect: 'Compensa subiendo PA',
    note: 'La caída de presión en la arteriola aferente y menor entrega de NaCl a la mácula densa estimulan renina; Ang II produce vasoconstricción y libera aldosterona.',
  },
  {
    id: 'water_excess',
    label: 'Exceso hídrico (hipoosmolar)',
    renin: '↓ Baja',
    angII: '↓ Baja',
    aldosterone: '↓ Baja',
    adh: '↓ Suprimida',
    naExcretion: 'Orina diluida abundante',
    bpEffect: 'Elimina sobrecarga',
    note: 'La disminución de osmolalidad plasmática inhibe los osmorreceptores hipotalámicos, suprime ADH y reduce acuaporinas-2 en el túbulo colector.',
  },
  {
    id: 'ace_block_concept',
    label: 'Inhibición conceptual ECA',
    renin: '↑ Alta (sin freno)',
    angII: '↓ Reducida',
    aldosterone: '↓ Reducida',
    adh: 'Basal / leve',
    naExcretion: '↑ Natriuresis leve',
    bpEffect: '↓ Vasodilatación / menor PA',
    note: 'Al bloquear la conversión de Ang I en Ang II se reduce la retroalimentación negativa sobre renina y disminuye la vasoconstricción y la liberación de aldosterona.',
  },
];

// ---------------------------------------------------------------------------
// 5. Endocrine negative feedback scenarios
// ---------------------------------------------------------------------------

export interface EndocrineState {
  id: 'normal' | 'primary_hypo' | 'primary_hyper' | 'exogenous_excess';
  label: string;
  axisRole: string;
  hypothalamus: string;
  pituitary: string;
  gland: string;
  explanation: string;
}

export const ENDOCRINE_STATES: EndocrineState[] = [
  {
    id: 'normal',
    label: 'Eje en equilibrio',
    axisRole: 'Retroalimentación negativa balanceada',
    hypothalamus: 'TRH / CRH normal',
    pituitary: 'TSH / ACTH normal',
    gland: 'T₃–T₄ / Cortisol normal',
    explanation: 'La hormona efectora periférica frena proporcionalmente al hipotálamo y la hipófisis, manteniendo la homeostasis.',
  },
  {
    id: 'primary_hypo',
    label: 'Hipofunción primaria',
    axisRole: 'Pérdida de freno sobre hipófisis',
    hypothalamus: '↑ TRH / CRH',
    pituitary: '↑↑ TSH / ACTH elevada',
    gland: '↓ T₃–T₄ / Cortisol bajo',
    explanation: 'Al fallar la glándula periférica disminuye la señal inhibitoria, de modo que la hipófisis aumenta la hormona trófica intentando compensar.',
  },
  {
    id: 'primary_hyper',
    label: 'Hiperfunción primaria',
    axisRole: 'Supresión trófica por exceso',
    hypothalamus: '↓ TRH / CRH',
    pituitary: '↓↓ TSH / ACTH suprimida',
    gland: '↑↑ T₃–T₄ / Cortisol alto',
    explanation: 'La producción autónoma excesiva en la glándula periférica activa intensamente la retroalimentación negativa, suprimiendo TSH/ACTH.',
  },
  {
    id: 'exogenous_excess',
    label: 'Exceso exógeno prolongado',
    axisRole: 'Inhibición central del eje',
    hypothalamus: '↓↓ TRH / CRH inhibida',
    pituitary: '↓↓ TSH / ACTH inhibida',
    gland: '↓ Endógena suprimida',
    explanation: 'El aporte externo sostenido reemplaza la señal inhibitoria y mantiene en reposo la secreción endógena del eje hipotálamo-hipófisis-glándula.',
  },
];

// ---------------------------------------------------------------------------
// 6. Glucose-insulin conceptual curve (0-180 min)
// ---------------------------------------------------------------------------

export function computeGlucoseCurve(
  profile: 'normal' | 'resistance' | 'fasting',
  load: 'low' | 'mid' | 'high',
) {
  const amp = load === 'low' ? 28 : load === 'high' ? 68 : 48;
  const times = Array.from({ length: 37 }, (_, i) => i * 5); // 0..180 min

  const points = times.map(t => {
    if (profile === 'fasting') {
      // Flat steady glucagon-buffered fasting glycemia
      const g = 82 - 4 * Math.exp(-t / 90);
      return { t, mgDl: g };
    }
    if (profile === 'normal') {
      const rise = amp * (t / 35) * Math.exp(1 - t / 35);
      const slightDip = t > 90 ? -6 * Math.sin(((t - 90) / 90) * Math.PI) : 0;
      return { t, mgDl: 88 + rise + slightDip };
    }
    // Conceptual insulin resistance: higher baseline, higher delayed peak, slower return
    const rise = (amp * 1.35) * (t / 60) * Math.exp(1 - t / 60);
    return { t, mgDl: 112 + rise };
  });

  const peakMgDl = Math.max(...points.map(p => p.mgDl));
  const endMgDl = points[points.length - 1].mgDl;
  return { points, peakMgDl, endMgDl };
}
