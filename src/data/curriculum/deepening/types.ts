import type { Lesson } from '../lessons';

export interface LessonEnrichment {
  /** Additional deep conceptual sections appended before the closing summary. */
  sections?: [heading: string, ...paragraphs: string[]][];
  /** Comparative table added only if the base lesson does not already define one. */
  table?: { caption: string; rows: [string, string, string][] };
  /** Extra worked examples with step-by-step reasoning. */
  examples?: [title: string, steps: string[]][];
  /** Distinct real-world contextualized application case. */
  applicationCase?: {
    title: string;
    context: string;
    analysis: string;
    decision: string;
  };
  /** Frequent conceptual or procedural errors and how to detect them. */
  commonErrors?: [error: string, howToSpot: string][];
  /** Additional self-check exercises with reasoned solutions. */
  practice?: [prompt: string, solution: string][];
  /** Synthesis of what should be consolidated at the end of the chapter/unit. */
  unitSummary?: string;
  /** Additional verified HTTPS bibliography entries (deduplicated by URL). */
  sources?: [title: string, url: string][];
}

export function applyEnrichment(lesson: Lesson, enrichment?: LessonEnrichment): Lesson {
  if (!enrichment) return lesson;

  const existingSectionHeadings = new Set(lesson.sections.map(([h]) => h));
  const newSections = (enrichment.sections ?? []).filter(([h]) => !existingSectionHeadings.has(h));

  const existingExampleTitles = new Set(lesson.examples.map(([t]) => t));
  const newExamples = (enrichment.examples ?? []).filter(([t]) => !existingExampleTitles.has(t));

  const existingPrompts = new Set(lesson.practice.map(([p]) => p));
  const newPractice = (enrichment.practice ?? []).filter(([p]) => !existingPrompts.has(p));

  const existingUrls = new Set(lesson.sources.map(([, u]) => u));
  const newSources = (enrichment.sources ?? []).filter(([, u]) => !existingUrls.has(u));

  return {
    ...lesson,
    sections: [...lesson.sections, ...newSections],
    table: lesson.table ?? enrichment.table,
    examples: [...lesson.examples, ...newExamples],
    practice: [...lesson.practice, ...newPractice],
    sources: [...lesson.sources, ...newSources],
    applicationCase: enrichment.applicationCase ?? lesson.applicationCase,
    commonErrors: enrichment.commonErrors ?? lesson.commonErrors,
    unitSummary: enrichment.unitSummary ?? lesson.unitSummary,
  };
}
