import type {
  CompetencyBadgeCatalogEntry,
  CompetencyBadgeCatalogProvenance,
  CompetencyBadgeStatus,
} from '../types/competencyBadges.ts';
import {
  COMPETENCY_BADGE_CATALOG_PROVENANCE,
  PHARMATECH_COMPETENCY_BADGE_CATALOG,
} from './competencyBadgeCatalog.ts';
import type { CompetencyBadgeServicePublicStatus } from '../server/competencyBadges/competencyBadgeService.ts';
import type {
  StoredUserCompetencyBadgeRecordDoc,
  StoredUserCompetencyBadgeSnapshot,
} from '../server/competencyBadges/competencyBadgeStore.ts';
import {
  TROPHY_MOTION_CHANGE_EVENT,
  readReducedMotionPreference,
  writeReducedMotionPreference,
} from './trophyShowcaseClient.ts';

export const COMPETENCY_BADGE_CELEBRATED_STORAGE_KEY =
  'pharmatech_competency_badge_celebrations_seen_v1';

/**
 * Contrato de evento confiable para insignias de competencias emitido exclusivamente
 * por servidor tras verificar evidencia competencial real (`server_verified_competency_evidence`).
 */
export const PENDING_COMPETENCY_BADGE_UNLOCK_EVENT_CONTRACT = {
  endpoint: 'POST /api/competency-badges/evidences',
  requiredSourceType: 'server_verified_competency_evidence',
  currentProductionState: 'disabled_static_showcase',
} as const;

export type CompetencyBadgeShowcaseStateKind =
  | 'loading'
  | 'unauthenticated'
  | 'demo_isolated'
  | 'server_disabled'
  | 'error'
  | 'ready';

export interface ShowcaseCompetencyBadgeItem {
  readonly badgeId: string;
  readonly title: string;
  readonly competencyDomain: string;
  readonly conditionVersion: string;
  readonly evaluatedAt: string;
  readonly status: CompetencyBadgeStatus;
  readonly supportingEvidenceId: string | null;
  readonly supportingSourceRef: string | null;
  readonly supportingVerificationId: string | null;
  readonly evidenceKind: string | null;
  readonly effectiveScore: number | null;
  readonly passingScore: number | null;
}

export interface ShowcaseRevokedCompetencyBadgeItem {
  readonly badgeId: string;
  readonly title: string;
  readonly competencyDomain: string;
  readonly conditionVersion: string;
  readonly lastRevocationReferenceId: string | null;
  readonly updatedAt: string;
}

export interface CompetencyBadgeShowcaseViewModel {
  readonly kind: CompetencyBadgeShowcaseStateKind;
  readonly status: CompetencyBadgeServicePublicStatus | null;
  readonly provenance: CompetencyBadgeCatalogProvenance;
  readonly userId: string | null;
  readonly activeCompetencyBadgeCount: number;
  readonly awardedBadgeIds: readonly string[];
  readonly activeBadges: readonly ShowcaseCompetencyBadgeItem[];
  readonly revokedBadges: readonly ShowcaseRevokedCompetencyBadgeItem[];
  readonly catalogEntries: readonly CompetencyBadgeCatalogEntry[];
  readonly errorMessage: string | null;
  readonly infoNotice: string | null;
}

export interface TrustedNewCompetencyBadgeConfirmationEvent {
  readonly sourceType: 'server_verified_competency_evidence';
  readonly eventId: string;
  readonly userId: string;
  readonly badgeId: string;
  readonly conditionVersion: string;
  readonly evidenceId: string;
  readonly sourceRef: string;
  readonly verificationId: string;
  readonly confirmedAt: string;
  readonly isNewBadgeGrant: boolean;
  readonly isInitialLoad?: boolean;
  readonly isDuplicateOrImprovement?: boolean;
  readonly clientVerifiedOnly?: boolean;
}

export interface ResolvedCompetencyBadgeCelebration {
  readonly celebrationKey: string;
  readonly eventId: string;
  readonly badge: ShowcaseCompetencyBadgeItem;
  readonly shouldAnimate: boolean;
  readonly announcementText: string;
}

export {
  TROPHY_MOTION_CHANGE_EVENT,
  readReducedMotionPreference,
  writeReducedMotionPreference,
};

export function buildCompetencyBadgeCelebrationKey(
  userId: string,
  badgeId: string
): string {
  return `${userId.trim()}::${badgeId.trim()}`;
}

export function readConsumedCompetencyBadgeCelebrationKeys(
  storage?: Pick<Storage, 'getItem'> | null
): Set<string> {
  try {
    const target =
      storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
    if (!target) return new Set();
    const raw = target.getItem(COMPETENCY_BADGE_CELEBRATED_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(
      parsed.filter((item): item is string => typeof item === 'string' && item.length > 0)
    );
  } catch {
    return new Set();
  }
}

export function recordConsumedCompetencyBadgeCelebrationKey(
  celebrationKey: string,
  storage?: Pick<Storage, 'getItem' | 'setItem'> | null
): Set<string> {
  const existing = readConsumedCompetencyBadgeCelebrationKeys(storage);
  if (!celebrationKey.trim()) {
    return existing;
  }
  const next = new Set(existing);
  next.add(celebrationKey.trim());
  try {
    const target =
      storage ?? (typeof window !== 'undefined' ? window.localStorage : null);
    if (target) {
      target.setItem(
        COMPETENCY_BADGE_CELEBRATED_STORAGE_KEY,
        JSON.stringify([...next].slice(-100))
      );
    }
  } catch {
    // Ignorar errores de almacenamiento restringido
  }
  return next;
}

/**
 * Resuelve de forma pura si debe celebrarse una insignia nueva de competencia.
 * Bloquea carga inicial, recargas, duplicados, mejoras y fuentes no confiables.
 */
export function resolveSingleCompetencyBadgeCelebration(params: {
  readonly viewModel: CompetencyBadgeShowcaseViewModel;
  readonly confirmationEvent:
    | TrustedNewCompetencyBadgeConfirmationEvent
    | null
    | undefined;
  readonly consumedCelebrationKeys: ReadonlySet<string>;
  readonly dismissedEventIds?: ReadonlySet<string>;
  readonly isUserReducedMotion: boolean;
  readonly systemPrefersReducedMotion: boolean;
}): ResolvedCompetencyBadgeCelebration | null {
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
    confirmationEvent.sourceType !== 'server_verified_competency_evidence' ||
    confirmationEvent.clientVerifiedOnly === true ||
    confirmationEvent.isNewBadgeGrant !== true ||
    confirmationEvent.isInitialLoad === true ||
    confirmationEvent.isDuplicateOrImprovement === true
  ) {
    return null;
  }

  const eventId = confirmationEvent.eventId?.trim();
  const userId = confirmationEvent.userId?.trim();
  const badgeId = confirmationEvent.badgeId?.trim();
  const evidenceId = confirmationEvent.evidenceId?.trim();
  const verificationId = confirmationEvent.verificationId?.trim();

  if (!eventId || !userId || !badgeId || !evidenceId || !verificationId) {
    return null;
  }

  if (userId !== viewModel.userId) {
    return null;
  }

  if (dismissedEventIds?.has(eventId)) {
    return null;
  }

  const celebrationKey = buildCompetencyBadgeCelebrationKey(userId, badgeId);
  if (consumedCelebrationKeys.has(celebrationKey)) {
    return null;
  }

  const matchingBadge = viewModel.activeBadges.find(
    (item) =>
      item.badgeId === badgeId &&
      item.supportingEvidenceId === evidenceId &&
      item.supportingVerificationId === verificationId
  );

  if (!matchingBadge) {
    return null;
  }

  const shouldAnimate = !isUserReducedMotion && !systemPrefersReducedMotion;

  return {
    celebrationKey,
    eventId,
    badge: matchingBadge,
    shouldAnimate,
    announcementText: `Insignia de competencia confirmada: ${matchingBadge.title} (${matchingBadge.competencyDomain}).`,
  };
}

export function formatShowcaseCompetencyBadgeDate(isoDate: string): string {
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

export function normalizeCompetencyBadgeSnapshot(params: {
  readonly userId: string | null;
  readonly snapshot: StoredUserCompetencyBadgeSnapshot | null;
  readonly status: CompetencyBadgeServicePublicStatus | null;
  readonly catalog?: readonly CompetencyBadgeCatalogEntry[];
}): CompetencyBadgeShowcaseViewModel {
  const { userId, snapshot, status, catalog } = params;
  const catalogEntries =
    catalog && catalog.length > 0 ? catalog : PHARMATECH_COMPETENCY_BADGE_CATALOG;

  if (!snapshot) {
    return {
      kind: 'ready',
      status,
      provenance: status?.provenance ?? COMPETENCY_BADGE_CATALOG_PROVENANCE,
      userId,
      activeCompetencyBadgeCount: 0,
      awardedBadgeIds: [],
      activeBadges: [],
      revokedBadges: [],
      catalogEntries,
      errorMessage: null,
      infoNotice: null,
    };
  }

  const activeByBadgeId = new Map<string, ShowcaseCompetencyBadgeItem>();
  const revokedList: ShowcaseRevokedCompetencyBadgeItem[] = [];

  for (const record of snapshot.badges as readonly StoredUserCompetencyBadgeRecordDoc[]) {
    if (record.status === 'active') {
      if (!activeByBadgeId.has(record.badgeId)) {
        activeByBadgeId.set(record.badgeId, {
          badgeId: record.badgeId,
          title: record.title || record.badgeId,
          competencyDomain: record.competencyDomain,
          conditionVersion: record.conditionVersion,
          evaluatedAt: record.evaluatedAt,
          status: 'active',
          supportingEvidenceId: record.supportingEvidenceId ?? null,
          supportingSourceRef: record.supportingSourceRef ?? null,
          supportingVerificationId: record.supportingVerificationId ?? null,
          evidenceKind: record.evidenceKind ?? null,
          effectiveScore: record.effectiveScore ?? null,
          passingScore: record.passingScore ?? null,
        });
      }
    } else if (record.status === 'revoked') {
      revokedList.push({
        badgeId: record.badgeId,
        title: record.title || record.badgeId,
        competencyDomain: record.competencyDomain,
        conditionVersion: record.conditionVersion,
        lastRevocationReferenceId: record.lastRevocationReferenceId ?? null,
        updatedAt: record.updatedAt,
      });
    }
  }

  const activeBadges = [...activeByBadgeId.values()].sort((a, b) =>
    a.badgeId.localeCompare(b.badgeId)
  );

  return {
    kind: 'ready',
    status,
    provenance: status?.provenance ?? COMPETENCY_BADGE_CATALOG_PROVENANCE,
    userId,
    activeCompetencyBadgeCount: activeBadges.length,
    awardedBadgeIds: activeBadges.map((b) => b.badgeId),
    activeBadges,
    revokedBadges: revokedList,
    catalogEntries,
    errorMessage: null,
    infoNotice: null,
  };
}

export interface FetchCompetencyBadgeShowcaseParams {
  readonly isGoogleSession: boolean;
  readonly isDemoSession?: boolean;
  readonly getIdToken?: () => Promise<string | null>;
  readonly fetchImpl?: typeof fetch;
  readonly baseUrl?: string;
}

export async function fetchCompetencyBadgeShowcaseState(
  params: FetchCompetencyBadgeShowcaseParams
): Promise<CompetencyBadgeShowcaseViewModel> {
  const fetchFn = params.fetchImpl ?? globalThis.fetch;
  const baseUrl = params.baseUrl ?? '';
  const catalogEntries = PHARMATECH_COMPETENCY_BADGE_CATALOG;

  if (typeof fetchFn !== 'function') {
    return {
      kind: 'error',
      status: null,
      provenance: COMPETENCY_BADGE_CATALOG_PROVENANCE,
      userId: null,
      activeCompetencyBadgeCount: 0,
      awardedBadgeIds: [],
      activeBadges: [],
      revokedBadges: [],
      catalogEntries,
      errorMessage:
        'No hay cliente de red disponible para consultar las insignias de competencias.',
      infoNotice: null,
    };
  }

  let statusData: CompetencyBadgeServicePublicStatus;
  try {
    const statusRes = await fetchFn(`${baseUrl}/api/competency-badges/status`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!statusRes.ok) {
      return {
        kind: 'error',
        status: null,
        provenance: COMPETENCY_BADGE_CATALOG_PROVENANCE,
        userId: null,
        activeCompetencyBadgeCount: 0,
        awardedBadgeIds: [],
        activeBadges: [],
        revokedBadges: [],
        catalogEntries,
        errorMessage: `No se pudo consultar el servicio de insignias de competencias (HTTP ${statusRes.status}).`,
        infoNotice: null,
      };
    }
    statusData = (await statusRes.json()) as CompetencyBadgeServicePublicStatus;
  } catch {
    return {
      kind: 'error',
      status: null,
      provenance: COMPETENCY_BADGE_CATALOG_PROVENANCE,
      userId: null,
      activeCompetencyBadgeCount: 0,
      awardedBadgeIds: [],
      activeBadges: [],
      revokedBadges: [],
      catalogEntries,
      errorMessage:
        'No fue posible conectar con el servidor para cargar tus insignias de competencias.',
      infoNotice: null,
    };
  }

  if (!params.isGoogleSession) {
    return {
      kind: params.isDemoSession ? 'demo_isolated' : 'unauthenticated',
      status: statusData,
      provenance: statusData.provenance ?? COMPETENCY_BADGE_CATALOG_PROVENANCE,
      userId: null,
      activeCompetencyBadgeCount: 0,
      awardedBadgeIds: [],
      activeBadges: [],
      revokedBadges: [],
      catalogEntries,
      errorMessage: null,
      infoNotice: params.isDemoSession
        ? 'Los perfiles de demostración local están aislados y no acreditan ni consultan insignias oficiales de competencias.'
        : 'Inicia sesión con tu cuenta verificada de Google para consultar tus insignias oficiales de competencias.',
    };
  }

  if (!statusData.storageEnabled) {
    return {
      kind: 'server_disabled',
      status: statusData,
      provenance: statusData.provenance ?? COMPETENCY_BADGE_CATALOG_PROVENANCE,
      userId: null,
      activeCompetencyBadgeCount: 0,
      awardedBadgeIds: [],
      activeBadges: [],
      revokedBadges: [],
      catalogEntries,
      errorMessage: null,
      infoNotice:
        statusData.disabledReasons[0] ??
        'El servicio oficial de insignias de competencias aún no está habilitado en este entorno.',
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
      provenance: statusData.provenance ?? COMPETENCY_BADGE_CATALOG_PROVENANCE,
      userId: null,
      activeCompetencyBadgeCount: 0,
      awardedBadgeIds: [],
      activeBadges: [],
      revokedBadges: [],
      catalogEntries,
      errorMessage: null,
      infoNotice:
        'No se pudo obtener el token vigente de sesión Google para consultar tus insignias de competencias.',
    };
  }

  try {
    const meRes = await fetchFn(`${baseUrl}/api/competency-badges/me`, {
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
        provenance: statusData.provenance ?? COMPETENCY_BADGE_CATALOG_PROVENANCE,
        userId: null,
        activeCompetencyBadgeCount: 0,
        awardedBadgeIds: [],
        activeBadges: [],
        revokedBadges: [],
        catalogEntries,
        errorMessage: null,
        infoNotice:
          'Tu sesión verificada expiró o requiere renovación para consultar tus insignias de competencias.',
      };
    }

    if (meRes.status === 503) {
      const payload = (await meRes.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
      };
      if (
        payload.error === 'STORAGE_NOT_CONFIGURED' ||
        payload.error === 'AUTH_NOT_CONFIGURED'
      ) {
        return {
          kind: 'server_disabled',
          status: statusData,
          provenance: statusData.provenance ?? COMPETENCY_BADGE_CATALOG_PROVENANCE,
          userId: null,
          activeCompetencyBadgeCount: 0,
          awardedBadgeIds: [],
          activeBadges: [],
          revokedBadges: [],
          catalogEntries,
          errorMessage: null,
          infoNotice:
            payload.message ??
            'El almacenamiento de insignias de competencias aún no está configurado en el servidor.',
        };
      }
    }

    if (!meRes.ok) {
      const errBody = (await meRes.json().catch(() => ({}))) as {
        message?: string;
      };
      return {
        kind: 'error',
        status: statusData,
        provenance: statusData.provenance ?? COMPETENCY_BADGE_CATALOG_PROVENANCE,
        userId: null,
        activeCompetencyBadgeCount: 0,
        awardedBadgeIds: [],
        activeBadges: [],
        revokedBadges: [],
        catalogEntries,
        errorMessage:
          errBody.message ??
          `No fue posible cargar tus insignias de competencias (HTTP ${meRes.status}).`,
        infoNotice: null,
      };
    }

    const body = (await meRes.json()) as {
      userId?: string;
      competencyBadgeSummary?: StoredUserCompetencyBadgeSnapshot | null;
    };

    return normalizeCompetencyBadgeSnapshot({
      userId: body.userId ?? null,
      snapshot: body.competencyBadgeSummary ?? null,
      status: statusData,
      catalog: catalogEntries,
    });
  } catch {
    return {
      kind: 'error',
      status: statusData,
      provenance: statusData.provenance ?? COMPETENCY_BADGE_CATALOG_PROVENANCE,
      userId: null,
      activeCompetencyBadgeCount: 0,
      awardedBadgeIds: [],
      activeBadges: [],
      revokedBadges: [],
      catalogEntries,
      errorMessage:
        'Ocurrió un error de conexión al consultar tus insignias de competencias.',
      infoNotice: null,
    };
  }
}
