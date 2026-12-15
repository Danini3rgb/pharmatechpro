import type { SubjectCatalogEntry } from '../types/subjectMedals.ts';

/**
 * Catálogo base extensible de asignaturas TENS alineado con los identificadores
 * y títulos reales de `STUDENT_LESSONS` en `src/data/studentAcademyData.ts`.
 *
 * Se mantiene separado del catálogo de trofeos por evaluaciones y del medallero interno `ALL_BADGES`.
 */
export const PHARMATECH_SUBJECT_CATALOG: readonly SubjectCatalogEntry[] = [
  {
    subjectId: 'FAR-101',
    courseLessonId: 'st-lesson-1-ladme',
    code: 'FAR-101',
    title: 'Farmacocinética Básica: Procesos LADME y Efecto de Primer Paso',
  },
  {
    subjectId: 'FTE-202',
    courseLessonId: 'st-lesson-2-farmacotecnia',
    code: 'FTE-202',
    title: 'Farmacotecnia Básica: Balanzas, Morteros y Fórmulas Magistrales',
  },
  {
    subjectId: 'GES-303',
    courseLessonId: 'st-lesson-3-fefo-inventario',
    code: 'GES-303',
    title: 'Gestión de Inventario Asistencial y Principio FEFO / FIFO',
  },
  {
    subjectId: 'POS-204',
    courseLessonId: 'st-lesson-4-abreviaturas',
    code: 'POS-204',
    title: 'Abreviaturas Médicas y Cálculos Farmacéuticos Complejos',
  },
  {
    subjectId: 'LEG-405',
    courseLessonId: 'st-lesson-5-legislacion',
    code: 'LEG-405',
    title: 'Legislación Sanitaria Farmacéutica: D.S. 466, D.S. 404/405 y Ley de Fármacos',
  },
  {
    subjectId: 'SEG-305',
    courseLessonId: 'st-lesson-6-seguridad-lasa',
    code: 'SEG-305',
    title: 'Seguridad del Paciente, Errores de Medicación y Fármacos LASA',
  },
  {
    subjectId: 'APS-406',
    courseLessonId: 'st-lesson-7-aps-ges',
    code: 'APS-406',
    title: 'Farmacia en Atención Primaria de Salud (APS) y Red Asistencial GES/AUGE',
  },
  {
    subjectId: 'TOX-308',
    courseLessonId: 'st-lesson-8-toxicologia',
    code: 'TOX-308',
    title: 'Reconocimiento de Intoxicaciones y Consulta Oportuna a CITUC',
  },
];

export function buildSubjectCatalogMap(
  customEntries?: readonly SubjectCatalogEntry[]
): ReadonlyMap<string, SubjectCatalogEntry> {
  const entries = customEntries && customEntries.length > 0
    ? customEntries
    : PHARMATECH_SUBJECT_CATALOG;

  const map = new Map<string, SubjectCatalogEntry>();
  for (const entry of entries) {
    const key = entry.subjectId.trim();
    if (key.length > 0 && !map.has(key)) {
      map.set(key, entry);
    }
  }
  return map;
}

export function getSubjectCatalogEntry(
  subjectId: string,
  customEntries?: readonly SubjectCatalogEntry[]
): SubjectCatalogEntry | null {
  const map = buildSubjectCatalogMap(customEntries);
  return map.get(subjectId.trim()) ?? null;
}
