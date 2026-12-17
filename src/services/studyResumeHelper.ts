import type { TabType } from '../types/navigation';

export const STUDY_CHECKPOINT_STORAGE_KEY = 'pharmatech_last_study_checkpoint';

export interface StudyCheckpoint {
  tab: 'estudiantes' | 'lecciones' | 'casos' | 'evaluaciones';
  sectionLabel: string;
  itemId?: string;
  itemTitle?: string;
  slideIndex?: number;
  totalSlides?: number;
  updatedAt: string;
}

export interface StudyResumeTarget {
  tab: TabType;
  buttonLabel: string;
  sectionLabel: string;
  detailText: string;
}

export interface ResolveStudyResumeInput {
  checkpointRaw?: string | null;
  simulatorStateRaw?: string | null;
  completedCases: string[];
  completedLessons: string[];
  completedStudentLessons: string[];
  totalCasesCount?: number;
  totalLessonsCount?: number;
  totalStudentLessonsCount?: number;
}

const VALID_CHECKPOINT_TABS = new Set(['estudiantes', 'lecciones', 'casos', 'evaluaciones']);

export function parseStudyCheckpoint(raw?: string | null): StudyCheckpoint | null {
  if (!raw || typeof raw !== 'string') return null;
  try {
    const parsed = JSON.parse(raw) as Partial<StudyCheckpoint>;
    if (!parsed || typeof parsed !== 'object') return null;
    if (!parsed.tab || !VALID_CHECKPOINT_TABS.has(parsed.tab)) return null;
    if (typeof parsed.updatedAt !== 'string' || !parsed.updatedAt.trim()) return null;

    if (parsed.tab === 'estudiantes' || parsed.tab === 'lecciones') {
      if (typeof parsed.itemTitle !== 'string' || !parsed.itemTitle.trim()) return null;
    }

    return {
      tab: parsed.tab,
      sectionLabel:
        typeof parsed.sectionLabel === 'string' && parsed.sectionLabel.trim()
          ? parsed.sectionLabel
          : parsed.tab === 'estudiantes'
          ? 'Academia · Asignaturas'
          : parsed.tab === 'lecciones'
          ? 'Academia · Lecciones BPD'
          : parsed.tab === 'evaluaciones'
          ? 'Academia · Evaluaciones'
          : 'Simulador Clínico',
      itemId: typeof parsed.itemId === 'string' ? parsed.itemId : undefined,
      itemTitle: typeof parsed.itemTitle === 'string' ? parsed.itemTitle : undefined,
      slideIndex:
        typeof parsed.slideIndex === 'number' && Number.isInteger(parsed.slideIndex) && parsed.slideIndex >= 0
          ? parsed.slideIndex
          : undefined,
      totalSlides:
        typeof parsed.totalSlides === 'number' && Number.isInteger(parsed.totalSlides) && parsed.totalSlides > 0
          ? parsed.totalSlides
          : undefined,
      updatedAt: parsed.updatedAt,
    };
  } catch {
    return null;
  }
}

export function saveStudyCheckpoint(checkpoint: Omit<StudyCheckpoint, 'updatedAt'>): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: StudyCheckpoint = {
      ...checkpoint,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STUDY_CHECKPOINT_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function resolveStudyResumeTarget(input: ResolveStudyResumeInput): StudyResumeTarget | null {
  const totalCases = input.totalCasesCount ?? 6;
  const totalLessons = input.totalLessonsCount ?? 6;
  const totalStudentLessons = input.totalStudentLessonsCount ?? 8;

  // 1. Explicit recent checkpoint has highest priority if valid
  const checkpoint = parseStudyCheckpoint(input.checkpointRaw);
  if (checkpoint) {
    const slideProgress =
      typeof checkpoint.slideIndex === 'number' && typeof checkpoint.totalSlides === 'number'
        ? ` · Diapositiva ${Math.min(checkpoint.slideIndex + 1, checkpoint.totalSlides)} de ${checkpoint.totalSlides}`
        : '';

    return {
      tab: checkpoint.tab,
      buttonLabel: 'Continuar estudiando',
      sectionLabel: checkpoint.sectionLabel,
      detailText: checkpoint.itemTitle
        ? `${checkpoint.itemTitle}${slideProgress}`
        : checkpoint.sectionLabel,
    };
  }

  // 2. Active in-progress career simulator state
  if (input.simulatorStateRaw) {
    try {
      const sim = JSON.parse(input.simulatorStateRaw) as {
        questionIndex?: number;
        answersHistory?: Record<string, unknown>;
      };
      const answeredCount =
        sim.answersHistory && typeof sim.answersHistory === 'object'
          ? Object.keys(sim.answersHistory).length
          : 0;
      const questionIndex = typeof sim.questionIndex === 'number' ? sim.questionIndex : 0;

      if ((questionIndex > 0 || answeredCount > 0) && answeredCount < 50) {
        return {
          tab: 'casos',
          buttonLabel: 'Continuar estudiando',
          sectionLabel: 'Simuladores · Modo Carrera',
          detailText: `Pregunta ${questionIndex + 1} de 50 (${answeredCount} respondidas)`,
        };
      }
    } catch {
      // Ignore malformed simulator storage
    }
  }

  // 3. Partial student academy curriculum progress
  if (
    input.completedStudentLessons.length > 0 &&
    input.completedStudentLessons.length < totalStudentLessons
  ) {
    return {
      tab: 'estudiantes',
      buttonLabel: 'Continuar estudiando',
      sectionLabel: 'Academia · Asignaturas TENS',
      detailText: `${input.completedStudentLessons.length} de ${totalStudentLessons} asignaturas completadas`,
    };
  }

  // 4. Partial BPD lessons progress
  if (input.completedLessons.length > 0 && input.completedLessons.length < totalLessons) {
    return {
      tab: 'lecciones',
      buttonLabel: 'Continuar estudiando',
      sectionLabel: 'Academia · Lecciones BPD',
      detailText: `${input.completedLessons.length} de ${totalLessons} módulos completados`,
    };
  }

  // 5. Partial clinical cases progress
  if (input.completedCases.length > 0 && input.completedCases.length < totalCases) {
    return {
      tab: 'casos',
      buttonLabel: 'Continuar estudiando',
      sectionLabel: 'Simuladores Clínicos',
      detailText: `${input.completedCases.length} de ${totalCases} casos libres completados`,
    };
  }

  return null;
}

export function getBrowserStudyResumeTarget(
  completedCases: string[],
  completedLessons: string[],
  completedStudentLessons: string[]
): StudyResumeTarget | null {
  if (typeof window === 'undefined') return null;
  let checkpointRaw: string | null = null;
  let simulatorStateRaw: string | null = null;
  try {
    checkpointRaw = window.localStorage.getItem(STUDY_CHECKPOINT_STORAGE_KEY);
    simulatorStateRaw = window.localStorage.getItem('pharmatech_sim_progressive_state_v2');
  } catch {
    return null;
  }

  return resolveStudyResumeTarget({
    checkpointRaw,
    simulatorStateRaw,
    completedCases,
    completedLessons,
    completedStudentLessons,
  });
}
