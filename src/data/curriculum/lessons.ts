import { FARMACOLOGIABASICA_LESSONS } from './farmacologiaBasicaLessons';
import { TIC_LESSONS } from './ticLessons';
import { ETICA_LESSONS } from './eticaLessons';
import { INGLES_LESSONS } from './inglesLessons';
import { COMUNICACION_LESSONS } from './comunicacionLessons';
import { SALUD_LESSONS } from './saludLessons';
import { CHEMISTRY_LESSONS } from './chemistryLessons';
import { MATH_LESSONS } from './mathLessons';
import { ANATOMY_LESSONS } from './anatomyLessons';
import { REMAINING_LESSONS } from './remainingLessons';
import { deepenLesson } from './deepStudy';
import { applyEnrichment, type LessonEnrichment } from './deepening/types';
import { SEM2_CLINICAL_ENRICHMENT } from './deepening/sem2Clinical';
import { SEM2_NORMATIVE_ENRICHMENT } from './deepening/sem2Normative';
import { SEM3_OPS_ENRICHMENT } from './deepening/sem3Ops';
import { SEM3_PHARMACOLOGY_ENRICHMENT } from './deepening/sem3Pharmacology';
import { SEM4_APPLIED_ENRICHMENT } from './deepening/sem4Applied';

export type Lesson = {
  curve?: import('./studyCurves').CurveKey;
  physicsChart?: import('./physicsCharts').PhysicsChartKey;
  cellVisual?: import('./cellBiologyVisuals').CellVisualKey;
  statChart?: import('./statisticsCharts').StatChartKey;
  physioVisual?: import('./cellPhysiologyVisuals').PhysioVisualKey;
  organicVisual?: import('./organicChemVisuals').OrganicVisualKey;
  analyticalVisual?: import('./analyticalChemVisuals').AnalyticalVisualKey;
  physChemVisual?: import('./physicalChemVisuals').PhysChemVisualKey;
  systemsPhysioVisual?: import('./systemsPhysiologyVisuals').SystemsPhysioVisualKey;
  biochemVisual?: import('./biochemistryVisuals').BiochemVisualKey;
  spectroVisual?: import('./spectroHeteroVisuals').SpectroHeteroVisualKey;
  pharmacologyVisual?: import('./pharmacologyVisuals').PharmacologyVisualKey;
  botanyVisual?: import('./botanyVisuals').BotanyVisualKey;
  farmacoquimicaVisual?: import('./farmacoquimicaVisuals').FarmacoquimicaVisualKey;
  goal: string;
  opening: string;
  sections: [heading: string, ...paragraphs: string[]][];
  table?: {caption: string; rows: [string, string, string][]};
  examples: [title: string, steps: string[]][];
  practice: [prompt: string, solution: string][];
  applicationCase?: {
    title: string;
    context: string;
    analysis: string;
    decision: string;
  };
  commonErrors?: [error: string, howToSpot: string][];
  unitSummary?: string;
  takeaway: string;
  feedback: string;
  sources: [title: string, url: string][];
};

const ALL_ENRICHMENTS: Record<string, Record<string, LessonEnrichment>> = {
  ...SEM2_CLINICAL_ENRICHMENT,
  ...SEM2_NORMATIVE_ENRICHMENT,
  ...SEM3_OPS_ENRICHMENT,
  ...SEM3_PHARMACOLOGY_ENRICHMENT,
  ...SEM4_APPLIED_ENRICHMENT,
};

const BASE_LESSONS: Partial<Record<string, Record<string, Lesson>>> = {
  ...REMAINING_LESSONS,
  quimica: CHEMISTRY_LESSONS,
  matematica: MATH_LESSONS,
  anatomia: ANATOMY_LESSONS,
  salud: SALUD_LESSONS,
  comunicacion: COMUNICACION_LESSONS,
  ingles: INGLES_LESSONS,
  etica: ETICA_LESSONS,
  tic: TIC_LESSONS,
  'farmacologia-basica': FARMACOLOGIABASICA_LESSONS,
};

export const LESSONS: Partial<Record<string, Record<string, Lesson>>> = Object.fromEntries(
  Object.entries(BASE_LESSONS).map(([id, chapters]) => [
    id, Object.fromEntries(Object.entries(chapters ?? {}).map(([title, lesson], index) =>
      [title, applyEnrichment(deepenLesson(id, index, lesson), ALL_ENRICHMENTS[id]?.[title])])),
  ]),
);
