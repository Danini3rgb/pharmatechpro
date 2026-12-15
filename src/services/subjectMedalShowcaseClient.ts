import type { SubjectCatalogEntry, SubjectMedalStatus } from '../types/subjectMedals.ts';
import { PHARMATECH_SUBJECT_CATALOG } from './subjectMedalCatalog.ts';
import type { SubjectMedalServicePublicStatus } from '../server/subjectMedals/subjectMedalService.ts';
import type {
  StoredUserSubjectMedalRecordDoc,
  StoredUserSubjectMedalSnapshot,
} from '../server/subjectMedals/subjectMedalStore.ts';
import {
  TROPHY_MOTION_CHANGE_EVENT,
  readReducedMotionPreference,
  writeReducedMotionPreference,
} from './trophyShowcaseClient.ts';

export const SUBJECT_MEDAL_CELEBRATED_STORAGE_KEY =
  'pharmatech_subject_medal_celebrations_seen_v1';

/**
 * Punto de conexión pendiente para recibir eventos confiables de nueva medalla
 * por asignatura aprobada emitidos exclusivamente por el servidor.
 * En producción actual permanece deshabilitado hasta contar con fuente verificada.
 */
export const PENDING_SUBJECT_MEDAL_UNLOCK_EVENT_CONTRACT = {
  endpoint: 'POST /api/subject-medals/approvals',
  requiredSourceType: 'server_verified_subject_approval',
  currentProductionState: 'disabled_static_showcase',
} as const;

export type SubjectMedalShowcaseStateKind =
  | 'loading'
  | 'unauthenticated'
  | 'demo_isolated'
  | 'server_disabled'
  | 'error'
  | 'ready';

export interface ShowcaseSubjectMedalItem {
  readonly subjectId: string;
  readonly courseLessonId: string;
  readonly subjectCode: string;
  readonly subjectTitle: string;
  readonly evaluatedAt: string;
  readonly status: SubjectMedalStatus;
  readonly supportingApprovalReferenceId: string | null;
  readonly supportingVerificationId: string | null;
  readonly effectiveScore: number | null;
  readonly passingScore: number | null;
}

export interface ShowcaseRevokedSubjectMedalItem {
  readonly subjectId: string;
  readonly subjectCode: string;
  readonly subjectTitle: string;
  readonly lastRevocationReferenceId: string | null;
  readonly updatedAt: string;
}

export interface SubjectMedalShowcaseViewModel {
  readonly kind: SubjectMedalShowcaseStateKind;
  readonly status: SubjectMedalServicePublicStatus | null;
  readonly userId: string | null;
  readonly activeSubjectMedalCount: number;
  readonly approvedSubjectIds: readonly string[];
  readonly activeMedals: readonly ShowcaseSubjectMedalItem[];
  readonly revokedMedals: readonly ShowcaseRevokedSubjectMedalItem[];
  readonly catalogSubjects: readonly SubjectCatalogEntry[];
  readonly errorMessage: string | null;
  readonly infoNotice: string | null;
}

export interface TrustedNewSubjectMedalConfirmationEvent {
  readonly sourceType: 'server_verified_subject_approval';
  readonly eventId: string;
  readonly userId: string;
  readonly subjectId: string;
  readonly approvalReferenceId: string;
  readonly verificationId: string;
  readonly confirmedAt: string;
  readonly isNewMedalGrant: boolean;
  readonly isInitialLoad?: boolean;
  readonly isRetryOrUpgrade?: boolean;
  readonly clientVerifiedOnly?: boolean;
}

export interface ResolvedSubjectMedalCelebration {
  readonly celebrationKey: string;
  readonly eventId: string;
  readonly medal: ShowcaseSubjectMedalItem;
  readonly shouldAnimate: boolean;
  readonly announcementText: string;
}

export {
  TROPHY_MOTION_CHANGE_EVENT,
  readReducedMotionPreference,
  writeReducedMotionPreference,
};

export function buildSubjectMedalCelebrationKey(userId: string, subjectId: string): string {
  return `${userId.trim()}::${subjectId.trim()}`;
}

export function readConsumedSubjectMedalCelebrationKeys(
  storage?: Pick<Storage, 'getItem'> | null
): Set<string> {
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
    if (!target) return new Set();
    const raw = target.getItem(SUBJECT_MEDAL_CELEBRATED_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((item): item is string => typeof item === 'string' && item.length > 0));
  } catch {
    return new Set();
  }
}

export function recordConsumedSubjectMedalCelebrationKey(
  celebrationKey: string,
  storage?: Pick<Storage, 'getItem' | 'setItem'> | null
): Set<string> {
  const existing = readConsumedSubjectMedalCelebrationKeys(storage);
  if (!celebrationKey.trim()) {
    return existing;
  }
  const next = new Set(existing);
  next.add(celebrationKey.trim());
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
    if (target) {
      target.setItem(SUBJECT_MEDAL_CELEBRATED_STORAGE_KEY, JSON.stringify([...next].slice(-100)));
    }
  } catch {
    // Ignorar errores de almacenamiento restringido
  }
  return next;
}

/**
 * Resuelve de forma pura y estricta si debe celebrarse una medalla nueva por asignatura aprobada.
 * Rechaza carga inicial, recarga, reintentos/mejoras, datos locales sin servidor y eventos ya consumidos.
 */
export function resolveSingleSubjectMedalCelebration(params: {
  readonly viewModel: SubjectMedalShowcaseViewModel;
  readonly confirmationEvent: TrustedNewSubjectMedalConfirmationEvent | null | undefined;
  readonly consumedCelebrationKeys: ReadonlySet<string>;
  readonly dismissedEventIds?: ReadonlySet<string>;
  readonly isUserReducedMotion: boolean;
  readonly systemPrefersReducedMotion: boolean;
}): ResolvedSubjectMedalCelebration | null {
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
    confirmationEvent.sourceType !== 'server_verified_subject_approval' ||
    confirmationEvent.clientVerifiedOnly === true ||
    confirmationEvent.isNewMedalGrant !== true ||
    confirmationEvent.isInitialLoad === true ||
    confirmationEvent.isRetryOrUpgrade === true
  ) {
    return null;
  }

  const eventId = confirmationEvent.eventId?.trim();
  const userId = confirmationEvent.userId?.trim();
  const subjectId = confirmationEvent.subjectId?.trim();
  const approvalReferenceId = confirmationEvent.approvalReferenceId?.trim();
  const verificationId = confirmationEvent.verificationId?.trim();

  if (!eventId || !userId || !subjectId || !approvalReferenceId || !verificationId) {
    return null;
  }

  if (userId !== viewModel.userId) {
    return null;
  }

  if (dismissedEventIds?.has(eventId)) {
    return null;
  }

  const celebrationKey = buildSubjectMedalCelebrationKey(userId, subjectId);
  if (consumedCelebrationKeys.has(celebrationKey)) {
    return null;
  }

  const matchingMedal = viewModel.activeMedals.find(
    (item) =>
      item.subjectId === subjectId &&
      item.supportingApprovalReferenceId === approvalReferenceId &&
      item.supportingVerificationId === verificationId
  );

  if (!matchingMedal) {
    return null;
  }

  const shouldAnimate = !isUserReducedMotion && !systemPrefersReducedMotion;

  return {
    celebrationKey,
    eventId,
    medal: matchingMedal,
    shouldAnimate,
    announcementText: `Medalla de asignatura confirmada: ${matchingMedal.subjectCode} - ${matchingMedal.subjectTitle}.`,
  };
}

export function formatShowcaseSubjectMedalDate(isoDate: string): string {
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

export function normalizeSubjectMedalSnapshot(params: {
  readonly userId: string | null;
  readonly snapshot: StoredUserSubjectMedalSnapshot | null;
  readonly status: SubjectMedalServicePublicStatus | null;
  readonly catalog?: readonly SubjectCatalogEntry[];
}): SubjectMedalShowcaseViewModel {
  const { userId, snapshot, status, catalog } = params;
  const catalogSubjects = catalog && catalog.length > 0 ? catalog : PHARMATECH_SUBJECT_CATALOG;

  if (!snapshot) {
    return {
      kind: 'ready',
      status,
      userId,
      activeSubjectMedalCount: 0,
      approvedSubjectIds: [],
      activeMedals: [],
      revokedMedals: [],
      catalogSubjects,
      errorMessage: null,
      infoNotice: null,
    };
  }

  const activeBySubject = new Map<string, ShowcaseSubjectMedalItem>();
  const revokedList: ShowcaseRevokedSubjectMedalItem[] = [];

  for (const record of snapshot.medals as readonly StoredUserSubjectMedalRecordDoc[]) {
    if (record.status === 'approved') {
      if (!activeBySubject.has(record.subjectId)) {
        activeBySubject.set(record.subjectId, {
          subjectId: record.subjectId,
          courseLessonId: record.courseLessonId,
          subjectCode: record.subjectCode || record.subjectId,
          subjectTitle: record.subjectTitle || record.subjectId,
          evaluatedAt: record.evaluatedAt,
          status: 'approved',
          supportingApprovalReferenceId: record.supportingApprovalReferenceId ?? null,
          supportingVerificationId: record.supportingVerificationId ?? null,
          effectiveScore: record.effectiveScore ?? null,
          passingScore: record.passingScore ?? null,
        });
      }
    } else if (record.status === 'revoked') {
      revokedList.push({
        subjectId: record.subjectId,
        subjectCode: record.subjectCode || record.subjectId,
        subjectTitle: record.subjectTitle || record.subjectId,
        lastRevocationReferenceId: record.lastRevocationReferenceId ?? null,
        updatedAt: record.updatedAt,
      });
    }
  }

  const activeMedals = [...activeBySubject.values()].sort((a, b) =>
    a.subjectCode.localeCompare(b.subjectCode, 'es')
  );

  return {
    kind: 'ready',
    status,
    userId,
    activeSubjectMedalCount: activeMedals.length,
    approvedSubjectIds: activeMedals.map((m) => m.subjectId),
    activeMedals,
    revokedMedals: revokedList,
    catalogSubjects,
    errorMessage: null,
    infoNotice: null,
  };
}

export interface FetchSubjectMedalShowcaseParams {
  readonly isGoogleSession: boolean;
  readonly isDemoSession?: boolean;
  readonly getIdToken?: () => Promise<string | null>;
  readonly fetchImpl?: typeof fetch;
  readonly baseUrl?: string;
}

export async function fetchSubjectMedalShowcaseState(
  params: FetchSubjectMedalShowcaseParams
): Promise<SubjectMedalShowcaseViewModel> {
  const fetchFn = params.fetchImpl ?? globalThis.fetch;
  const baseUrl = params.baseUrl ?? '';
  const catalogSubjects = PHARMATECH_SUBJECT_CATALOG;

  if (typeof fetchFn !== 'function') {
    return {
      kind: 'error',
      status: null,
      userId: null,
      activeSubjectMedalCount: 0,
      approvedSubjectIds: [],
      activeMedals: [],
      revokedMedals: [],
      catalogSubjects,
      errorMessage: 'No hay cliente de red disponible para consultar las medallas por asignatura.',
      infoNotice: null,
    };
  }

  let statusData: SubjectMedalServicePublicStatus;
  try {
    const statusRes = await fetchFn(`${baseUrl}/api/subject-medals/status`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!statusRes.ok) {
      return {
        kind: 'error',
        status: null,
        userId: null,
        activeSubjectMedalCount: 0,
        approvedSubjectIds: [],
        activeMedals: [],
        revokedMedals: [],
        catalogSubjects,
        errorMessage: `No se pudo consultar el servicio de medallas de asignaturas (HTTP ${statusRes.status}).`,
        infoNotice: null,
      };
    }
    statusData = (await statusRes.json()) as SubjectMedalServicePublicStatus;
  } catch {
    return {
      kind: 'error',
      status: null,
      userId: null,
      activeSubjectMedalCount: 0,
      approvedSubjectIds: [],
      activeMedals: [],
      revokedMedals: [],
      catalogSubjects,
      errorMessage: 'No fue posible conectar con el servidor para cargar tus medallas por asignatura.',
      infoNotice: null,
    };
  }

  // Aislamiento estricto: perfiles locales/demo o sin sesión Google jamás consultan registros oficiales
  if (!params.isGoogleSession) {
    return {
      kind: params.isDemoSession ? 'demo_isolated' : 'unauthenticated',
      status: statusData,
      userId: null,
      activeSubjectMedalCount: 0,
      approvedSubjectIds: [],
      activeMedals: [],
      revokedMedals: [],
      catalogSubjects,
      errorMessage: null,
      infoNotice: params.isDemoSession
        ? 'Los perfiles de demostración local están aislados y no acreditan ni consultan medallas oficiales por asignatura.'
        : 'Inicia sesión con tu cuenta verificada de Google para consultar tus medallas por asignatura aprobada.',
    };
  }

  if (!statusData.storageEnabled) {
    return {
      kind: 'server_disabled',
      status: statusData,
      userId: null,
      activeSubjectMedalCount: 0,
      approvedSubjectIds: [],
      activeMedals: [],
      revokedMedals: [],
      catalogSubjects,
      errorMessage: null,
      infoNotice:
        statusData.disabledReasons[0] ??
        'El servicio oficial de medallas por asignatura aprobada aún no está habilitado en este entorno.',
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
      activeSubjectMedalCount: 0,
      approvedSubjectIds: [],
      activeMedals: [],
      revokedMedals: [],
      catalogSubjects,
      errorMessage: null,
      infoNotice: 'No se pudo obtener el token vigente de sesión Google para consultar tus medallas.',
    };
  }

  try {
    const meRes = await fetchFn(`${baseUrl}/api/subject-medals/me`, {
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
        activeSubjectMedalCount: 0,
        approvedSubjectIds: [],
        activeMedals: [],
        revokedMedals: [],
        catalogSubjects,
        errorMessage: null,
        infoNotice: 'Tu sesión verificada expiró o requiere renovación para consultar tus medallas.',
      };
    }

    if (meRes.status === 503) {
      const payload = (await meRes.json().catch(() => ({}))) as { error?: string; message?: string };
      if (payload.error === 'STORAGE_NOT_CONFIGURED' || payload.error === 'AUTH_NOT_CONFIGURED') {
        return {
          kind: 'server_disabled',
          status: statusData,
          userId: null,
          activeSubjectMedalCount: 0,
          approvedSubjectIds: [],
          activeMedals: [],
          revokedMedals: [],
          catalogSubjects,
          errorMessage: null,
          infoNotice:
            payload.message ??
            'El almacenamiento de medallas por asignatura aún no está configurado en el servidor.',
        };
      }
    }

    if (!meRes.ok) {
      const errBody = (await meRes.json().catch(() => ({}))) as { message?: string };
      return {
        kind: 'error',
        status: statusData,
        userId: null,
        activeSubjectMedalCount: 0,
        approvedSubjectIds: [],
        activeMedals: [],
        revokedMedals: [],
        catalogSubjects,
        errorMessage:
          errBody.message ??
          `No fue posible cargar tus medallas por asignatura (HTTP ${meRes.status}).`,
        infoNotice: null,
      };
    }

    const body = (await meRes.json()) as {
      userId?: string;
      subjectMedalSummary?: StoredUserSubjectMedalSnapshot | null;
    };

    return normalizeSubjectMedalSnapshot({
      userId: body.userId ?? null,
      snapshot: body.subjectMedalSummary ?? null,
      status: statusData,
      catalog: catalogSubjects,
    });
  } catch {
    return {
      kind: 'error',
      status: statusData,
      userId: null,
      activeSubjectMedalCount: 0,
      approvedSubjectIds: [],
      activeMedals: [],
      revokedMedals: [],
      catalogSubjects,
      errorMessage: 'Ocurrió un error de conexión al consultar tus medallas por asignatura.',
      infoNotice: null,
    };
  }
}
