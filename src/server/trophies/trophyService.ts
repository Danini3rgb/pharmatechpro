import crypto from 'crypto';
import type {
  AssessmentCatalogEntry,
  AuthorizedAssessmentAdjustmentInput,
  TrophyIntegrationGuardStatus,
  UserTrophyState,
  VerifiedAssessmentAttemptInput,
} from '../../types/trophies.ts';
import { TROPHY_INTEGRATION_GUARD } from '../../services/trophyRules.ts';
import {
  FirebaseAdminTokenVerifier,
  TokenVerificationError,
} from './firebaseAuthVerifier.ts';
import type { FirebaseTokenVerifier } from './firebaseAuthVerifier.ts';
import {
  DisabledProductionGrader,
  ServerGradingError,
} from './serverGradingAdapter.ts';
import type { ServerAssessmentGrader } from './serverGradingAdapter.ts';
import {
  createProductionTrophyStore,
  TrophyStoreError,
} from './trophyStore.ts';
import type {
  StoredUserTrophySnapshot,
  TrophyStore,
} from './trophyStore.ts';

const FORBIDDEN_CLIENT_ATTEMPT_FIELDS = new Set([
  'userId',
  'uid',
  'score',
  'grade',
  'passed',
  'verdict',
  'visualCategory',
  'category',
  'sourceType',
  'issuer',
  'verificationId',
  'verified',
  'verifiedByClient',
  'clientVerifiedOnly',
  'evidence',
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
  'visualCategory',
]);

const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]{1,64}$/;

export interface TrophyServiceConfig {
  readonly autoGrantEnabled: boolean;
  readonly adminRouteEnabled: boolean;
  readonly catalog?: readonly AssessmentCatalogEntry[];
  readonly nowFn?: () => string;
}

export interface TrophyServiceResult<T = unknown> {
  readonly status: number;
  readonly body: T;
}

export interface TrophyServicePublicStatus {
  readonly autoGrantEnabledInProduction: boolean;
  readonly dec01VisualCategoriesDefined: false;
  readonly authConfigured: boolean;
  readonly storageEnabled: boolean;
  readonly gradingEnabled: boolean;
  readonly adminRouteEnabled: boolean;
  readonly integrationGuard: TrophyIntegrationGuardStatus;
  readonly disabledReasons: readonly string[];
}

function findForbiddenKeys(payload: Record<string, unknown>, forbiddenSet: ReadonlySet<string>): string[] {
  return Object.keys(payload).filter((key) => forbiddenSet.has(key));
}

function buildDeterministicServerVerificationId(
  userId: string,
  assessmentId: string,
  attemptId: string,
  serverAttemptHash: string
): string {
  const hash = crypto
    .createHash('sha256')
    .update(`${userId}\0${assessmentId}\0${attemptId}\0${serverAttemptHash}`)
    .digest('hex')
    .slice(0, 40);
  return `srv_ver_${hash}`;
}

export class TrophyServerService {
  private readonly tokenVerifier: FirebaseTokenVerifier;
  private readonly store: TrophyStore;
  private readonly grader: ServerAssessmentGrader;
  private readonly config: TrophyServiceConfig;
  private readonly nowFn: () => string;

  constructor(options: {
    tokenVerifier: FirebaseTokenVerifier;
    store: TrophyStore;
    grader: ServerAssessmentGrader;
    config: TrophyServiceConfig;
  }) {
    this.tokenVerifier = options.tokenVerifier;
    this.store = options.store;
    this.grader = options.grader;
    this.config = options.config;
    this.nowFn = options.config.nowFn ?? (() => new Date().toISOString());
  }

  getStatus(): TrophyServicePublicStatus {
    const disabledReasons: string[] = [];
    if (!this.config.autoGrantEnabled) {
      disabledReasons.push(TROPHY_INTEGRATION_GUARD.reason);
    }
    if (!this.tokenVerifier.isConfigured()) {
      disabledReasons.push('Verificación de ID tokens Firebase no configurada.');
    }
    const storeReason = this.store.getDisabledReason();
    if (storeReason) {
      disabledReasons.push(storeReason);
    }
    const graderReason = this.grader.getDisabledReason();
    if (graderReason) {
      disabledReasons.push(graderReason);
    }
    if (!this.config.adminRouteEnabled) {
      disabledReasons.push('La ruta administrativa de ajustes y revocaciones está deshabilitada por defecto.');
    }

    return {
      autoGrantEnabledInProduction: false,
      dec01VisualCategoriesDefined: false,
      authConfigured: this.tokenVerifier.isConfigured(),
      storageEnabled: this.store.isEnabled(),
      gradingEnabled: this.grader.isEnabled(),
      adminRouteEnabled: this.config.adminRouteEnabled,
      integrationGuard: TROPHY_INTEGRATION_GUARD,
      disabledReasons,
    };
  }

  async submitAttempt(params: {
    authorizationHeader: string | undefined;
    rawBody: unknown;
  }): Promise<TrophyServiceResult> {
    try {
      // 1. Verificar identidad desde ID token Firebase en servidor (nunca userId del cliente)
      const principal = await this.tokenVerifier.verifyBearerToken(params.authorizationHeader);

      // 2. Validar payload y bloquear cualquier campo de confianza/resultado enviado por cliente
      if (!params.rawBody || typeof params.rawBody !== 'object' || Array.isArray(params.rawBody)) {
        return {
          status: 400,
          body: { error: 'BAD_REQUEST', message: 'El cuerpo de la solicitud debe ser un objeto JSON.' },
        };
      }

      const payload = params.rawBody as Record<string, unknown>;
      const forbiddenKeys = findForbiddenKeys(payload, FORBIDDEN_CLIENT_ATTEMPT_FIELDS);
      if (forbiddenKeys.length > 0) {
        return {
          status: 400,
          body: {
            error: 'FORBIDDEN_CLIENT_TRUST_FIELDS',
            message: `No se aceptan campos de identidad, nota, categoría ni verificación enviados por el cliente (${forbiddenKeys.join(', ')}).`,
          },
        };
      }

      // 3. Verificar límites de habilitación en servidor antes de calificar/persistir
      if (!this.config.autoGrantEnabled) {
        return {
          status: 503,
          body: {
            error: 'AUTO_GRANT_DISABLED',
            message: TROPHY_INTEGRATION_GUARD.reason,
            integrationGuard: TROPHY_INTEGRATION_GUARD,
          },
        };
      }

      if (!this.grader.isEnabled()) {
        return {
          status: 503,
          body: {
            error: 'GRADING_SOURCE_DISABLED',
            message: this.grader.getDisabledReason() ?? 'Fuente de calificación en servidor no habilitada.',
          },
        };
      }

      if (!this.store.isEnabled()) {
        return {
          status: 503,
          body: {
            error: 'STORAGE_NOT_CONFIGURED',
            message: this.store.getDisabledReason() ?? 'Almacenamiento de trofeos en servidor no configurado.',
          },
        };
      }

      const assessmentId = typeof payload.assessmentId === 'string' ? payload.assessmentId.trim() : '';
      const attemptId = typeof payload.attemptId === 'string' ? payload.attemptId.trim() : '';
      const catalogVersion = typeof payload.catalogVersion === 'string' ? payload.catalogVersion.trim() : '';

      if (!SAFE_ID_REGEX.test(assessmentId) || !SAFE_ID_REGEX.test(attemptId) || !catalogVersion) {
        return {
          status: 400,
          body: {
            error: 'INVALID_ATTEMPT_IDENTIFIERS',
            message: 'Se requieren assessmentId, attemptId (alfanuméricos/guiones <=64) y catalogVersion válidos.',
          },
        };
      }

      // 4. Calificar exclusivamente en el servidor con respuestas enviadas por el usuario
      const gradingOutcome = await this.grader.gradeAttempt({
        assessmentId,
        catalogVersion,
        answers: (payload.answers ?? {}) as Record<string, unknown>,
      });

      // 5. Construir intento verificado dentro del límite confiable del servidor
      const verifiedAt = gradingOutcome.gradedAt;
      const verifiedAttempt: VerifiedAssessmentAttemptInput = {
        userId: principal.uid,
        assessmentId: gradingOutcome.assessmentId,
        attemptId,
        scale: gradingOutcome.scale,
        score: gradingOutcome.score,
        evaluatedAt: verifiedAt,
        evidence: {
          sourceType: 'server_graded_attempt',
          verificationId: buildDeterministicServerVerificationId(
            principal.uid,
            gradingOutcome.assessmentId,
            attemptId,
            gradingOutcome.serverAttemptHash
          ),
          verifiedAt,
          issuer: 'pharmatech-trophy-server',
          serverAttemptHash: gradingOutcome.serverAttemptHash,
        },
      };

      // 6. Registrar transaccionalmente y recalcular estado de trofeos + hitos 10/20
      const stored = await this.store.recordVerifiedAttemptAndRecompute({
        attempt: verifiedAttempt,
        catalogVersion: gradingOutcome.catalogVersion,
        catalog: this.config.catalog,
      });

      return {
        status: stored.idempotentReplay ? 200 : 201,
        body: {
          idempotentReplay: stored.idempotentReplay,
          attemptDocId: stored.attemptDocId,
          grading: {
            assessmentId: gradingOutcome.assessmentId,
            catalogVersion: gradingOutcome.catalogVersion,
            scale: gradingOutcome.scale,
            score: gradingOutcome.score,
            passingScore: gradingOutcome.passingScore,
            passed: gradingOutcome.passed,
          },
          trophyState: stored.userState,
        },
      };
    } catch (err) {
      return this.mapErrorToResponse(err);
    }
  }

  async applyAdjustment(params: {
    authorizationHeader: string | undefined;
    rawBody: unknown;
  }): Promise<TrophyServiceResult> {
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

      // Autorización administrativa estricta comprobada en servidor (token verificado + email_verified)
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
            message: 'La ruta de ajustes y revocaciones permanece deshabilitada hasta configurar almacenamiento y auditoría de servidor.',
          },
        };
      }

      if (!this.store.isEnabled()) {
        return {
          status: 503,
          body: {
            error: 'STORAGE_NOT_CONFIGURED',
            message: this.store.getDisabledReason() ?? 'Almacenamiento de trofeos en servidor no configurado.',
          },
        };
      }

      const adjustmentId = typeof payload.adjustmentId === 'string' ? payload.adjustmentId.trim() : '';
      const targetUserId = typeof payload.userId === 'string' ? payload.userId.trim() : '';
      const assessmentId = typeof payload.assessmentId === 'string' ? payload.assessmentId.trim() : '';
      const targetAttemptId = typeof payload.targetAttemptId === 'string' ? payload.targetAttemptId.trim() : '';
      const action = payload.action;
      const reason = typeof payload.reason === 'string' ? payload.reason.trim() : '';
      const referenceId = typeof payload.referenceId === 'string' ? payload.referenceId.trim() : '';

      if (
        !SAFE_ID_REGEX.test(adjustmentId) ||
        !targetUserId ||
        !SAFE_ID_REGEX.test(assessmentId) ||
        !SAFE_ID_REGEX.test(targetAttemptId) ||
        (action !== 'correction' && action !== 'revocation') ||
        reason.length < 3 ||
        referenceId.length < 3
      ) {
        return {
          status: 400,
          body: {
            error: 'INVALID_ADJUSTMENT_PAYLOAD',
            message: 'Se requieren adjustmentId, userId, assessmentId, targetAttemptId, action, reason y referenceId válidos.',
          },
        };
      }

      const authorizedAt = this.nowFn();
      const verificationHash = crypto
        .createHash('sha256')
        .update(`${adjustmentId}\0${targetUserId}\0${assessmentId}\0${targetAttemptId}\0${referenceId}`)
        .digest('hex')
        .slice(0, 40);

      const adjustment: AuthorizedAssessmentAdjustmentInput = {
        adjustmentId,
        userId: targetUserId,
        assessmentId,
        targetAttemptId,
        action,
        reason,
        referenceId,
        authorizedAt,
        authorizedBy: principal.email ?? principal.uid,
        evidence: {
          sourceType: 'trusted_admin_audit',
          verificationId: `adm_ver_${verificationHash}`,
          verifiedAt: authorizedAt,
          issuer: 'pharmatech-trophy-admin-server',
        },
        ...(action === 'correction' && typeof payload.correctedScale === 'string'
          ? { correctedScale: payload.correctedScale as AuthorizedAssessmentAdjustmentInput['correctedScale'] }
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
          trophyState: stored.userState,
        },
      };
    } catch (err) {
      return this.mapErrorToResponse(err);
    }
  }

  async getMyTrophies(params: {
    authorizationHeader: string | undefined;
  }): Promise<TrophyServiceResult<{ trophySummary: StoredUserTrophySnapshot | null } | Record<string, unknown>>> {
    try {
      const principal = await this.tokenVerifier.verifyBearerToken(params.authorizationHeader);

      if (!this.store.isEnabled()) {
        return {
          status: 503,
          body: {
            error: 'STORAGE_NOT_CONFIGURED',
            message: this.store.getDisabledReason() ?? 'Almacenamiento de trofeos en servidor no configurado.',
          },
        };
      }

      const trophySummary = await this.store.getUserTrophySummary(principal.uid);
      return {
        status: 200,
        body: {
          userId: principal.uid,
          trophySummary,
        },
      };
    } catch (err) {
      return this.mapErrorToResponse(err);
    }
  }

  private mapErrorToResponse(err: unknown): TrophyServiceResult<Record<string, unknown>> {
    if (err instanceof TokenVerificationError) {
      return {
        status: err.httpStatus,
        body: { error: err.code, message: err.message },
      };
    }
    if (err instanceof ServerGradingError) {
      return {
        status: err.httpStatus,
        body: { error: err.code, message: err.message },
      };
    }
    if (err instanceof TrophyStoreError) {
      return {
        status: err.httpStatus,
        body: { error: err.code, message: err.message },
      };
    }
    return {
      status: 500,
      body: { error: 'INTERNAL_TROPHY_ERROR', message: 'Error interno al procesar la solicitud de trofeos.' },
    };
  }
}

export function createDefaultProductionTrophyService(env: NodeJS.ProcessEnv = process.env): TrophyServerService {
  return new TrophyServerService({
    tokenVerifier: new FirebaseAdminTokenVerifier({
      adminEmail: env.TROPHY_ADMIN_EMAIL,
    }),
    store: createProductionTrophyStore(env),
    grader: new DisabledProductionGrader(),
    config: {
      // Mantiene desactivada la concesión automática en producción hasta contar con
      // almacenamiento IAM, calificación privada en servidor y configuración verificada.
      autoGrantEnabled: false,
      adminRouteEnabled: false,
    },
  });
}

export type { UserTrophyState };
