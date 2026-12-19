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

export type Lesson = {
  curve?: import('./studyCurves').CurveKey;
  goal: string;
  opening: string;
  sections: [heading: string, ...paragraphs: string[]][];
  table?: {caption: string; rows: [string, string, string][]};
  examples: [title: string, steps: string[]][];
  practice: [prompt: string, solution: string][];
  takeaway: string;
  feedback: string;
  sources: [title: string, url: string][];
};

export const LESSONS: Partial<Record<string, Record<string, Lesson>>> = {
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
