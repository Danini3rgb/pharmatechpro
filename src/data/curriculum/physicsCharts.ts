export type PhysicsChartKey = 'kinematics' | 'hydrostatic' | 'continuity' | 'cooling' | 'ohm';

export const PHYSICS_CONSTANTS = {
  g: 9.81, // m/s²
  pAtmPa: 101325, // Pa
} as const;

export function kinematicsAt(v0: number, a: number, t: number) {
  return {
    x: v0 * t + 0.5 * a * t * t, // m
    v: v0 + a * t, // m/s
    a, // m/s²
  };
}

export function hydrostaticAt(rho: number, h: number) {
  const gaugePa = rho * PHYSICS_CONSTANTS.g * h;
  const absPa = PHYSICS_CONSTANTS.pAtmPa + gaugePa;
  return {
    gaugePa,
    absPa,
    gaugeKpa: gaugePa / 1000,
    absKpa: absPa / 1000,
  };
}

export function continuityAt(flowLps: number, diameterMm: number) {
  const qM3s = flowLps / 1000;
  const rM = diameterMm / 2000;
  const areaM2 = Math.PI * rM * rM;
  const areaCm2 = areaM2 * 10000;
  const velocityMs = qM3s / areaM2;
  return { qM3s, areaM2, areaCm2, velocityMs };
}

export function coolingAt(t0: number, tAmb: number, kPerMin: number, tMin: number) {
  const temp = tAmb + (t0 - tAmb) * Math.exp(-kPerMin * tMin);
  const halfLifeMin = Math.log(2) / kPerMin;
  return { temp, halfLifeMin };
}

export function ohmAt(voltageV: number, resistanceOhm: number) {
  const currentA = voltageV / resistanceOhm;
  const currentMa = currentA * 1000;
  const powerW = voltageV * currentA;
  return { currentA, currentMa, powerW };
}

export interface PhysicsChartMeta {
  key: PhysicsChartKey;
  title: string;
  subtitle: string;
  formula: string;
}

export const PHYSICS_CHART_META: Record<PhysicsChartKey, PhysicsChartMeta> = {
  kinematics: {
    key: 'kinematics',
    title: 'Posición, velocidad y aceleración (MRUA)',
    subtitle: 'Modifica la velocidad inicial, la aceleración y el instante de observación.',
    formula: 'x(t) = v₀·t + ½·a·t²   |   v(t) = v₀ + a·t',
  },
  hydrostatic: {
    key: 'hydrostatic',
    title: 'Presión hidrostática en función de la profundidad',
    subtitle: 'Compara agua (1000 kg/m³), etanol (789 kg/m³) o glicerina (1260 kg/m³).',
    formula: 'P_abs(h) = P₀ + ρ·g·h   |   P₀ = 101,33 kPa, g = 9,81 m/s²',
  },
  continuity: {
    key: 'continuity',
    title: 'Caudal constante, sección transversal y velocidad',
    subtitle: 'Observa el aumento inverso cuadrático de la velocidad al reducir el diámetro.',
    formula: 'Q = A·v = π·(d/2)²·v   ⇒   v = Q / A',
  },
  cooling: {
    key: 'cooling',
    title: 'Curva de temperatura (ley de enfriamiento de Newton)',
    subtitle: 'Explora la aproximación asintótica hacia la temperatura ambiente.',
    formula: 'T(t) = T_amb + (T₀ − T_amb)·e^(−k·t)',
  },
  ohm: {
    key: 'ohm',
    title: 'Relación voltaje–corriente–resistencia (ley de Ohm)',
    subtitle: 'La pendiente de la recta I(V) equivale a la conductancia G = 1/R.',
    formula: 'I = V / R   |   P = V·I = V² / R',
  },
};
