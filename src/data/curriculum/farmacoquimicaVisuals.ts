export type FarmacoquimicaVisualKey = 'ionization' | 'partition' | 'binding' | 'stereochemistry' | 'qsar' | 'evidence';
export const FARMA_VISUALS: Record<FarmacoquimicaVisualKey, { title: string; note: string }> = {
  ionization: { title: 'Ionización según pH y pKa', note: 'Modelo monoprótico ideal. La fracción depende del tipo de ácido o base.' },
  partition: { title: 'Distribución ideal entre fases', note: 'Modelo simplificado de ácido o base monoprótica; solo la especie neutra se distribuye en fase orgánica.' },
  binding: { title: 'Ocupación de una diana', note: 'Equilibrio reversible 1:1 sin cooperatividad. Se usa concentración libre.' },
  stereochemistry: { title: 'Composición enantiomérica', note: 'Mezcla ficticia de dos enantiómeros. El exceso no predice actividad clínica.' },
  qsar: { title: 'Residuos y error predictivo', note: 'Datos ficticios en escala de actividad logarítmica. Un error bajo en entrenamiento no garantiza generalización.' },
  evidence: { title: 'Comparación de evidencia', note: 'Escenarios ficticios. Cada nivel responde preguntas diferentes; ninguna puntuación prueba eficacia clínica.' },
};
export function ionizedFraction(pH: number, pKa: number, base: boolean): number {
  return 1 / (1 + 10 ** (base ? pH - pKa : pKa - pH));
}
export function idealLogD(logP: number, pH: number, pKa: number, base: boolean): number {
  return logP - Math.log10(1 + 10 ** (base ? pKa - pH : pH - pKa));
}
export function occupancy(free: number, kd: number): number { return free / (kd + free); }
export function rmse(residuals: number[]): number {
  return Math.sqrt(residuals.reduce((sum, x) => sum + x * x, 0) / residuals.length);
}
