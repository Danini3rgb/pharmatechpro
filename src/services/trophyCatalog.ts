import type { AssessmentCatalogEntry } from '../types/trophies.ts';

/**
 * Catálogo explícito de evaluaciones académicas reales del repositorio Pharmatech.
 *
 * Fuentes verificadas en el código:
 * - `AssessmentsHub.tsx` + `assessmentsData.ts` (`ALL_ASSESSMENTS_METRICS`):
 *   módulos `'shift'`, `'cert'`, `'critical'`, `'legal'`, escala porcentaje (0..100), aprobación >= 75%.
 * - `StudentAcademy.tsx` (`calculateChileanGrade` + `App.tsx` `handleRecordStudentExamScore`):
 *   simulacro de grado `'student-degree-exam'`, escala chilena 1.0..7.0, aprobación >= 4.0 (60%).
 * - `CasesSimulator.tsx` + `clinicalCasesData.ts` + `App.tsx` (`handleCaseCompleted`):
 *   6 casos clínicos evaluables (`'caso-1-interaccion-hta'` .. `'caso-6-psicotropicos-ds405'`),
 *   escala porcentaje (0..100), aprobación >= 70% (`score >= 70 ? 'Simulacro superado' : 'Requiere refuerzo'`).
 *
 * Quedan explícitamente excluidos de este catálogo:
 * - Lecciones teóricas (`mod-1..6` en `lessonsData.ts`, `st-lesson-1..8` en `studentAcademyData.ts`),
 *   que pertenecen al ámbito de estudio / medallas de asignatura.
 * - Insignias existentes (`ALL_BADGES` en `badgesData.ts`).
 */
export const PHARMATECH_ASSESSMENT_CATALOG: readonly AssessmentCatalogEntry[] = [
  {
    assessmentId: 'shift',
    title: 'Check Rápido de Turno & BPD',
    kind: 'assessment_module',
    sourceModule: 'AssessmentsHub',
    scale: 'percentage',
    minScore: 0,
    maxScore: 100,
    passingScore: 75,
    legacyFirestoreTitle: 'Check Rápido de Turno & BPD',
  },
  {
    assessmentId: 'cert',
    title: 'Simulacro Integral de Práctica en Farmacia',
    kind: 'assessment_module',
    sourceModule: 'AssessmentsHub',
    scale: 'percentage',
    minScore: 0,
    maxScore: 100,
    passingScore: 75,
    legacyFirestoreTitle: 'Simulacro Integral de Práctica en Farmacia',
  },
  {
    assessmentId: 'critical',
    title: 'Simulacro: Fármacos Críticos y Alto Riesgo',
    kind: 'assessment_module',
    sourceModule: 'AssessmentsHub',
    scale: 'percentage',
    minScore: 0,
    maxScore: 100,
    passingScore: 75,
    legacyFirestoreTitle: 'Simulacro: Fármacos Críticos y Alto Riesgo',
  },
  {
    assessmentId: 'legal',
    title: 'Simulacro: Legislación y Regulación Farmacéutica',
    kind: 'assessment_module',
    sourceModule: 'AssessmentsHub',
    scale: 'percentage',
    minScore: 0,
    maxScore: 100,
    passingScore: 75,
    legacyFirestoreTitle: 'Simulacro: Legislación y Regulación Farmacéutica',
  },
  {
    assessmentId: 'student-degree-exam',
    title: 'Simulacro de Examen de Grado (Práctica)',
    kind: 'degree_exam',
    sourceModule: 'StudentAcademy',
    scale: 'chilean_grade_1_to_7',
    minScore: 1.0,
    maxScore: 7.0,
    passingScore: 4.0,
    legacyFirestoreTitle: 'Simulacro de Examen de Grado (Práctica)',
  },
  {
    assessmentId: 'caso-1-interaccion-hta',
    title: 'Don Carlos: Lumbago Agudo en Paciente Hipertenso Polimedicado',
    kind: 'case_simulation',
    sourceModule: 'CasesSimulator',
    scale: 'percentage',
    minScore: 0,
    maxScore: 100,
    passingScore: 70,
    legacyFirestoreTitle: 'Caso Clínico caso-1-interaccion-hta',
  },
  {
    assessmentId: 'caso-2-pediatria-amoxicilina',
    title: 'Sofía (4 años): Dosificación Pediátrica y Reconstitución de Amoxicilina',
    kind: 'case_simulation',
    sourceModule: 'CasesSimulator',
    scale: 'percentage',
    minScore: 0,
    maxScore: 100,
    passingScore: 70,
    legacyFirestoreTitle: 'Caso Clínico caso-2-pediatria-amoxicilina',
  },
  {
    assessmentId: 'caso-3-cadena-frio-almacen',
    title: 'Cadena de Frío y Recepción de Insulinas en Almacén Asistencial',
    kind: 'case_simulation',
    sourceModule: 'CasesSimulator',
    scale: 'percentage',
    minScore: 0,
    maxScore: 100,
    passingScore: 70,
    legacyFirestoreTitle: 'Caso Clínico caso-3-cadena-frio-almacen',
  },
  {
    assessmentId: 'caso-4-lasa-clorpropamida',
    title: 'Prevención de Error LASA: Clorpromazina vs Clorpropamida',
    kind: 'case_simulation',
    sourceModule: 'CasesSimulator',
    scale: 'percentage',
    minScore: 0,
    maxScore: 100,
    passingScore: 70,
    legacyFirestoreTitle: 'Caso Clínico caso-4-lasa-clorpropamida',
  },
  {
    assessmentId: 'caso-5-anticoagulante-fitoterapia',
    title: 'Riesgo de Sangrado en Anticoagulación con Fitoterapia y Automedicación',
    kind: 'case_simulation',
    sourceModule: 'CasesSimulator',
    scale: 'percentage',
    minScore: 0,
    maxScore: 100,
    passingScore: 70,
    legacyFirestoreTitle: 'Caso Clínico caso-5-anticoagulante-fitoterapia',
  },
  {
    assessmentId: 'caso-6-psicotropicos-ds405',
    title: 'Legislación Chilena: Validez de Receta Médica Retenida de Psicotrópicos (D.S. 405)',
    kind: 'case_simulation',
    sourceModule: 'CasesSimulator',
    scale: 'percentage',
    minScore: 0,
    maxScore: 100,
    passingScore: 70,
    legacyFirestoreTitle: 'Caso Clínico caso-6-psicotropicos-ds405',
  },
];

export function buildAssessmentCatalogMap(
  entries: readonly AssessmentCatalogEntry[] = PHARMATECH_ASSESSMENT_CATALOG
): ReadonlyMap<string, AssessmentCatalogEntry> {
  const map = new Map<string, AssessmentCatalogEntry>();
  for (const entry of entries) {
    if (entry.assessmentId && !map.has(entry.assessmentId)) {
      map.set(entry.assessmentId, entry);
    }
  }
  return map;
}
