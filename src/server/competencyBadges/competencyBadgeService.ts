import crypto from 'crypto';
import type {
  AuthorizedCompetencyAdjustmentInput,
  CompetencyBadgeCatalogEntry,
  CompetencyBadgeCatalogProvenance,
  CompetencyBadgeIntegrationGuardStatus,
  VerifiedCompetencyEvidenceInput,
} from '../../types/competencyBadges.ts';
import { COMPETENCY_BADGE_CATALOG_PROVENANCE } from '../../services/competencyBadgeCatalog.ts';
import { COMPETENCY_BADGE_INTEGRATION_GUARD } from '../../services/competencyBadgeRules.ts';
import {
  FirebaseAdminTokenVerifier,
  TokenVerificationError,
} from '../trophies/firebaseAuthVerifier.ts';
import type { FirebaseTokenVerifier } from '../trophies/firebaseAuthVerifier.ts';
import {
  CompetencyEvidenceSourceError,
  DisabledProductionCompetencyEvidenceSource,
} from './competencyEvidenceAdapter.ts';
import type { CompetencyEvidenceSource } from './competencyEvidenceAdapter.ts';
import {
  CompetencyBadgeStoreError,
  createProductionCompetencyBadgeStore,
} from './competencyBadgeStore.ts';
import type {
  CompetencyBadgeStore,
  StoredUserCompetencyBadgeSnapshot,
} from './competencyBadgeStore.ts';

const FORBIDDEN_CLIENT_EVIDENCE_FIELDS = new Set([
  'userId',
  'uid',
  'status',
  'passed',
  'score',
  'grade',
  'evaluatedAt',
  'evidence',
  'sourceType',
  'sourceRef',
  'issuer',
  'verificationId',
  'verified',
  'verifiedByClient',
  'clientVerifiedOnly',
  'localStorage',
  'studyMinutes',
  'completedCases',
  'completedLessons',
  'completedStudentLessons',
  'studentExamScore',
  'isAdmin',
  'isMasterAdmin',
  'role',
  'trophyAdmin',
]);

const FORBIDDEN_CLIENT_ADJUSTMENT_FIELDS = new Set([
  'role',
  'isAdmin',
  'isMasterAdmin',
  'trophyAdmin',
  'sourceType',
  'issuer',
  'verificationId',
  'verified',
  'verifiedByClient',
  'clientVerifiedOnly',
  'evidence',
  'authorizedBy',
]);

const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]{1,64}$/;

export interface CompetencyBadgeServiceConfig {
  readonly autoGrantEnabled: boolean;
  readonly adminRouteEnabled: boolean;
  readonly catalog?: readonly CompetencyBadgeCatalogEntry[];
  readonly nowFn?: () => string;
}

export interface CompetencyBadgeServiceResult<T = unknown> {
  readonly status: number;
  readonly body: T;
}

export interface CompetencyBadgeServicePublicStatus {
  readonly autoGrantEnabledInProduction: boolean;
  readonly trustedCompetencySourceAvailable: boolean;
  readonly authConfigured: boolean;
  readonly storageEnabled: boolean;
  readonly evidenceSourceEnabled: boolean;
  readonly adminRouteEnabled: boolean;
  readonly provenance: CompetencyBadgeCatalogProvenance;
  readonly integrationGuard: CompetencyBadgeIntegrationGuardStatus;
  readonly disabledReasons: readonly string[];
}

function findForbiddenKeys(
  payload: Record<string, unknown>,
  forbiddenSet: ReadonlySet<string>
): string[] {
  return Object.keys(payload).filter((key) => forbiddenSet.has(key));
}

function buildDeterministicVerificationId(
  userId: string,
  badgeId: string,
  evidenceId: string,
  serverEvidenceHash: string
): string {
  const hash = crypto
    .createHash('sha256')
    .update(`${userId}\0${badgeId}\0${evidenceId}\0${serverEvidenceHash}`)
    .digest('hex')
    .slice(0, 40);
  return `cbad_ver_${hash}`;
}

export class CompetencyBadgeServerService {
  private readonly tokenVerifier: FirebaseTokenVerifier;
  private readonly store: CompetencyBadgeStore;
  private readonly evidenceSource: CompetencyEvidenceSource;
  private readonly config: CompetencyBadgeServiceConfig;
  private readonly nowFn: () => string;

  constructor(options: {
    tokenVerifier: FirebaseTokenVerifier;
    store: CompetencyBadgeStore;
    evidenceSource: CompetencyEvidenceSource;
    config: CompetencyBadgeServiceConfig;
  }) {
    this.tokenVerifier = options.tokenVerifier;
    this.store = options.store;
    this.evidenceSource = options.evidenceSource;
    this.config = options.config;
    this.nowFn = options.config.nowFn ?? (() => new Date().toISOString());
  }

  getStatus(): CompetencyBadgeServicePublicStatus {
    const disabledReasons: string[] = [];
    if (!this.config.autoGrantEnabled) {
      disabledReasons.push(COMPETENCY_BADGE_INTEGRATION_GUARD.reason);
    }
    if (!this.tokenVerifier.isConfigured()) {
      disabledReasons.push('Verificación de ID tokens Firebase no configurada.');
    }
    const storeReason = this.store.getDisabledReason();
    if (storeReason) {
      disabledReasons.push(storeReason);
    }
    const sourceReason = this.evidenceSource.getDisabledReason();
    if (sourceReason) {
      disabledReasons.push(sourceReason);
    }
    if (!this.config.adminRouteEnabled) {
      disabledReasons.push(
        'La ruta administrativa de correcciones y revocaciones de insignias está deshabilitada por defecto.'
      );
    }

    return {
      autoGrantEnabledInProduction: false,
      trustedCompetencySourceAvailable: this.evidenceSource.isEnabled(),
      authConfigured: this.tokenVerifier.isConfigured(),
      storageEnabled: this.store.isEnabled(),
      evidenceSourceEnabled: this.evidenceSource.isEnabled(),
      adminRouteEnabled: this.config.adminRouteEnabled,
      provenance: COMPETENCY_BADGE_CATALOG_PROVENANCE,
      integrationGuard: COMPETENCY_BADGE_INTEGRATION_GUARD,
      disabledReasons,
    };
  }

  async submitCompetencyEvidence(params: {
    authorizationHeader: string | undefined;
    rawBody: unknown;
  }): Promise<CompetencyBadgeServiceResult> {
    try {
      const principal = await this.tokenVerifier.verifyBearerToken(
        params.authorizationHeader
      );

      if (
        !params.rawBody ||
        typeof params.rawBody !== 'object' ||
        Array.isArray(params.rawBody)
      ) {
        return {
          status: 400,
          body: {
            error: 'BAD_REQUEST',
            message: 'El cuerpo de la solicitud debe ser un objeto JSON.',
          },
        };
      }

      const payload = params.rawBody as Record<string, unknown>;
      const forbiddenKeys = findForbiddenKeys(
        payload,
        FORBIDDEN_CLIENT_EVIDENCE_FIELDS
      );
      if (forbiddenKeys.length > 0) {
        return {
          status: 400,
          body: {
            error: 'FORBIDDEN_CLIENT_TRUST_FIELDS',
            message: `No se aceptan campos de identidad, puntaje o evidencia enviados por el cliente (${forbiddenKeys.join(', ')}).`,
          },
        };
      }

      if (!this.config.autoGrantEnabled) {
        return {
          status: 503,
          body: {
            error: 'AUTO_GRANT_DISABLED',
            message: COMPETENCY_BADGE_INTEGRATION_GUARD.reason,
            integrationGuard: COMPETENCY_BADGE_INTEGRATION_GUARD,
          },
        };
      }

      if (!this.evidenceSource.isEnabled()) {
        return {
          status: 503,
          body: {
            error: 'COMPETENCY_SOURCE_DISABLED',
            message:
              this.evidenceSource.getDisabledReason() ??
              COMPETENCY_BADGE_INTEGRATION_GUARD.reason,
          },
        };
      }

      if (!this.store.isEnabled()) {
        return {
          status: 503,
          body: {
            error: 'STORAGE_NOT_CONFIGURED',
            message:
              this.store.getDisabledReason() ??
              'Almacenamiento de insignias de competencias en servidor no configurado.',
          },
        };
      }

      const badgeId = typeof payload.badgeId === 'string' ? payload.badgeId.trim() : '';
      const evidenceId =
        typeof payload.evidenceId === 'string' ? payload.evidenceId.trim() : '';
      const conditionVersion =
        typeof payload.conditionVersion === 'string' &&
        payload.conditionVersion.trim().length > 0
          ? payload.conditionVersion.trim()
          : undefined;

      if (!SAFE_ID_REGEX.test(badgeId) || !SAFE_ID_REGEX.test(evidenceId)) {
        return {
          status: 400,
          body: {
            error: 'INVALID_EVIDENCE_IDENTIFIERS',
            message: 'Se requieren badgeId y evidenceId alfanuméricos válidos (<=64).',
          },
        };
      }

      const verifiedOutcome = await this.evidenceSource.verifyCompetencyEvidence({
        userId: principal.uid,
        badgeId,
        evidenceId,
        ...(conditionVersion ? { conditionVersion } : {}),
      });

      const verificationId = buildDeterministicVerificationId(
        principal.uid,
        verifiedOutcome.badgeId,
        verifiedOutcome.evidenceId,
        verifiedOutcome.serverEvidenceHash
      );

      const verifiedEvidence: VerifiedCompetencyEvidenceInput = {
        evidenceId: verifiedOutcome.evidenceId,
        userId: principal.uid,
        badgeId: verifiedOutcome.badgeId,
        conditionVersion: verifiedOutcome.conditionVersion,
        competencyDomain: verifiedOutcome.competencyDomain,
        evidenceKind: verifiedOutcome.evidenceKind,
        sourceRef: verifiedOutcome.sourceRef,
        evaluatedAt: verifiedOutcome.evaluatedAt,
        status: verifiedOutcome.status,
        passed: verifiedOutcome.passed,
        ...(verifiedOutcome.score !== undefined
          ? { score: verifiedOutcome.score }
          : {}),
        ...(verifiedOutcome.passingScore !== undefined
          ? { passingScore: verifiedOutcome.passingScore }
          : {}),
        evidence: {
          sourceType: 'server_verified_competency_evidence',
          verificationId,
          verifiedAt: verifiedOutcome.evaluatedAt,
          issuer: 'pharmatech-competency-badge-server',
          serverEvidenceHash: verifiedOutcome.serverEvidenceHash,
        },
      };

      const stored = await this.store.recordVerifiedEvidenceAndRecompute({
        evidence: verifiedEvidence,
        catalog: this.config.catalog,
      });

      const newlyGrantedBadgeEvent =
        stored.isNewBadgeGrant && !stored.idempotentReplay
          ? {
              sourceType: 'server_verified_competency_evidence' as const,
              eventId: `ev_${verificationId}`,
              userId: principal.uid,
              badgeId: verifiedOutcome.badgeId,
              conditionVersion: verifiedOutcome.conditionVersion,
              evidenceId: verifiedOutcome.evidenceId,
              sourceRef: verifiedOutcome.sourceRef,
              verificationId,
              confirmedAt: verifiedOutcome.evaluatedAt,
              isNewBadgeGrant: true as const,
            }
          : null;

      return {
        status: stored.idempotentReplay ? 200 : 201,
        body: {
          idempotentReplay: stored.idempotentReplay,
          evidenceDocId: stored.evidenceDocId,
          competencyBadgeState: stored.userState,
          newlyGrantedBadgeEvent,
        },
      };
    } catch (err) {
      return this.mapErrorToResponse(err);
    }
  }

  async applyCompetencyAdjustment(params: {
    authorizationHeader: string | undefined;
    rawBody: unknown;
  }): Promise<CompetencyBadgeServiceResult> {
    try {
      const principal = await this.tokenVerifier.verifyBearerToken(
        params.authorizationHeader
      );

      if (
        !params.rawBody ||
        typeof params.rawBody !== 'object' ||
        Array.isArray(params.rawBody)
      ) {
        return {
          status: 400,
          body: {
            error: 'BAD_REQUEST',
            message: 'El cuerpo de la solicitud debe ser un objeto JSON.',
          },
        };
      }

      const payload = params.rawBody as Record<string, unknown>;
      const forbiddenKeys = findForbiddenKeys(
        payload,
        FORBIDDEN_CLIENT_ADJUSTMENT_FIELDS
      );
      if (forbiddenKeys.length > 0) {
        return {
          status: 400,
          body: {
            error: 'FORBIDDEN_CLIENT_TRUST_FIELDS',
            message: `No se aceptan roles ni evidencia de autoridad enviados por el cliente (${forbiddenKeys.join(', ')}).`,
          },
        };
      }

      if (!principal.isVerifiedAdmin) {
        return {
          status: 403,
          body: {
            error: 'ADMIN_AUTHORIZATION_REQUIRED',
            message:
              'Esta operación requiere autorización administrativa verificada en el servidor.',
          },
        };
      }

      if (!this.config.adminRouteEnabled) {
        return {
          status: 503,
          body: {
            error: 'ADMIN_ROUTE_DISABLED',
            message:
              'La ruta de ajustes y revocaciones de insignias permanece deshabilitada por defecto.',
          },
        };
      }

      if (!this.store.isEnabled()) {
        return {
          status: 503,
          body: {
            error: 'STORAGE_NOT_CONFIGURED',
            message:
              this.store.getDisabledReason() ??
              'Almacenamiento de insignias en servidor no configurado.',
          },
        };
      }

      const adjustmentId =
        typeof payload.adjustmentId === 'string' ? payload.adjustmentId.trim() : '';
      const targetUserId =
        typeof payload.userId === 'string' ? payload.userId.trim() : '';
      const badgeId =
        typeof payload.badgeId === 'string' ? payload.badgeId.trim() : '';
      const targetEvidenceId =
        typeof payload.targetEvidenceId === 'string'
          ? payload.targetEvidenceId.trim()
          : '';
      const action = payload.action;
      const reason = typeof payload.reason === 'string' ? payload.reason.trim() : '';
      const referenceId =
        typeof payload.referenceId === 'string' ? payload.referenceId.trim() : '';

      if (
        !SAFE_ID_REGEX.test(adjustmentId) ||
        !targetUserId ||
        !SAFE_ID_REGEX.test(badgeId) ||
        !SAFE_ID_REGEX.test(targetEvidenceId) ||
        (action !== 'correction' && action !== 'revocation') ||
        reason.length < 3 ||
        referenceId.length < 3
      ) {
        return {
          status: 400,
          body: {
            error: 'INVALID_ADJUSTMENT_PAYLOAD',
            message:
              'Se requieren adjustmentId, userId, badgeId, targetEvidenceId, action, reason y referenceId válidos.',
          },
        };
      }

      const authorizedAt = this.nowFn();
      const verificationHash = crypto
        .createHash('sha256')
        .update(
          `${adjustmentId}\0${targetUserId}\0${badgeId}\0${targetEvidenceId}\0${referenceId}`
        )
        .digest('hex')
        .slice(0, 40);

      const adjustment: AuthorizedCompetencyAdjustmentInput = {
        adjustmentId,
        userId: targetUserId,
        badgeId,
        targetEvidenceId,
        action,
        reason,
        referenceId,
        authorizedAt,
        authorizedBy: principal.email ?? principal.uid,
        evidence: {
          sourceType: 'trusted_admin_audit',
          verificationId: `cadm_ver_${verificationHash}`,
          verifiedAt: authorizedAt,
          issuer: 'pharmatech-competency-badge-admin-server',
        },
        ...(action === 'correction' &&
        (payload.correctedStatus === 'verified' ||
          payload.correctedStatus === 'rejected')
          ? { correctedStatus: payload.correctedStatus }
          : {}),
        ...(action === 'correction' && typeof payload.correctedPassed === 'boolean'
          ? { correctedPassed: payload.correctedPassed }
          : {}),
        ...(action === 'correction' && typeof payload.correctedScore === 'number'
          ? { correctedScore: payload.correctedScore }
          : {}),
      };

      const stored = await this.store.applyAuthorizedAdjustmentAndRecompute({
        adjustment,
        catalog: this.config.catalog,
      });

      return {
        status: stored.idempotentReplay ? 200 : 201,
        body: {
          idempotentReplay: stored.idempotentReplay,
          adjustmentDocId: stored.adjustmentDocId,
          competencyBadgeState: stored.userState,
        },
      };
    } catch (err) {
      return this.mapErrorToResponse(err);
    }
  }

  async getMyCompetencyBadges(params: {
    authorizationHeader: string | undefined;
  }): Promise<
    CompetencyBadgeServiceResult<
      | { userId: string; competencyBadgeSummary: StoredUserCompetencyBadgeSnapshot | null }
      | Record<string, unknown>
    >
  > {
    try {
      const principal = await this.tokenVerifier.verifyBearerToken(
        params.authorizationHeader
      );

      if (!this.store.isEnabled()) {
        return {
          status: 503,
          body: {
            error: 'STORAGE_NOT_CONFIGURED',
            message:
              this.store.getDisabledReason() ??
              'Almacenamiento de insignias de competencias en servidor no configurado.',
          },
        };
      }

      const competencyBadgeSummary =
        await this.store.getUserCompetencyBadgeSummary(principal.uid);
      return {
        status: 200,
        body: {
          userId: principal.uid,
          competencyBadgeSummary,
        },
      };
    } catch (err) {
      return this.mapErrorToResponse(err);
    }
  }

  private mapErrorToResponse(
    err: unknown
  ): CompetencyBadgeServiceResult<Record<string, unknown>> {
    if (err instanceof TokenVerificationError) {
      return { status: err.httpStatus, body: { error: err.code, message: err.message } };
    }
    if (err instanceof CompetencyEvidenceSourceError) {
      return { status: err.httpStatus, body: { error: err.code, message: err.message } };
    }
    if (err instanceof CompetencyBadgeStoreError) {
      return { status: err.httpStatus, body: { error: err.code, message: err.message } };
    }
    return {
      status: 500,
      body: {
        error: 'INTERNAL_COMPETENCY_BADGE_ERROR',
        message: 'Error interno al procesar la solicitud de insignias de competencias.',
      },
    };
  }
}

export function createDefaultProductionCompetencyBadgeService(
  env: NodeJS.ProcessEnv = process.env
): CompetencyBadgeServerService {
  return new CompetencyBadgeServerService({
    tokenVerifier: new FirebaseAdminTokenVerifier({
      adminEmail: env.TROPHY_ADMIN_EMAIL,
    }),
    store: createProductionCompetencyBadgeStore(env),
    evidenceSource: new DisabledProductionCompetencyEvidenceSource(),
    config: {
      autoGrantEnabled: false,
      adminRouteEnabled: false,
    },
  });
}
