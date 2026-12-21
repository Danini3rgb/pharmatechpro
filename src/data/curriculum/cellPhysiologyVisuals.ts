export type PhysioVisualKey =
  | 'volume_homeostasis'
  | 'electrochemical_gradient'
  | 'nernst_ghk'
  | 'action_potential_phases'
  | 'atp_function_coupling'
  | 'gpcr_signaling_cascade';

export const PHYSIO_VISUAL_META: Record<
  PhysioVisualKey,
  { title: string; subtitle: string; note: string }
> = {
  volume_homeostasis: {
    title: 'Balance osmótico y regulación del volumen celular (RVD / RVI)',
    subtitle: 'Selecciona la tonicidad extracelular efectiva (mOsm/L no penetrantes) para observar el flujo de agua y la respuesta compensatoria celular.',
    note: 'Modelo conceptual a osmolaridad intracelular referencial de 300 mOsm/L. La tonicidad depende de solutos no penetrantes, no solo de la osmolaridad total.',
  },
  electrochemical_gradient: {
    title: 'Potencial de Nernst y fuerza impulsora electroquímica (V_m − E_ion)',
    subtitle: 'Compara los cuatro iones principales a 37 °C (V_m = −70 mV) para identificar las fuerzas química, eléctrica y el sentido neto pasivo.',
    note: 'A 37 °C (310,15 K), E_ion = (61,5 / z) · log₁₀([ion]_e / [ion]_i) en mV. Valores didácticos representativos de una célula mamífera.',
  },
  nernst_ghk: {
    title: 'Potencial de membrana en reposo (ecuación de Goldman-Hodgkin-Katz)',
    subtitle: 'Modifica la permeabilidad relativa P_Na/P_K y el potasio extracelular [K⁺]_e para observar en vivo cómo se desplaza V_m.',
    note: 'Concentraciones fijas de referencia (mM): [K⁺]_i = 140, [Na⁺]_e = 145, [Na⁺]_i = 12, [Cl⁻]_e = 110, [Cl⁻]_i = 10; P_K = 1, P_Cl = 0,45.',
  },
  action_potential_phases: {
    title: 'Fases del potencial de acción y estado de los canales dependientes de voltaje',
    subtitle: 'Selecciona cada fase para inspeccionar la compuerta de activación/inactivación de Na⁺v, los canales K⁺v y la refractariedad.',
    note: 'Esquema didáctico original de neurona mamífera (reposo −70 mV, umbral −55 mV, pico ≈ +30 mV). No sustituye trazados experimentales reales.',
  },
  atp_function_coupling: {
    title: 'Disponibilidad de ATP y acoplamiento con funciones celulares críticas',
    subtitle: 'Simula la caída de ATP intracelular (p. ej., hipoxia o desacople mitocondrial) y observa el impacto en bombas iónicas y homeostasis osmótica.',
    note: 'Relaciones cualitativas/porcentuales educativas. Las bombas P-tipo (Na⁺/K⁺-ATPasa y SERCA) consumen una fracción mayoritaria del ATP basal en células excitables.',
  },
  gpcr_signaling_cascade: {
    title: 'Receptores, segundos mensajeros, amplificación y terminación de señales',
    subtitle: 'Explora cuatro vías moleculares principales (Gs, Gi, Gq y receptor intracelular) para comparar efector, mensajero y apagado.',
    note: 'Esquema conceptual general para comprender mecanismos farmacológicos sin reemplazar guías clínicas específicas.',
  },
};

export interface IonSpec {
  id: 'K' | 'Na' | 'Cl' | 'Ca';
  label: string;
  z: number;
  extMm: number;
  intraMm: number;
  chemDir: string;
  elecDir: string;
  netDir: string;
  role: string;
}

export const ION_SPECS: IonSpec[] = [
  {
    id: 'K',
    label: 'K⁺',
    z: 1,
    extMm: 4,
    intraMm: 140,
    chemDir: 'Salida (alta [K⁺]_i → baja [K⁺]_e)',
    elecDir: 'Entrada (interior negativo atrae catión)',
    netDir: 'Salida neta moderada (V_m − E_K ≈ +25 mV)',
    role: 'Domina el potencial de reposo a través de canales de fuga.',
  },
  {
    id: 'Na',
    label: 'Na⁺',
    z: 1,
    extMm: 145,
    intraMm: 12,
    chemDir: 'Entrada (alta [Na⁺]_e → baja [Na⁺]_i)',
    elecDir: 'Entrada (interior negativo atrae catión)',
    netDir: 'Entrada neta muy intensa (V_m − E_Na ≈ −137 mV)',
    role: 'Impulsa la despolarización del potencial de acción y el cotransporte secundario.',
  },
  {
    id: 'Cl',
    label: 'Cl⁻',
    z: -1,
    extMm: 110,
    intraMm: 10,
    chemDir: 'Entrada (alta [Cl⁻]_e → baja [Cl⁻]_i)',
    elecDir: 'Salida (interior negativo repele anión)',
    netDir: 'Ligera entrada neta (V_m − E_Cl ≈ −6 mV; cerca del equilibrio)',
    role: 'Estabiliza el reposo y participa en inhibición sináptica (ej. canales activados por GABA).',
  },
  {
    id: 'Ca',
    label: 'Ca²⁺',
    z: 2,
    extMm: 1.8,
    intraMm: 0.0001,
    chemDir: 'Entrada enorme (gradiente ~18.000×)',
    elecDir: 'Entrada muy intensa (carga +2 hacia interior negativo)',
    netDir: 'Entrada neta masiva (V_m − E_Ca ≈ −201 mV)',
    role: 'Actúa como segundo mensajero universal en exocitosis, contracción y señalización.',
  },
];

export const RT_F_LN10_37C = 61.5;

export function nernstMv(z: number, extMm: number, intraMm: number): number {
  return (RT_F_LN10_37C / z) * Math.log10(extMm / intraMm);
}

export function drivingForceMv(vmMv: number, eIonMv: number): number {
  return vmMv - eIonMv;
}

export function ghkPotentialMv(
  pNaRel: number,
  kExtMm: number,
  pK = 1,
  pCl = 0.45,
  kIntraMm = 140,
  naExtMm = 145,
  naIntraMm = 12,
  clExtMm = 110,
  clIntraMm = 10,
): number {
  const num = pK * kExtMm + pNaRel * naExtMm + pCl * clIntraMm;
  const den = pK * kIntraMm + pNaRel * naIntraMm + pCl * clExtMm;
  return RT_F_LN10_37C * Math.log10(num / den);
}

export interface VolumeResponse {
  tonicityLabel: string;
  flux: string;
  acuteVolumePct: number;
  compensation: string;
  risk: string;
}

export function evaluateVolumeResponse(extMosm: number): VolumeResponse {
  if (extMosm < 280) {
    return {
      tonicityLabel: 'Hipotónica',
      flux: 'Entrada neta de agua hacia el citosol',
      acuteVolumePct: Math.round((300 / extMosm) * 100),
      compensation: 'Disminución regulada de volumen (RVD): salida activa de K⁺, Cl⁻ y osmolitos orgánicos.',
      risk: 'Hinchazón celular; si excede la capacidad de compensación, riesgo de lisis osmótica.',
    };
  }
  if (extMosm > 320) {
    return {
      tonicityLabel: 'Hipertónica',
      flux: 'Salida neta de agua hacia el exterior',
      acuteVolumePct: Math.round((300 / extMosm) * 100),
      compensation: 'Aumento regulado de volumen (RVI): entrada de Na⁺, Cl⁻ y K⁺ vía cotransportadores (ej. NKCC1) e intercambiadores.',
      risk: 'Crenación o retracción celular con aumento de concentración intracelular de macromoléculas.',
    };
  }
  return {
    tonicityLabel: 'Isotónica',
    flux: 'Sin flujo neto de agua (equilibrio dinámico)',
    acuteVolumePct: 100,
    compensation: 'Estado basal sostenido por Na⁺/K⁺-ATPasa compensando la fuga pasiva de Na⁺ y el efecto Donnan.',
    risk: 'Mínimo estrés mecánico; condición fisiológica de referencia (~285–300 mOsm/L).',
  };
}

export interface APPhaseInfo {
  id: 'reposo' | 'umbral' | 'despol' | 'repol' | 'hiper' | 'refrac';
  label: string;
  vmRange: string;
  naState: string;
  kState: string;
  detail: string;
}

export const AP_PHASES: APPhaseInfo[] = [
  {
    id: 'reposo',
    label: 'Reposo',
    vmRange: '−70 mV',
    naState: 'Cerrados (disponibles para abrirse)',
    kState: 'K⁺v cerrados; canales de fuga abiertos',
    detail: 'La membrana es principalmente permeable a K⁺; la bomba Na⁺/K⁺ mantiene los gradientes a largo plazo.',
  },
  {
    id: 'umbral',
    label: 'Umbral',
    vmRange: '−55 mV',
    naState: 'Inicia apertura regenerativa de Na⁺v',
    kState: 'Aún mayoritariamente cerrados',
    detail: 'Cuando los potenciales graduados se suman hasta ~−55 mV, la entrada de Na⁺ supera la salida de K⁺ y se dispara el evento todo o nada.',
  },
  {
    id: 'despol',
    label: 'Despolarización',
    vmRange: '−55 → +30 mV',
    naState: 'Abiertos (alta P_Na, entrada rápida)',
    kState: 'Comienzan a abrirse con retardo',
    detail: 'La retroalimentación positiva de apertura de Na⁺v acerca transitoriamente V_m hacia E_Na (+66,6 mV).',
  },
  {
    id: 'repol',
    label: 'Repolarización',
    vmRange: '+30 → −70 mV',
    naState: 'Inactivados (compuerta h cerrada)',
    kState: 'Abiertos (alta P_K, salida de K⁺)',
    detail: 'La inactivación de Na⁺v detiene el ingreso de carga positiva mientras los K⁺v abiertos devuelven V_m a valores negativos.',
  },
  {
    id: 'hiper',
    label: 'Hiperpolarización',
    vmRange: '−70 → −82 mV',
    naState: 'Recuperando disponibilidad',
    kState: 'Aún cerrándose lentamente',
    detail: 'La permeabilidad residual alta a K⁺ aproxima brevemente V_m hacia E_K (−95 mV), reduciendo temporalmente la excitabilidad.',
  },
  {
    id: 'refrac',
    label: 'Refractariedad',
    vmRange: 'Absoluta y relativa',
    naState: 'Inactivados (abs.) → mezcla disponibles (rel.)',
    kState: 'Abiertos durante la fase relativa',
    detail: 'El periodo refractario absoluto impide retropropagación y limita la frecuencia máxima de disparo; el relativo exige un estímulo mayor.',
  },
];

export interface AtpStatus {
  pct: number;
  pumpPct: number;
  sercaPct: number;
  swellingRisk: string;
  summary: string;
}

export function evaluateAtpCoupling(pct: number): AtpStatus {
  const clamped = Math.max(5, Math.min(100, pct));
  const pumpPct = Math.round(Math.min(100, clamped * 1.05));
  const sercaPct = Math.round(Math.min(100, clamped * 0.95));
  if (clamped >= 75) {
    return {
      pct: clamped,
      pumpPct,
      sercaPct,
      swellingRisk: 'Bajo (homeostasis conservada)',
      summary: 'La síntesis oxidativa mitocondrial sostiene el bombeo Na⁺/K⁺, el secuestro de Ca²⁺ y la estabilidad osmótica basal.',
    };
  }
  if (clamped >= 40) {
    return {
      pct: clamped,
      pumpPct,
      sercaPct,
      swellingRisk: 'Moderado (despolarización parcial)',
      summary: 'Disminuye la reserva energética; se activa glucólisis compensatoria y la recuperación iónica tras estímulos repetidos se enlentece.',
    };
  }
  return {
    pct: clamped,
    pumpPct,
    sercaPct,
    swellingRisk: 'Alto (retención de Na⁺/Ca²⁺ y edema)',
    summary: 'Falla del transporte activo primario: se disipa el gradiente electroquímico, entra Na⁺ y agua (edema osmótico) y se eleva el Ca²⁺ citosólico.',
  };
}

export interface SignalingPathway {
  id: 'gs' | 'gi' | 'gq' | 'intra';
  label: string;
  receptor: string;
  effector: string;
  messenger: string;
  response: string;
  termination: string;
}

export const SIGNALING_PATHWAYS: SignalingPathway[] = [
  {
    id: 'gs',
    label: 'GPCR Gs (↑ AMPc)',
    receptor: 'Receptor acoplado a proteína G estimuladora (Gs)',
    effector: 'Activación de adenilil ciclasa (AC)',
    messenger: 'Aumento de AMPc → activación de PKA',
    response: 'Fosforilación de canales, enzimas metabólicas y factores nucleares (ej. CREB).',
    termination: 'Hidrólisis de GTP por Gαs, fosfodiesterasas (PDE: AMPc → AMP) y fosfatasas.',
  },
  {
    id: 'gi',
    label: 'GPCR Gi (↓ AMPc)',
    receptor: 'Receptor acoplado a proteína G inhibidora (Gi)',
    effector: 'Inhibición de adenilil ciclasa (AC) y apertura de canales K⁺ (vía Gβγ)',
    messenger: 'Disminución de AMPc → menor actividad PKA',
    response: 'Atenuación de rutas dependientes de AMPc e hiperpolarización en células excitables.',
    termination: 'Reasociación del trímero Gαβγ tras hidrólisis de GTP y recambio del ligando.',
  },
  {
    id: 'gq',
    label: 'GPCR Gq (IP₃ / Ca²⁺)',
    receptor: 'Receptor acoplado a proteína Gq',
    effector: 'Activación de fosfolipasa C-β (PLCβ)',
    messenger: 'IP₃ (libera Ca²⁺ del retículo) + DAG (activa PKC)',
    response: 'Contracción lisa, secreción vesicular y modulación enzimática rápida.',
    termination: 'Bombas SERCA/PMCA (secuestran/exportan Ca²⁺), degradación de IP₃ y fosfatasas.',
  },
  {
    id: 'intra',
    label: 'Receptor intracelular',
    receptor: 'Receptor nuclear o citosólico (ligandos lipofílicos)',
    effector: 'Dimerización y unión a elementos de respuesta en ADN',
    messenger: 'Sin segundo mensajero clásico (complejo ligando-receptor)',
    response: 'Regulación transcripcional lenta pero sostenida (horas a días) de síntesis proteica.',
    termination: 'Disociación del ligando, degradación proteasómica y recambio del ARNm.',
  },
];
