import type {
  AssessmentScale,
  CollectionMilestone,
  TrophyVisualCategoryStatus,
} from '../types/trophies.ts';
import type { TrophyServicePublicStatus } from '../server/trophies/trophyService.ts';
import type {
  StoredUserTrophyRecordDoc,
  StoredUserTrophySnapshot,
} from '../server/trophies/trophyStore.ts';

export const TROPHY_MOTION_PREF_KEY = 'pharmatech_trophy_reduced_motion';
export const TROPHY_CELEBRATED_STORAGE_KEY = 'pharmatech_trophy_celebrations_seen_v1';
export const TROPHY_MOTION_CHANGE_EVENT = 'pharmatech:trophy-motion-change';

export const ACADEMIC_REINFORCEMENT_MESSAGE = 'Sigue practicando. Puedes volver a intentarlo';

/**
 * Documentación explícita del punto de conexión pendiente para emitir eventos confiables
 * de desbloqueo de trofeo nuevo desde el servidor.
 *
 * Hoy `GET /api/trophies/me` devuelve únicamente la foto actual (`StoredUserTrophySnapshot`)
 * y `POST /api/trophies/attempts` permanece deshabilitado en producción (`AUTO_GRANT_DISABLED`).
 * Cuando el servidor habilite calificación confiable + almacenamiento IAM, `POST /api/trophies/attempts`
 * deberá devolver un evento explícito `newlyGrantedTrophyEvent` (verificado por `server_graded_attempt`)
 * únicamente cuando el `assessmentId` pase de ausente a `active` por primera vez para ese usuario.
 */
export const PENDING_TROPHY_UNLOCK_EVENT_CONTRACT = {
  endpoint: 'POST /api/trophies/attempts',
  requiredSourceType: 'server_graded_attempt',
  currentProductionState: 'disabled_static_showcase',
} as const;

export type ShowcaseTrophyStateKind =
  | 'loading'
  | 'unauthenticated'
  | 'demo_isolated'
  | 'server_disabled'
  | 'error'
  | 'ready';

export interface ShowcaseTrophyItem {
  readonly assessmentId: string;
  readonly assessmentTitle: string;
  readonly evaluatedAt: string;
  readonly supportingAttemptId: string | null;
  readonly supportingVerificationId: string | null;
  readonly scale: AssessmentScale;
  readonly effectiveScore: number;
  readonly passingScore: number;
  readonly visualCategory: null;
  readonly visualCategoryStatus: TrophyVisualCategoryStatus;
}

export interface ShowcaseRevokedTrophyItem {
  readonly assessmentId: string;
  readonly assessmentTitle: string;
  readonly lastRevocationReferenceId: string | null;
  readonly updatedAt: string;
}

export interface TrophyShowcaseViewModel {
  readonly kind: ShowcaseTrophyStateKind;
  readonly status: TrophyServicePublicStatus | null;
  readonly userId: string | null;
  readonly activeTrophyCount: number;
  readonly distinctPassedAssessmentsCount: number;
  readonly activeTrophies: readonly ShowcaseTrophyItem[];
  readonly revokedTrophies: readonly ShowcaseRevokedTrophyItem[];
  readonly milestones: readonly [CollectionMilestone, CollectionMilestone];
  readonly dec01Pending: boolean;
  readonly errorMessage: string | null;
  readonly infoNotice: string | null;
}

/**
 * Evento explícito emitido exclusivamente tras una concesión nueva verificada en servidor.
 * Nunca debe construirse a partir de carga inicial, recarga, repetición ni mejora de nota.
 */
export interface TrustedNewTrophyConfirmationEvent {
  readonly sourceType: 'server_graded_attempt';
  readonly eventId: string;
  readonly userId: string;
  readonly assessmentId: string;
  readonly attemptId: string;
  readonly verificationId: string;
  readonly confirmedAt: string;
  readonly isNewTrophyGrant: boolean;
  readonly isInitialLoad?: boolean;
  readonly isRepeatedAssessment?: boolean;
  readonly isScoreUpgrade?: boolean;
  readonly clientVerifiedOnly?: boolean;
}

export interface ResolvedTrophyCelebration {
  readonly celebrationKey: string;
  readonly eventId: string;
  readonly trophy: ShowcaseTrophyItem;
  readonly shouldAnimate: boolean;
  readonly announcementText: string;
}

export function buildDefaultCollectionMilestones(
  distinctPassedCount = 0
): readonly [CollectionMilestone, CollectionMilestone] {
  const safeCount = Number.isFinite(distinctPassedCount) && distinctPassedCount > 0
    ? Math.floor(distinctPassedCount)
    : 0;
  return [
    {
      id: 'milestone_10_distinct_assessments',
      label: 'Colección de 10 evaluaciones distintas aprobadas',
      threshold: 10,
      currentDistinctPassedCount: safeCount,
      unlocked: safeCount >= 10,
      incrementsTrophyCount: false,
    },
    {
      id: 'milestone_20_distinct_assessments',
      label: 'Colección de 20 evaluaciones distintas aprobadas',
      threshold: 20,
      currentDistinctPassedCount: safeCount,
      unlocked: safeCount >= 20,
      incrementsTrophyCount: false,
    },
  ];
}

export function readReducedMotionPreference(
  storage?: Pick<Storage, 'getItem'> | null
): boolean {
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
    if (!target) return false;
    return target.getItem(TROPHY_MOTION_PREF_KEY) === 'true';
  } catch {
    return false;
  }
}

export function writeReducedMotionPreference(
  reduced: boolean,
  storage?: Pick<Storage, 'setItem'> | null
): void {
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
    if (!target) return;
    target.setItem(TROPHY_MOTION_PREF_KEY, reduced ? 'true' : 'false');
    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
      window.dispatchEvent(new CustomEvent(TROPHY_MOTION_CHANGE_EVENT, { detail: { reduced } }));
    }
  } catch {
    // Ignorar errores de almacenamiento restringido
  }
}

export function buildTrophyCelebrationKey(userId: string, assessmentId: string): string {
  return `${userId.trim()}::${assessmentId.trim()}`;
}

export function readConsumedCelebrationKeys(
  storage?: Pick<Storage, 'getItem'> | null
): Set<string> {
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
    if (!target) return new Set();
    const raw = target.getItem(TROPHY_CELEBRATED_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((item): item is string => typeof item === 'string' && item.length > 0));
  } catch {
    return new Set();
  }
}

export function recordConsumedCelebrationKey(
  celebrationKey: string,
  storage?: Pick<Storage, 'getItem' | 'setItem'> | null
): Set<string> {
  const existing = readConsumedCelebrationKeys(storage);
  if (!celebrationKey.trim()) {
    return existing;
  }
  const next = new Set(existing);
  next.add(celebrationKey.trim());
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
    if (target) {
      target.setItem(TROPHY_CELEBRATED_STORAGE_KEY, JSON.stringify([...next].slice(-100)));
    }
  } catch {
    // Ignorar errores de almacenamiento restringido
  }
  return next;
}

/**
 * Resuelve de forma pura y estricta si debe mostrarse la celebración de trofeo nuevo.
 * Rechaza carga inicial, recarga, repeticiones, mejoras de nota, datos de cliente sin servidor
 * y eventos ya consumidos para el mismo par (usuario, evaluación).
 */
export function resolveSingleTrophyCelebration(params: {
  readonly viewModel: TrophyShowcaseViewModel;
  readonly confirmationEvent: TrustedNewTrophyConfirmationEvent | null | undefined;
  readonly consumedCelebrationKeys: ReadonlySet<string>;
  readonly dismissedEventIds?: ReadonlySet<string>;
  readonly isUserReducedMotion: boolean;
  readonly systemPrefersReducedMotion: boolean;
}): ResolvedTrophyCelebration | null {
  const {
    viewModel,
    confirmationEvent,
    consumedCelebrationKeys,
    dismissedEventIds,
    isUserReducedMotion,
    systemPrefersReducedMotion,
  } = params;

  if (viewModel.kind !== 'ready' || !viewModel.userId || !confirmationEvent) {
    return null;
  }

  if (
    confirmationEvent.sourceType !== 'server_graded_attempt' ||
    confirmationEvent.clientVerifiedOnly === true ||
    confirmationEvent.isNewTrophyGrant !== true ||
    confirmationEvent.isInitialLoad === true ||
    confirmationEvent.isRepeatedAssessment === true ||
    confirmationEvent.isScoreUpgrade === true
  ) {
    return null;
  }

  const eventId = confirmationEvent.eventId?.trim();
  const userId = confirmationEvent.userId?.trim();
  const assessmentId = confirmationEvent.assessmentId?.trim();
  const attemptId = confirmationEvent.attemptId?.trim();
  const verificationId = confirmationEvent.verificationId?.trim();

  if (!eventId || !userId || !assessmentId || !attemptId || !verificationId) {
    return null;
  }

  if (userId !== viewModel.userId) {
    return null;
  }

  if (dismissedEventIds?.has(eventId)) {
    return null;
  }

  const celebrationKey = buildTrophyCelebrationKey(userId, assessmentId);
  if (consumedCelebrationKeys.has(celebrationKey)) {
    return null;
  }

  const matchingTrophy = viewModel.activeTrophies.find(
    (item) =>
      item.assessmentId === assessmentId &&
      item.supportingAttemptId === attemptId &&
      item.supportingVerificationId === verificationId
  );

  if (!matchingTrophy) {
    return null;
  }

  const shouldAnimate = !isUserReducedMotion && !systemPrefersReducedMotion;

  return {
    celebrationKey,
    eventId,
    trophy: matchingTrophy,
    shouldAnimate,
    announcementText: `Reconocimiento confirmado: ${matchingTrophy.assessmentTitle}. Puedes cerrar este aviso o continuar.`,
  };
}

export function detectNewlyConfirmedTrophyIds(
  previousTrophies: readonly ShowcaseTrophyItem[],
  nextTrophies: readonly ShowcaseTrophyItem[],
  isInitialLoad: boolean
): string[] {
  if (isInitialLoad || nextTrophies.length === 0) {
    return [];
  }
  const previousIds = new Set(previousTrophies.map((t) => t.assessmentId));
  return nextTrophies
    .filter((t) => !previousIds.has(t.assessmentId))
    .map((t) => t.assessmentId);
}

export function shouldAnimateConfirmedTrophy(params: {
  readonly isUserReducedMotion: boolean;
  readonly systemPrefersReducedMotion: boolean;
  readonly newlyConfirmedAssessmentIds: readonly string[];
}): boolean {
  if (params.isUserReducedMotion || params.systemPrefersReducedMotion) {
    return false;
  }
  return params.newlyConfirmedAssessmentIds.length > 0;
}

export function formatShowcaseTrophyDate(isoDate: string): string {
  const parsed = Date.parse(isoDate);
  if (!Number.isFinite(parsed)) {
    return isoDate || 'Fecha no registrada';
  }
  return new Date(parsed).toLocaleDateString('es-CL', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function normalizeTrophySnapshot(params: {
  readonly userId: string | null;
  readonly snapshot: StoredUserTrophySnapshot | null;
  readonly status: TrophyServicePublicStatus | null;
}): TrophyShowcaseViewModel {
  const { userId, snapshot, status } = params;
  const dec01Pending = status ? !status.dec01VisualCategoriesDefined : true;

  if (!snapshot) {
    return {
      kind: 'ready',
      status,
      userId,
      activeTrophyCount: 0,
      distinctPassedAssessmentsCount: 0,
      activeTrophies: [],
      revokedTrophies: [],
      milestones: buildDefaultCollectionMilestones(0),
      dec01Pending,
      errorMessage: null,
      infoNotice: null,
    };
  }

  // Deduplicar defensivamente por assessmentId: 1 trofeo vigente por evaluación única aprobada
  const activeByAssessment = new Map<string, ShowcaseTrophyItem>();
  const revokedList: ShowcaseRevokedTrophyItem[] = [];

  for (const record of snapshot.trophies as readonly StoredUserTrophyRecordDoc[]) {
    if (record.status === 'active') {
      if (!activeByAssessment.has(record.assessmentId)) {
        activeByAssessment.set(record.assessmentId, {
          assessmentId: record.assessmentId,
          assessmentTitle: record.assessmentTitle || record.assessmentId,
          evaluatedAt: record.evaluatedAt,
          supportingAttemptId: record.supportingAttemptId ?? null,
          supportingVerificationId: record.supportingVerificationId ?? null,
          scale: record.scale,
          effectiveScore: record.effectiveScore,
          passingScore: record.passingScore,
          visualCategory: null,
          visualCategoryStatus: 'unassigned_pending_dec_01',
        });
      }
    } else if (record.status === 'revoked') {
      revokedList.push({
        assessmentId: record.assessmentId,
        assessmentTitle: record.assessmentTitle || record.assessmentId,
        lastRevocationReferenceId: record.lastRevocationReferenceId ?? null,
        updatedAt: record.updatedAt,
      });
    }
  }

  const activeTrophies = [...activeByAssessment.values()].sort((a, b) =>
    a.assessmentTitle.localeCompare(b.assessmentTitle, 'es')
  );
  const distinctPassedCount = activeTrophies.length;
  const rawMilestones = snapshot.summary?.collectionMilestones;
  const milestones: readonly [CollectionMilestone, CollectionMilestone] = rawMilestones?.length === 2
    ? [
        {
          ...rawMilestones[0],
          currentDistinctPassedCount: distinctPassedCount,
          unlocked: distinctPassedCount >= 10,
          incrementsTrophyCount: false,
        },
        {
          ...rawMilestones[1],
          currentDistinctPassedCount: distinctPassedCount,
          unlocked: distinctPassedCount >= 20,
          incrementsTrophyCount: false,
        },
      ]
    : buildDefaultCollectionMilestones(distinctPassedCount);

  return {
    kind: 'ready',
    status,
    userId,
    activeTrophyCount: distinctPassedCount,
    distinctPassedAssessmentsCount: distinctPassedCount,
    activeTrophies,
    revokedTrophies: revokedList,
    milestones,
    dec01Pending,
    errorMessage: null,
    infoNotice: null,
  };
}

export interface FetchTrophyShowcaseParams {
  readonly isGoogleSession: boolean;
  readonly isDemoSession?: boolean;
  readonly getIdToken?: () => Promise<string | null>;
  readonly fetchImpl?: typeof fetch;
  readonly baseUrl?: string;
}

export async function fetchTrophyShowcaseState(
  params: FetchTrophyShowcaseParams
): Promise<TrophyShowcaseViewModel> {
  const fetchFn = params.fetchImpl ?? globalThis.fetch;
  const baseUrl = params.baseUrl ?? '';

  if (typeof fetchFn !== 'function') {
    return {
      kind: 'error',
      status: null,
      userId: null,
      activeTrophyCount: 0,
      distinctPassedAssessmentsCount: 0,
      activeTrophies: [],
      revokedTrophies: [],
      milestones: buildDefaultCollectionMilestones(0),
      dec01Pending: true,
      errorMessage: 'No hay cliente de red disponible para consultar la vitrina de trofeos.',
      infoNotice: null,
    };
  }

  let statusData: TrophyServicePublicStatus;
  try {
    const statusRes = await fetchFn(`${baseUrl}/api/trophies/status`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!statusRes.ok) {
      return {
        kind: 'error',
        status: null,
        userId: null,
        activeTrophyCount: 0,
        distinctPassedAssessmentsCount: 0,
        activeTrophies: [],
        revokedTrophies: [],
        milestones: buildDefaultCollectionMilestones(0),
        dec01Pending: true,
        errorMessage: `No se pudo consultar el estado del servicio de trofeos (HTTP ${statusRes.status}).`,
        infoNotice: null,
      };
    }
    statusData = (await statusRes.json()) as TrophyServicePublicStatus;
  } catch {
    return {
      kind: 'error',
      status: null,
      userId: null,
      activeTrophyCount: 0,
      distinctPassedAssessmentsCount: 0,
      activeTrophies: [],
      revokedTrophies: [],
      milestones: buildDefaultCollectionMilestones(0),
      dec01Pending: true,
      errorMessage: 'No fue posible conectar con el servidor para cargar la vitrina oficial.',
      infoNotice: null,
    };
  }

  const dec01Pending = !statusData.dec01VisualCategoriesDefined;

  // Regla estricta: perfiles locales/demo/invitados jamás consultan ni reciben trofeos oficiales
  if (!params.isGoogleSession) {
    return {
      kind: params.isDemoSession ? 'demo_isolated' : 'unauthenticated',
      status: statusData,
      userId: null,
      activeTrophyCount: 0,
      distinctPassedAssessmentsCount: 0,
      activeTrophies: [],
      revokedTrophies: [],
      milestones: buildDefaultCollectionMilestones(0),
      dec01Pending,
      errorMessage: null,
      infoNotice: params.isDemoSession
        ? 'Los perfiles de demostración local no consultan ni mezclan registros oficiales con cuentas reales.'
        : 'Inicia sesión con tu cuenta verificada de Google para consultar tu vitrina personal.',
    };
  }

  if (!statusData.storageEnabled) {
    return {
      kind: 'server_disabled',
      status: statusData,
      userId: null,
      activeTrophyCount: 0,
      distinctPassedAssessmentsCount: 0,
      activeTrophies: [],
      revokedTrophies: [],
      milestones: buildDefaultCollectionMilestones(0),
      dec01Pending,
      errorMessage: null,
      infoNotice:
        statusData.disabledReasons[0] ??
        'El registro oficial de trofeos en servidor aún no está habilitado en este entorno.',
    };
  }

  let token: string | null = null;
  try {
    token = params.getIdToken ? await params.getIdToken() : null;
  } catch {
    token = null;
  }

  if (!token) {
    return {
      kind: 'unauthenticated',
      status: statusData,
      userId: null,
      activeTrophyCount: 0,
      distinctPassedAssessmentsCount: 0,
      activeTrophies: [],
      revokedTrophies: [],
      milestones: buildDefaultCollectionMilestones(0),
      dec01Pending,
      errorMessage: null,
      infoNotice: 'No se pudo obtener el token de sesión vigente. Vuelve a iniciar sesión con Google.',
    };
  }

  try {
    const meRes = await fetchFn(`${baseUrl}/api/trophies/me`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    if (meRes.status === 401) {
      return {
        kind: 'unauthenticated',
        status: statusData,
        userId: null,
        activeTrophyCount: 0,
        distinctPassedAssessmentsCount: 0,
        activeTrophies: [],
        revokedTrophies: [],
        milestones: buildDefaultCollectionMilestones(0),
        dec01Pending,
        errorMessage: null,
        infoNotice: 'Tu sesión verificada expiró o requiere renovación para consultar tu vitrina.',
      };
    }

    if (meRes.status === 503) {
      const payload = (await meRes.json().catch(() => ({}))) as { error?: string; message?: string };
      if (payload.error === 'STORAGE_NOT_CONFIGURED' || payload.error === 'AUTH_NOT_CONFIGURED') {
        return {
          kind: 'server_disabled',
          status: statusData,
          userId: null,
          activeTrophyCount: 0,
          distinctPassedAssessmentsCount: 0,
          activeTrophies: [],
          revokedTrophies: [],
          milestones: buildDefaultCollectionMilestones(0),
          dec01Pending,
          errorMessage: null,
          infoNotice:
            payload.message ??
            'El almacenamiento oficial de trofeos no está configurado en el servidor.',
        };
      }
    }

    if (!meRes.ok) {
      const errBody = (await meRes.json().catch(() => ({}))) as { message?: string };
      return {
        kind: 'error',
        status: statusData,
        userId: null,
        activeTrophyCount: 0,
        distinctPassedAssessmentsCount: 0,
        activeTrophies: [],
        revokedTrophies: [],
        milestones: buildDefaultCollectionMilestones(0),
        dec01Pending,
        errorMessage:
          errBody.message ?? `No fue posible cargar tus trofeos oficiales (HTTP ${meRes.status}).`,
        infoNotice: null,
      };
    }

    const body = (await meRes.json()) as {
      userId?: string;
      trophySummary?: StoredUserTrophySnapshot | null;
    };

    return normalizeTrophySnapshot({
      userId: body.userId ?? null,
      snapshot: body.trophySummary ?? null,
      status: statusData,
    });
  } catch {
    return {
      kind: 'error',
      status: statusData,
      userId: null,
      activeTrophyCount: 0,
      distinctPassedAssessmentsCount: 0,
      activeTrophies: [],
      revokedTrophies: [],
      milestones: buildDefaultCollectionMilestones(0),
      dec01Pending,
      errorMessage: 'Ocurrió un error de conexión al consultar tu vitrina oficial.',
      infoNotice: null,
    };
  }
}

export type ReinforcementModuleSource = 'AssessmentsHub' | 'StudentAcademy' | 'CasesSimulator';

export type ReviewDestinationId =
  | 'lessons_bpd'
  | 'student_lessons'
  | 'student_flashcards'
  | 'student_glossary'
  | 'clinical_cases'
  | 'clinical_tools';

export interface ReinforcementReviewLink {
  readonly destinationId: ReviewDestinationId;
  readonly label: string;
  readonly description: string;
}

export interface AcademicReinforcementInput {
  readonly sourceModule: ReinforcementModuleSource;
  readonly assessmentTitle: string;
  readonly isFinished: boolean;
  readonly score: number;
}

export interface AcademicReinforcementModel {
  readonly shouldShow: boolean;
  readonly message: string;
  readonly supportingText: string;
  readonly assessmentTitle: string;
  readonly scoreDisplay: string;
  readonly passingReferenceDisplay: string;
  readonly reviewLinks: readonly ReinforcementReviewLink[];
  readonly grantsTrophy: false;
  readonly savesFailureRecognition: false;
}

export function buildAcademicReinforcementModel(
  input: AcademicReinforcementInput
): AcademicReinforcementModel {
  if (input.sourceModule === 'StudentAcademy') {
    const passed = input.score >= 4.0;
    return {
      shouldShow: input.isFinished && !passed,
      message: ACADEMIC_REINFORCEMENT_MESSAGE,
      supportingText:
        'Tu resultado queda disponible para tu estudio autónomo. Repasa las asignaturas de la malla, tarjetas de estudio y glosario antes de volver a rendir el simulacro.',
      assessmentTitle: input.assessmentTitle,
      scoreDisplay: `Nota ${input.score.toFixed(1)}`,
      passingReferenceDisplay: 'Referencia de aprobación: Nota 4.0 (60%)',
      reviewLinks: [
        {
          destinationId: 'student_lessons',
          label: 'Repasar Malla de Asignaturas',
          description: 'Revisa farmacología, cálculo posológico, seguridad LASA y legislación.',
        },
        {
          destinationId: 'student_flashcards',
          label: 'Practicar con Tarjetas',
          description: 'Refuerza conceptos clave del D.S. 466 y farmacología TENS.',
        },
        {
          destinationId: 'student_glossary',
          label: 'Consultar Glosario Técnico',
          description: 'Verifica definiciones y abreviaturas clínicas.',
        },
      ],
      grantsTrophy: false,
      savesFailureRecognition: false,
    };
  }

  if (input.sourceModule === 'CasesSimulator') {
    const passed = input.score >= 70;
    return {
      shouldShow: input.isFinished && !passed,
      message: ACADEMIC_REINFORCEMENT_MESSAGE,
      supportingText:
        'Revisa el riesgo farmacoterapéutico detectado y fortalece tu criterio en los módulos de respaldo antes de repetir el caso.',
      assessmentTitle: input.assessmentTitle,
      scoreDisplay: `${Math.round(input.score)}% (${Math.round(input.score)} / 100)`,
      passingReferenceDisplay: 'Referencia de logro en simulador: 70%',
      reviewLinks: [
        {
          destinationId: 'lessons_bpd',
          label: 'Repasar Lecciones BPD',
          description: 'Buenas prácticas de dispensación, cadena de frío y seguridad.',
        },
        {
          destinationId: 'student_lessons',
          label: 'Ir a Zona Estudiantes',
          description: 'Módulos teóricos y posología aplicada.',
        },
        {
          destinationId: 'clinical_tools',
          label: 'Ver Herramientas y Glosario ISP',
          description: 'Consulta fichas técnicas y normativa de referencia.',
        },
      ],
      grantsTrophy: false,
      savesFailureRecognition: false,
    };
  }

  // AssessmentsHub (>= 75%)
  const passed = input.score >= 75;
  return {
    shouldShow: input.isFinished && !passed,
    message: ACADEMIC_REINFORCEMENT_MESSAGE,
    supportingText:
      'Revisa la fundamentación detallada pregunta por pregunta más abajo y refuerza los módulos de estudio antes de repetir el simulacro.',
    assessmentTitle: input.assessmentTitle,
    scoreDisplay: `${Math.round(input.score)}%`,
    passingReferenceDisplay: 'Referencia formativa de aprobación: 75%',
    reviewLinks: [
      {
        destinationId: 'lessons_bpd',
        label: 'Repasar Lecciones BPD',
        description: 'Módulos de dispensación, fármacos críticos y normativa D.S. 466.',
      },
      {
        destinationId: 'student_lessons',
        label: 'Estudiar Malla TENS',
        description: 'Contenidos curriculares, posología, toxidromes y legislación.',
      },
      {
        destinationId: 'clinical_cases',
        label: 'Practicar Casos Clínicos',
        description: 'Entrena decisiones de mostrador paso a paso.',
      },
    ],
    grantsTrophy: false,
    savesFailureRecognition: false,
  };
}
