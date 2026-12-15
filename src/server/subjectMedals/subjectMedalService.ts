import crypto from 'crypto';
import type {
  AuthorizedSubjectAdjustmentInput,
  SubjectCatalogEntry,
  SubjectMedalIntegrationGuardStatus,
  VerifiedSubjectApprovalInput,
} from '../../types/subjectMedals.ts';
import { SUBJECT_MEDAL_INTEGRATION_GUARD } from '../../services/subjectMedalRules.ts';
import {
  FirebaseAdminTokenVerifier,
  TokenVerificationError,
} from '../trophies/firebaseAuthVerifier.ts';
import type { FirebaseTokenVerifier } from '../trophies/firebaseAuthVerifier.ts';
import {
  DisabledProductionSubjectApprovalSource,
  SubjectApprovalSourceError,
} from './subjectApprovalAdapter.ts';
import type { SubjectApprovalSource } from './subjectApprovalAdapter.ts';
import {
  createProductionSubjectMedalStore,
  SubjectMedalStoreError,
} from './subjectMedalStore.ts';
import type {
  StoredUserSubjectMedalSnapshot,
  SubjectMedalStore,
} from './subjectMedalStore.ts';

const FORBIDDEN_CLIENT_APPROVAL_FIELDS = new Set([
  'userId',
  'uid',
  'status',
  'passed',
  'score',
  'grade',
  'evaluatedAt',
  'evidence',
  'sourceType',
  'issuer',
  'verificationId',
  'verified',
  'verifiedByClient',
  'clientVerifiedOnly',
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

export interface SubjectMedalServiceConfig {
  readonly autoGrantEnabled: boolean;
  readonly adminRouteEnabled: boolean;
  readonly catalog?: readonly SubjectCatalogEntry[];
  readonly nowFn?: () => string;
}

export interface SubjectMedalServiceResult<T = unknown> {
  readonly status: number;
  readonly body: T;
}

export interface SubjectMedalServicePublicStatus {
  readonly autoGrantEnabledInProduction: boolean;
  readonly trustedSubjectApprovalSourceAvailable: boolean;
  readonly authConfigured: boolean;
  readonly storageEnabled: boolean;
  readonly approvalSourceEnabled: boolean;
  readonly adminRouteEnabled: boolean;
  readonly integrationGuard: SubjectMedalIntegrationGuardStatus;
  readonly disabledReasons: readonly string[];
}

function findForbiddenKeys(payload: Record<string, unknown>, forbiddenSet: ReadonlySet<string>): string[] {
  return Object.keys(payload).filter((key) => forbiddenSet.has(key));
}

function buildDeterministicVerificationId(
  userId: string,
  subjectId: string,
  approvalReferenceId: string,
  serverApprovalHash: string
): string {
  const hash = crypto
    .createHash('sha256')
    .update(`${userId}\0${subjectId}\0${approvalReferenceId}\0${serverApprovalHash}`)
    .digest('hex')
    .slice(0, 40);
  return `subj_ver_${hash}`;
}

export class SubjectMedalServerService {
  private readonly tokenVerifier: FirebaseTokenVerifier;
  private readonly store: SubjectMedalStore;
  private readonly approvalSource: SubjectApprovalSource;
  private readonly config: SubjectMedalServiceConfig;
  private readonly nowFn: () => string;

  constructor(options: {
    tokenVerifier: FirebaseTokenVerifier;
    store: SubjectMedalStore;
    approvalSource: SubjectApprovalSource;
    config: SubjectMedalServiceConfig;
  }) {
    this.tokenVerifier = options.tokenVerifier;
    this.store = options.store;
    this.approvalSource = options.approvalSource;
    this.config = options.config;
    this.nowFn = options.config.nowFn ?? (() => new Date().toISOString());
  }

  getStatus(): SubjectMedalServicePublicStatus {
    const disabledReasons: string[] = [];
    if (!this.config.autoGrantEnabled) {
      disabledReasons.push(SUBJECT_MEDAL_INTEGRATION_GUARD.reason);
    }
    if (!this.tokenVerifier.isConfigured()) {
      disabledReasons.push('Verificación de ID tokens Firebase no configurada.');
    }
    const storeReason = this.store.getDisabledReason();
    if (storeReason) {
      disabledReasons.push(storeReason);
    }
    const sourceReason = this.approvalSource.getDisabledReason();
    if (sourceReason) {
      disabledReasons.push(sourceReason);
    }
    if (!this.config.adminRouteEnabled) {
      disabledReasons.push('La ruta administrativa de ajustes y revocaciones de medallas está deshabilitada por defecto.');
    }

    return {
      autoGrantEnabledInProduction: false,
      trustedSubjectApprovalSourceAvailable: this.approvalSource.isEnabled(),
      authConfigured: this.tokenVerifier.isConfigured(),
      storageEnabled: this.store.isEnabled(),
      approvalSourceEnabled: this.approvalSource.isEnabled(),
      adminRouteEnabled: this.config.adminRouteEnabled,
      integrationGuard: SUBJECT_MEDAL_INTEGRATION_GUARD,
      disabledReasons,
    };
  }

  async submitSubjectApproval(params: {
    authorizationHeader: string | undefined;
    rawBody: unknown;
  }): Promise<SubjectMedalServiceResult> {
    try {
      const principal = await this.tokenVerifier.verifyBearerToken(params.authorizationHeader);

      if (!params.rawBody || typeof params.rawBody !== 'object' || Array.isArray(params.rawBody)) {
        return {
          status: 400,
          body: { error: 'BAD_REQUEST', message: 'El cuerpo de la solicitud debe ser un objeto JSON.' },
        };
      }

      const payload = params.rawBody as Record<string, unknown>;
      const forbiddenKeys = findForbiddenKeys(payload, FORBIDDEN_CLIENT_APPROVAL_FIELDS);
      if (forbiddenKeys.length > 0) {
        return {
          status: 400,
          body: {
            error: 'FORBIDDEN_CLIENT_TRUST_FIELDS',
            message: `No se aceptan campos de identidad, aprobación ni evidencia enviados por el cliente (${forbiddenKeys.join(', ')}).`,
          },
        };
      }

      if (!this.config.autoGrantEnabled) {
        return {
          status: 503,
          body: {
            error: 'AUTO_GRANT_DISABLED',
            message: SUBJECT_MEDAL_INTEGRATION_GUARD.reason,
            integrationGuard: SUBJECT_MEDAL_INTEGRATION_GUARD,
          },
        };
      }

      if (!this.approvalSource.isEnabled()) {
        return {
          status: 503,
          body: {
            error: 'SUBJECT_APPROVAL_SOURCE_DISABLED',
            message: this.approvalSource.getDisabledReason() ?? SUBJECT_MEDAL_INTEGRATION_GUARD.reason,
          },
        };
      }

      if (!this.store.isEnabled()) {
        return {
          status: 503,
          body: {
            error: 'STORAGE_NOT_CONFIGURED',
            message: this.store.getDisabledReason() ?? 'Almacenamiento de medallas en servidor no configurado.',
          },
        };
      }

      const subjectId = typeof payload.subjectId === 'string' ? payload.subjectId.trim() : '';
      const approvalReferenceId =
        typeof payload.approvalReferenceId === 'string' ? payload.approvalReferenceId.trim() : '';
      const courseId =
        typeof payload.courseId === 'string' && payload.courseId.trim().length > 0
          ? payload.courseId.trim()
          : undefined;

      if (!SAFE_ID_REGEX.test(subjectId) || !SAFE_ID_REGEX.test(approvalReferenceId)) {
        return {
          status: 400,
          body: {
            error: 'INVALID_APPROVAL_IDENTIFIERS',
            message: 'Se requieren subjectId y approvalReferenceId alfanuméricos válidos (<=64).',
          },
        };
      }

      const verifiedOutcome = await this.approvalSource.verifySubjectApproval({
        userId: principal.uid,
        subjectId,
        approvalReferenceId,
        ...(courseId ? { courseId } : {}),
      });

      const verificationId = buildDeterministicVerificationId(
        principal.uid,
        verifiedOutcome.subjectId,
        verifiedOutcome.approvalReferenceId,
        verifiedOutcome.serverApprovalHash
      );

      const verifiedApproval: VerifiedSubjectApprovalInput = {
        approvalReferenceId: verifiedOutcome.approvalReferenceId,
        userId: principal.uid,
        subjectId: verifiedOutcome.subjectId,
        courseId: verifiedOutcome.courseId,
        evaluatedAt: verifiedOutcome.evaluatedAt,
        status: verifiedOutcome.status,
        passed: verifiedOutcome.passed,
        ...(verifiedOutcome.score !== undefined ? { score: verifiedOutcome.score } : {}),
        ...(verifiedOutcome.passingScore !== undefined
          ? { passingScore: verifiedOutcome.passingScore }
          : {}),
        evidence: {
          sourceType: 'server_verified_subject_approval',
          verificationId,
          verifiedAt: verifiedOutcome.evaluatedAt,
          issuer: 'pharmatech-subject-medal-server',
          serverApprovalHash: verifiedOutcome.serverApprovalHash,
        },
      };

      const stored = await this.store.recordVerifiedApprovalAndRecompute({
        approval: verifiedApproval,
        catalog: this.config.catalog,
      });

      const newlyGrantedMedalEvent =
        stored.isNewMedalGrant && !stored.idempotentReplay
          ? {
              sourceType: 'server_verified_subject_approval' as const,
              eventId: `ev_${verificationId}`,
              userId: principal.uid,
              subjectId: verifiedOutcome.subjectId,
              approvalReferenceId: verifiedOutcome.approvalReferenceId,
              verificationId,
              confirmedAt: verifiedOutcome.evaluatedAt,
              isNewMedalGrant: true as const,
            }
          : null;

      return {
        status: stored.idempotentReplay ? 200 : 201,
        body: {
          idempotentReplay: stored.idempotentReplay,
          approvalDocId: stored.approvalDocId,
          subjectMedalState: stored.userState,
          newlyGrantedMedalEvent,
        },
      };
    } catch (err) {
      return this.mapErrorToResponse(err);
    }
  }

  async applySubjectAdjustment(params: {
    authorizationHeader: string | undefined;
    rawBody: unknown;
  }): Promise<SubjectMedalServiceResult> {
    try {
      const principal = await this.tokenVerifier.verifyBearerToken(params.authorizationHeader);

      if (!params.rawBody || typeof params.rawBody !== 'object' || Array.isArray(params.rawBody)) {
        return {
          status: 400,
          body: { error: 'BAD_REQUEST', message: 'El cuerpo de la solicitud debe ser un objeto JSON.' },
        };
      }

      const payload = params.rawBody as Record<string, unknown>;
      const forbiddenKeys = findForbiddenKeys(payload, FORBIDDEN_CLIENT_ADJUSTMENT_FIELDS);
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
            message: 'Esta operación requiere autorización administrativa verificada en el servidor.',
          },
        };
      }

      if (!this.config.adminRouteEnabled) {
        return {
          status: 503,
          body: {
            error: 'ADMIN_ROUTE_DISABLED',
            message: 'La ruta de ajustes y revocaciones de medallas permanece deshabilitada por defecto.',
          },
        };
      }

      if (!this.store.isEnabled()) {
        return {
          status: 503,
          body: {
            error: 'STORAGE_NOT_CONFIGURED',
            message: this.store.getDisabledReason() ?? 'Almacenamiento de medallas en servidor no configurado.',
          },
        };
      }

      const adjustmentId = typeof payload.adjustmentId === 'string' ? payload.adjustmentId.trim() : '';
      const targetUserId = typeof payload.userId === 'string' ? payload.userId.trim() : '';
      const subjectId = typeof payload.subjectId === 'string' ? payload.subjectId.trim() : '';
      const targetApprovalReferenceId =
        typeof payload.targetApprovalReferenceId === 'string'
          ? payload.targetApprovalReferenceId.trim()
          : '';
      const action = payload.action;
      const reason = typeof payload.reason === 'string' ? payload.reason.trim() : '';
      const referenceId = typeof payload.referenceId === 'string' ? payload.referenceId.trim() : '';

      if (
        !SAFE_ID_REGEX.test(adjustmentId) ||
        !targetUserId ||
        !SAFE_ID_REGEX.test(subjectId) ||
        !SAFE_ID_REGEX.test(targetApprovalReferenceId) ||
        (action !== 'correction' && action !== 'revocation') ||
        reason.length < 3 ||
        referenceId.length < 3
      ) {
        return {
          status: 400,
          body: {
            error: 'INVALID_ADJUSTMENT_PAYLOAD',
            message:
              'Se requieren adjustmentId, userId, subjectId, targetApprovalReferenceId, action, reason y referenceId válidos.',
          },
        };
      }

      const authorizedAt = this.nowFn();
      const verificationHash = crypto
        .createHash('sha256')
        .update(`${adjustmentId}\0${targetUserId}\0${subjectId}\0${targetApprovalReferenceId}\0${referenceId}`)
        .digest('hex')
        .slice(0, 40);

      const adjustment: AuthorizedSubjectAdjustmentInput = {
        adjustmentId,
        userId: targetUserId,
        subjectId,
        targetApprovalReferenceId,
        action,
        reason,
        referenceId,
        authorizedAt,
        authorizedBy: principal.email ?? principal.uid,
        evidence: {
          sourceType: 'trusted_admin_audit',
          verificationId: `sadm_ver_${verificationHash}`,
          verifiedAt: authorizedAt,
          issuer: 'pharmatech-subject-medal-admin-server',
        },
        ...(action === 'correction' &&
        (payload.correctedStatus === 'approved' || payload.correctedStatus === 'rejected')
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
          subjectMedalState: stored.userState,
        },
      };
    } catch (err) {
      return this.mapErrorToResponse(err);
    }
  }

  async getMySubjectMedals(params: {
    authorizationHeader: string | undefined;
  }): Promise<
    SubjectMedalServiceResult<{ userId: string; subjectMedalSummary: StoredUserSubjectMedalSnapshot | null } | Record<string, unknown>>
  > {
    try {
      const principal = await this.tokenVerifier.verifyBearerToken(params.authorizationHeader);

      if (!this.store.isEnabled()) {
        return {
          status: 503,
          body: {
            error: 'STORAGE_NOT_CONFIGURED',
            message: this.store.getDisabledReason() ?? 'Almacenamiento de medallas en servidor no configurado.',
          },
        };
      }

      const subjectMedalSummary = await this.store.getUserSubjectMedalSummary(principal.uid);
      return {
        status: 200,
        body: {
          userId: principal.uid,
          subjectMedalSummary,
        },
      };
    } catch (err) {
      return this.mapErrorToResponse(err);
    }
  }

  private mapErrorToResponse(err: unknown): SubjectMedalServiceResult<Record<string, unknown>> {
    if (err instanceof TokenVerificationError) {
      return { status: err.httpStatus, body: { error: err.code, message: err.message } };
    }
    if (err instanceof SubjectApprovalSourceError) {
      return { status: err.httpStatus, body: { error: err.code, message: err.message } };
    }
    if (err instanceof SubjectMedalStoreError) {
      return { status: err.httpStatus, body: { error: err.code, message: err.message } };
    }
    return {
      status: 500,
      body: {
        error: 'INTERNAL_SUBJECT_MEDAL_ERROR',
        message: 'Error interno al procesar la solicitud de medallas por asignatura.',
      },
    };
  }
}

export function createDefaultProductionSubjectMedalService(
  env: NodeJS.ProcessEnv = process.env
): SubjectMedalServerService {
  return new SubjectMedalServerService({
    tokenVerifier: new FirebaseAdminTokenVerifier({
      adminEmail: env.TROPHY_ADMIN_EMAIL,
    }),
    store: createProductionSubjectMedalStore(env),
    approvalSource: new DisabledProductionSubjectApprovalSource(),
    config: {
      // Desactivado en producción hasta contar con fuente verificada de aprobación por asignatura en servidor.
      autoGrantEnabled: false,
      adminRouteEnabled: false,
    },
  });
}
