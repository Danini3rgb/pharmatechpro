import crypto from 'crypto';
import type { Firestore } from 'firebase-admin/firestore';
import type {
  ActiveTrophyRecord,
  AssessmentCatalogEntry,
  AuthorizedAssessmentAdjustmentInput,
  CollectionMilestone,
  RevokedTrophyRecord,
  UserTrophyState,
  VerifiedAssessmentAttemptInput,
} from '../../types/trophies.ts';
import { evaluateTrophiesForUser } from '../../services/trophyRules.ts';
import { getFirebaseAdminFirestoreIfEnabled } from './firebaseAdminApp.ts';

export const TROPHY_COLLECTIONS = {
  verifiedAttempts: 'verifiedAssessmentAttempts',
  userTrophies: 'userTrophies',
  trophiesSubcollection: 'trophies',
  trophyAdjustments: 'trophyAdjustments',
} as const;

export type TrophyStoreErrorCode =
  | 'STORAGE_NOT_CONFIGURED'
  | 'CONFLICTING_DUPLICATE_ATTEMPT'
  | 'CONFLICTING_DUPLICATE_ADJUSTMENT'
  | 'ADJUSTMENT_TARGET_NOT_FOUND'
  | 'INVALID_STORE_RECORD';

export class TrophyStoreError extends Error {
  readonly code: TrophyStoreErrorCode;
  readonly httpStatus: number;

  constructor(code: TrophyStoreErrorCode, httpStatus: number, message: string) {
    super(message);
    this.name = 'TrophyStoreError';
    this.code = code;
    this.httpStatus = httpStatus;
  }
}

export interface StoredVerifiedAttemptDoc extends VerifiedAssessmentAttemptInput {
  readonly attemptDocId: string;
  readonly catalogVersion: string;
  readonly passingScore: number;
  readonly passed: boolean;
  readonly effectiveScore: number;
  readonly isRevoked: boolean;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface StoredUserTrophySummaryDoc {
  readonly userId: string;
  readonly activeTrophyCount: number;
  readonly distinctPassedAssessmentsCount: number;
  readonly collectionMilestones: readonly [CollectionMilestone, CollectionMilestone];
  readonly visualCategoryStatus: 'unassigned_pending_dec_01';
  readonly updatedAt: string;
}

export interface StoredUserTrophyRecordDoc {
  readonly userId: string;
  readonly assessmentId: string;
  readonly assessmentTitle: string;
  readonly kind: ActiveTrophyRecord['kind'];
  readonly status: 'active' | 'revoked';
  readonly supportingAttemptId: string | null;
  readonly supportingVerificationId: string | null;
  readonly scale: ActiveTrophyRecord['scale'];
  readonly effectiveScore: number;
  readonly passingScore: number;
  readonly evaluatedAt: string;
  readonly visualCategory: null;
  readonly visualCategoryStatus: 'unassigned_pending_dec_01';
  readonly lastRevocationReferenceId: string | null;
  readonly history: ActiveTrophyRecord['history'];
  readonly updatedAt: string;
}

export interface StoredTrophyAdjustmentDoc extends AuthorizedAssessmentAdjustmentInput {
  readonly adjustmentDocId: string;
  readonly previousScore: number;
  readonly newScore: number;
  readonly previousPassed: boolean;
  readonly newPassed: boolean;
  readonly createdAt: string;
}

export interface StoredUserTrophySnapshot {
  readonly summary: StoredUserTrophySummaryDoc;
  readonly trophies: readonly StoredUserTrophyRecordDoc[];
}

export interface RecordAttemptStoreInput {
  readonly attempt: VerifiedAssessmentAttemptInput;
  readonly catalogVersion: string;
  readonly catalog?: readonly AssessmentCatalogEntry[];
}

export interface RecordAttemptStoreOutput {
  readonly idempotentReplay: boolean;
  readonly attemptDocId: string;
  readonly userState: UserTrophyState;
  readonly storedSummary: StoredUserTrophySummaryDoc;
}

export interface ApplyAdjustmentStoreInput {
  readonly adjustment: AuthorizedAssessmentAdjustmentInput;
  readonly catalog?: readonly AssessmentCatalogEntry[];
}

export interface ApplyAdjustmentStoreOutput {
  readonly idempotentReplay: boolean;
  readonly adjustmentDocId: string;
  readonly userState: UserTrophyState;
  readonly storedSummary: StoredUserTrophySummaryDoc;
}

export interface TrophyStore {
  isEnabled(): boolean;
  getDisabledReason(): string | null;
  recordVerifiedAttemptAndRecompute(input: RecordAttemptStoreInput): Promise<RecordAttemptStoreOutput>;
  applyAuthorizedAdjustmentAndRecompute(input: ApplyAdjustmentStoreInput): Promise<ApplyAdjustmentStoreOutput>;
  getUserTrophySummary(userId: string): Promise<StoredUserTrophySnapshot | null>;
}

/**
 * Genera IDs deterministas seguros para documentos Firestore (`^[a-zA-Z0-9_-]+$`, <= 52 chars).
 */
export function buildAttemptDocId(userId: string, assessmentId: string, attemptId: string): string {
  const hash = crypto
    .createHash('sha256')
    .update(`${userId.trim()}\0${assessmentId.trim()}\0${attemptId.trim()}`)
    .digest('hex')
    .slice(0, 48);
  return `att_${hash}`;
}

export function buildAdjustmentDocId(
  userId: string,
  assessmentId: string,
  targetAttemptId: string,
  adjustmentId: string
): string {
  const hash = crypto
    .createHash('sha256')
    .update(`${userId.trim()}\0${assessmentId.trim()}\0${targetAttemptId.trim()}\0${adjustmentId.trim()}`)
    .digest('hex')
    .slice(0, 48);
  return `adj_${hash}`;
}

function isSameAttemptLogicalPayload(
  existing: StoredVerifiedAttemptDoc,
  incoming: VerifiedAssessmentAttemptInput,
  catalogVersion: string
): boolean {
  return (
    existing.userId === incoming.userId &&
    existing.assessmentId === incoming.assessmentId &&
    existing.attemptId === incoming.attemptId &&
    existing.scale === incoming.scale &&
    existing.score === incoming.score &&
    existing.catalogVersion === catalogVersion &&
    (existing.evidence.serverAttemptHash ?? '') === (incoming.evidence.serverAttemptHash ?? '')
  );
}

function isSameAdjustmentLogicalPayload(
  existing: StoredTrophyAdjustmentDoc,
  incoming: AuthorizedAssessmentAdjustmentInput
): boolean {
  return (
    existing.adjustmentId === incoming.adjustmentId &&
    existing.userId === incoming.userId &&
    existing.assessmentId === incoming.assessmentId &&
    existing.targetAttemptId === incoming.targetAttemptId &&
    existing.action === incoming.action &&
    existing.reason === incoming.reason &&
    existing.referenceId === incoming.referenceId &&
    existing.correctedScale === incoming.correctedScale &&
    existing.correctedScore === incoming.correctedScore
  );
}

function buildSummaryDoc(userState: UserTrophyState, nowIso: string): StoredUserTrophySummaryDoc {
  return {
    userId: userState.userId,
    activeTrophyCount: userState.activeTrophyCount,
    distinctPassedAssessmentsCount: userState.distinctPassedAssessmentsCount,
    collectionMilestones: userState.collectionMilestones,
    visualCategoryStatus: 'unassigned_pending_dec_01',
    updatedAt: nowIso,
  };
}

function buildTrophyRecordDocs(
  userState: UserTrophyState,
  attemptMap: ReadonlyMap<string, StoredVerifiedAttemptDoc>,
  nowIso: string
): StoredUserTrophyRecordDoc[] {
  const docs: StoredUserTrophyRecordDoc[] = [];

  for (const active of userState.activeTrophies) {
    docs.push({
      userId: active.userId,
      assessmentId: active.assessmentId,
      assessmentTitle: active.assessmentTitle,
      kind: active.kind,
      status: 'active',
      supportingAttemptId: active.supportingAttemptId,
      supportingVerificationId: active.supportingVerificationId,
      scale: active.scale,
      effectiveScore: active.effectiveScore,
      passingScore: active.passingScore,
      evaluatedAt: active.evaluatedAt,
      visualCategory: null,
      visualCategoryStatus: 'unassigned_pending_dec_01',
      lastRevocationReferenceId: null,
      history: active.history,
      updatedAt: nowIso,
    });
  }

  for (const revoked of userState.revokedTrophies as readonly RevokedTrophyRecord[]) {
    const sampleAttempt = [...attemptMap.values()].find(
      (a) => a.assessmentId === revoked.assessmentId && revoked.revokedAttemptIds.includes(a.attemptId)
    );
    const lastHist = revoked.history[revoked.history.length - 1];
    docs.push({
      userId: revoked.userId,
      assessmentId: revoked.assessmentId,
      assessmentTitle: revoked.assessmentId,
      kind: 'assessment_module',
      status: 'revoked',
      supportingAttemptId: null,
      supportingVerificationId: null,
      scale: sampleAttempt?.scale ?? 'percentage',
      effectiveScore: lastHist?.newScore ?? sampleAttempt?.effectiveScore ?? 0,
      passingScore: sampleAttempt?.passingScore ?? 0,
      evaluatedAt: sampleAttempt?.evaluatedAt ?? revoked.lastRevokedAt,
      visualCategory: null,
      visualCategoryStatus: 'unassigned_pending_dec_01',
      lastRevocationReferenceId: revoked.lastRevocationReferenceId,
      history: revoked.history,
      updatedAt: nowIso,
    });
  }

  return docs;
}

/**
 * Almacén explícitamente deshabilitado cuando no hay almacenamiento configurado/compatible.
 */
export class DisabledTrophyStore implements TrophyStore {
  private readonly reason: string;

  constructor(reason: string) {
    this.reason = reason;
  }

  isEnabled(): boolean {
    return false;
  }

  getDisabledReason(): string {
    return this.reason;
  }

  async recordVerifiedAttemptAndRecompute(): Promise<RecordAttemptStoreOutput> {
    throw new TrophyStoreError('STORAGE_NOT_CONFIGURED', 503, this.reason);
  }

  async applyAuthorizedAdjustmentAndRecompute(): Promise<ApplyAdjustmentStoreOutput> {
    throw new TrophyStoreError('STORAGE_NOT_CONFIGURED', 503, this.reason);
  }

  async getUserTrophySummary(): Promise<StoredUserTrophySnapshot | null> {
    throw new TrophyStoreError('STORAGE_NOT_CONFIGURED', 503, this.reason);
  }
}

/**
 * Doble de prueba transaccional en memoria para verificar unicidad, idempotencia,
 * concurrencia por usuario, ajustes auditables e hitos 10/20 sin tocar producción.
 */
export class InMemoryTrophyStore implements TrophyStore {
  private readonly attempts = new Map<string, StoredVerifiedAttemptDoc>();
  private readonly adjustments = new Map<string, StoredTrophyAdjustmentDoc>();
  private readonly summaries = new Map<string, StoredUserTrophySummaryDoc>();
  private readonly trophiesByUser = new Map<string, Map<string, StoredUserTrophyRecordDoc>>();
  private readonly userLocks = new Map<string, Promise<void>>();
  private readonly nowFn: () => string;

  constructor(options: { nowFn?: () => string } = {}) {
    this.nowFn = options.nowFn ?? (() => new Date().toISOString());
  }

  isEnabled(): boolean {
    return true;
  }

  getDisabledReason(): string | null {
    return null;
  }

  private async runInUserTransaction<T>(userId: string, fn: () => Promise<T>): Promise<T> {
    const previous = this.userLocks.get(userId) ?? Promise.resolve();
    let release!: () => void;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const nextChain = previous.then(() => gate);
    this.userLocks.set(userId, nextChain);

    await previous;
    try {
      // Pequeña cesión de microtarea para ejercitar intercalación en pruebas concurrentes
      await Promise.resolve();
      return await fn();
    } finally {
      release();
      if (this.userLocks.get(userId) === nextChain) {
        this.userLocks.delete(userId);
      }
    }
  }

  private getUserAttempts(userId: string): StoredVerifiedAttemptDoc[] {
    return [...this.attempts.values()].filter((a) => a.userId === userId);
  }

  private getUserAdjustments(userId: string): StoredTrophyAdjustmentDoc[] {
    return [...this.adjustments.values()].filter((a) => a.userId === userId);
  }

  private persistRecomputedState(
    userId: string,
    userState: UserTrophyState,
    userAttempts: readonly StoredVerifiedAttemptDoc[],
    nowIso: string
  ): StoredUserTrophySummaryDoc {
    const summary = buildSummaryDoc(userState, nowIso);
    this.summaries.set(userId, summary);

    const attemptMap = new Map(userAttempts.map((a) => [a.attemptId, a]));
    const trophyDocs = buildTrophyRecordDocs(userState, attemptMap, nowIso);
    const nextSubMap = new Map<string, StoredUserTrophyRecordDoc>();
    for (const doc of trophyDocs) {
      nextSubMap.set(doc.assessmentId, doc);
    }
    this.trophiesByUser.set(userId, nextSubMap);
    return summary;
  }

  async recordVerifiedAttemptAndRecompute(input: RecordAttemptStoreInput): Promise<RecordAttemptStoreOutput> {
    const { attempt, catalogVersion, catalog } = input;
    const attemptDocId = buildAttemptDocId(attempt.userId, attempt.assessmentId, attempt.attemptId);

    return this.runInUserTransaction(attempt.userId, async () => {
      const existing = this.attempts.get(attemptDocId);
      const userAttemptsBefore = this.getUserAttempts(attempt.userId);
      const userAdjustments = this.getUserAdjustments(attempt.userId);

      if (existing) {
        if (!isSameAttemptLogicalPayload(existing, attempt, catalogVersion)) {
          throw new TrophyStoreError(
            'CONFLICTING_DUPLICATE_ATTEMPT',
            409,
            `El intento '${attempt.attemptId}' ya existe con datos distintos.`
          );
        }
        const replayState = evaluateTrophiesForUser(attempt.userId, {
          attempts: userAttemptsBefore,
          adjustments: userAdjustments,
          catalog,
        });
        const existingSummary =
          this.summaries.get(attempt.userId) ?? buildSummaryDoc(replayState, existing.updatedAt);
        return {
          idempotentReplay: true,
          attemptDocId,
          userState: replayState,
          storedSummary: existingSummary,
        };
      }

      const nextAttempts = [...userAttemptsBefore, attempt];
      const nextState = evaluateTrophiesForUser(attempt.userId, {
        attempts: nextAttempts,
        adjustments: userAdjustments,
        catalog,
      });

      const rejectedThisAttempt = nextState.rejectedRecords.find(
        (r) => r.recordType === 'attempt' && r.recordId === attempt.attemptId
      );
      if (rejectedThisAttempt) {
        throw new TrophyStoreError('INVALID_STORE_RECORD', 400, rejectedThisAttempt.detail);
      }

      const nowIso = this.nowFn();
      const activeForAssessment = nextState.activeTrophies.find((t) => t.assessmentId === attempt.assessmentId);
      const passingScore =
        activeForAssessment?.passingScore ??
        nextState.nonPassingAttempts.find((n) => n.attemptId === attempt.attemptId)?.passingScore ??
        0;

      const storedAttempt: StoredVerifiedAttemptDoc = {
        ...attempt,
        attemptDocId,
        catalogVersion,
        passingScore,
        passed: attempt.score >= passingScore,
        effectiveScore: attempt.score,
        isRevoked: false,
        createdAt: nowIso,
        updatedAt: nowIso,
      };

      this.attempts.set(attemptDocId, storedAttempt);
      const allUserAttempts = [...userAttemptsBefore, storedAttempt];
      const storedSummary = this.persistRecomputedState(attempt.userId, nextState, allUserAttempts, nowIso);

      return {
        idempotentReplay: false,
        attemptDocId,
        userState: nextState,
        storedSummary,
      };
    });
  }

  async applyAuthorizedAdjustmentAndRecompute(input: ApplyAdjustmentStoreInput): Promise<ApplyAdjustmentStoreOutput> {
    const { adjustment, catalog } = input;
    const adjustmentDocId = buildAdjustmentDocId(
      adjustment.userId,
      adjustment.assessmentId,
      adjustment.targetAttemptId,
      adjustment.adjustmentId
    );
    const targetAttemptDocId = buildAttemptDocId(
      adjustment.userId,
      adjustment.assessmentId,
      adjustment.targetAttemptId
    );

    return this.runInUserTransaction(adjustment.userId, async () => {
      const targetAttempt = this.attempts.get(targetAttemptDocId);
      if (!targetAttempt) {
        throw new TrophyStoreError(
          'ADJUSTMENT_TARGET_NOT_FOUND',
          404,
          `No existe intento verificado '${adjustment.targetAttemptId}' para aplicar ajuste.`
        );
      }

      const userAttempts = this.getUserAttempts(adjustment.userId);
      const userAdjustmentsBefore = this.getUserAdjustments(adjustment.userId);
      const existingAdj = this.adjustments.get(adjustmentDocId);

      if (existingAdj) {
        if (!isSameAdjustmentLogicalPayload(existingAdj, adjustment)) {
          throw new TrophyStoreError(
            'CONFLICTING_DUPLICATE_ADJUSTMENT',
            409,
            `El ajuste '${adjustment.adjustmentId}' ya existe con datos en conflicto.`
          );
        }
        const replayState = evaluateTrophiesForUser(adjustment.userId, {
          attempts: userAttempts,
          adjustments: userAdjustmentsBefore,
          catalog,
        });
        const existingSummary =
          this.summaries.get(adjustment.userId) ?? buildSummaryDoc(replayState, existingAdj.createdAt);
        return {
          idempotentReplay: true,
          adjustmentDocId,
          userState: replayState,
          storedSummary: existingSummary,
        };
      }

      const nextAdjustments = [...userAdjustmentsBefore, adjustment];
      const nextState = evaluateTrophiesForUser(adjustment.userId, {
        attempts: userAttempts,
        adjustments: nextAdjustments,
        catalog,
      });

      const rejectedThisAdj = nextState.rejectedRecords.find(
        (r) => r.recordType === 'adjustment' && r.recordId === adjustment.adjustmentId
      );
      if (rejectedThisAdj) {
        throw new TrophyStoreError('INVALID_STORE_RECORD', 400, rejectedThisAdj.detail);
      }

      const nowIso = this.nowFn();
      const previousScore = targetAttempt.effectiveScore;
      const previousPassed = !targetAttempt.isRevoked && previousScore >= targetAttempt.passingScore;
      const nextRevoked = adjustment.action === 'revocation' ? true : targetAttempt.isRevoked;
      const nextScore =
        adjustment.action === 'correction' && adjustment.correctedScore !== undefined
          ? adjustment.correctedScore
          : previousScore;
      const nextPassed = !nextRevoked && nextScore >= targetAttempt.passingScore;

      const updatedAttempt: StoredVerifiedAttemptDoc = {
        ...targetAttempt,
        effectiveScore: nextScore,
        isRevoked: nextRevoked,
        updatedAt: nowIso,
      };
      this.attempts.set(targetAttemptDocId, updatedAttempt);

      const storedAdj: StoredTrophyAdjustmentDoc = {
        ...adjustment,
        adjustmentDocId,
        previousScore,
        newScore: nextScore,
        previousPassed,
        newPassed: nextPassed,
        createdAt: nowIso,
      };
      this.adjustments.set(adjustmentDocId, storedAdj);

      const refreshedAttempts = userAttempts.map((a) =>
        a.attemptDocId === targetAttemptDocId ? updatedAttempt : a
      );
      const storedSummary = this.persistRecomputedState(adjustment.userId, nextState, refreshedAttempts, nowIso);

      return {
        idempotentReplay: false,
        adjustmentDocId,
        userState: nextState,
        storedSummary,
      };
    });
  }

  async getUserTrophySummary(userId: string): Promise<StoredUserTrophySnapshot | null> {
    const summary = this.summaries.get(userId);
    if (!summary) return null;
    const subMap = this.trophiesByUser.get(userId);
    return {
      summary,
      trophies: subMap ? [...subMap.values()] : [],
    };
  }
}

/**
 * Almacén transaccional en Cloud Firestore mediante Firebase Admin SDK.
 * Requiere confirmación explícita de entorno compatible con IAM (proyecto propio con roles/datastore.user).
 */
export class FirestoreAdminTrophyStore implements TrophyStore {
  private readonly db: Firestore;

  constructor(db: Firestore) {
    this.db = db;
  }

  isEnabled(): boolean {
    return true;
  }

  getDisabledReason(): string | null {
    return null;
  }

  async recordVerifiedAttemptAndRecompute(input: RecordAttemptStoreInput): Promise<RecordAttemptStoreOutput> {
    const { attempt, catalogVersion, catalog } = input;
    const attemptDocId = buildAttemptDocId(attempt.userId, attempt.assessmentId, attempt.attemptId);

    return this.db.runTransaction(async (tx) => {
      const attemptRef = this.db.collection(TROPHY_COLLECTIONS.verifiedAttempts).doc(attemptDocId);
      const attemptsQuery = this.db
        .collection(TROPHY_COLLECTIONS.verifiedAttempts)
        .where('userId', '==', attempt.userId);
      const adjustmentsQuery = this.db
        .collection(TROPHY_COLLECTIONS.trophyAdjustments)
        .where('userId', '==', attempt.userId);
      const summaryRef = this.db.collection(TROPHY_COLLECTIONS.userTrophies).doc(attempt.userId);
      const trophiesColRef = summaryRef.collection(TROPHY_COLLECTIONS.trophiesSubcollection);

      const [existingSnap, attemptsSnap, adjustmentsSnap, summarySnap, trophiesSnap] = await Promise.all([
        tx.get(attemptRef),
        tx.get(attemptsQuery),
        tx.get(adjustmentsQuery),
        tx.get(summaryRef),
        tx.get(trophiesColRef),
      ]);

      const userAttemptsBefore = attemptsSnap.docs.map((d) => d.data() as StoredVerifiedAttemptDoc);
      const userAdjustments = adjustmentsSnap.docs.map((d) => d.data() as StoredTrophyAdjustmentDoc);

      if (existingSnap.exists) {
        const existing = existingSnap.data() as StoredVerifiedAttemptDoc;
        if (!isSameAttemptLogicalPayload(existing, attempt, catalogVersion)) {
          throw new TrophyStoreError(
            'CONFLICTING_DUPLICATE_ATTEMPT',
            409,
            `El intento '${attempt.attemptId}' ya existe con datos distintos.`
          );
        }
        const replayState = evaluateTrophiesForUser(attempt.userId, {
          attempts: userAttemptsBefore,
          adjustments: userAdjustments,
          catalog,
        });
        const storedSummary = summarySnap.exists
          ? (summarySnap.data() as StoredUserTrophySummaryDoc)
          : buildSummaryDoc(replayState, existing.updatedAt);
        return {
          idempotentReplay: true,
          attemptDocId,
          userState: replayState,
          storedSummary,
        };
      }

      const nextState = evaluateTrophiesForUser(attempt.userId, {
        attempts: [...userAttemptsBefore, attempt],
        adjustments: userAdjustments,
        catalog,
      });

      const rejectedThisAttempt = nextState.rejectedRecords.find(
        (r) => r.recordType === 'attempt' && r.recordId === attempt.attemptId
      );
      if (rejectedThisAttempt) {
        throw new TrophyStoreError('INVALID_STORE_RECORD', 400, rejectedThisAttempt.detail);
      }

      const nowIso = new Date().toISOString();
      const activeForAssessment = nextState.activeTrophies.find((t) => t.assessmentId === attempt.assessmentId);
      const passingScore =
        activeForAssessment?.passingScore ??
        nextState.nonPassingAttempts.find((n) => n.attemptId === attempt.attemptId)?.passingScore ??
        0;

      const storedAttempt: StoredVerifiedAttemptDoc = {
        ...attempt,
        attemptDocId,
        catalogVersion,
        passingScore,
        passed: attempt.score >= passingScore,
        effectiveScore: attempt.score,
        isRevoked: false,
        createdAt: nowIso,
        updatedAt: nowIso,
      };

      const storedSummary = buildSummaryDoc(nextState, nowIso);
      const attemptMap = new Map([...userAttemptsBefore, storedAttempt].map((a) => [a.attemptId, a]));
      const nextTrophyDocs = buildTrophyRecordDocs(nextState, attemptMap, nowIso);
      const nextTrophyIds = new Set(nextTrophyDocs.map((d) => d.assessmentId));

      tx.set(attemptRef, storedAttempt);
      tx.set(summaryRef, storedSummary);
      for (const trophyDoc of nextTrophyDocs) {
        tx.set(trophiesColRef.doc(trophyDoc.assessmentId), trophyDoc);
      }
      for (const prevDoc of trophiesSnap.docs) {
        if (!nextTrophyIds.has(prevDoc.id)) {
          tx.delete(prevDoc.ref);
        }
      }

      return {
        idempotentReplay: false,
        attemptDocId,
        userState: nextState,
        storedSummary,
      };
    });
  }

  async applyAuthorizedAdjustmentAndRecompute(input: ApplyAdjustmentStoreInput): Promise<ApplyAdjustmentStoreOutput> {
    const { adjustment, catalog } = input;
    const adjustmentDocId = buildAdjustmentDocId(
      adjustment.userId,
      adjustment.assessmentId,
      adjustment.targetAttemptId,
      adjustment.adjustmentId
    );
    const targetAttemptDocId = buildAttemptDocId(
      adjustment.userId,
      adjustment.assessmentId,
      adjustment.targetAttemptId
    );

    return this.db.runTransaction(async (tx) => {
      const adjRef = this.db.collection(TROPHY_COLLECTIONS.trophyAdjustments).doc(adjustmentDocId);
      const targetAttemptRef = this.db.collection(TROPHY_COLLECTIONS.verifiedAttempts).doc(targetAttemptDocId);
      const attemptsQuery = this.db
        .collection(TROPHY_COLLECTIONS.verifiedAttempts)
        .where('userId', '==', adjustment.userId);
      const adjustmentsQuery = this.db
        .collection(TROPHY_COLLECTIONS.trophyAdjustments)
        .where('userId', '==', adjustment.userId);
      const summaryRef = this.db.collection(TROPHY_COLLECTIONS.userTrophies).doc(adjustment.userId);
      const trophiesColRef = summaryRef.collection(TROPHY_COLLECTIONS.trophiesSubcollection);

      const [existingAdjSnap, targetAttemptSnap, attemptsSnap, adjustmentsSnap, summarySnap, trophiesSnap] =
        await Promise.all([
          tx.get(adjRef),
          tx.get(targetAttemptRef),
          tx.get(attemptsQuery),
          tx.get(adjustmentsQuery),
          tx.get(summaryRef),
          tx.get(trophiesColRef),
        ]);

      if (!targetAttemptSnap.exists) {
        throw new TrophyStoreError(
          'ADJUSTMENT_TARGET_NOT_FOUND',
          404,
          `No existe intento verificado '${adjustment.targetAttemptId}' para aplicar ajuste.`
        );
      }

      const targetAttempt = targetAttemptSnap.data() as StoredVerifiedAttemptDoc;
      const userAttempts = attemptsSnap.docs.map((d) => d.data() as StoredVerifiedAttemptDoc);
      const userAdjustmentsBefore = adjustmentsSnap.docs.map((d) => d.data() as StoredTrophyAdjustmentDoc);

      if (existingAdjSnap.exists) {
        const existingAdj = existingAdjSnap.data() as StoredTrophyAdjustmentDoc;
        if (!isSameAdjustmentLogicalPayload(existingAdj, adjustment)) {
          throw new TrophyStoreError(
            'CONFLICTING_DUPLICATE_ADJUSTMENT',
            409,
            `El ajuste '${adjustment.adjustmentId}' ya existe con datos en conflicto.`
          );
        }
        const replayState = evaluateTrophiesForUser(adjustment.userId, {
          attempts: userAttempts,
          adjustments: userAdjustmentsBefore,
          catalog,
        });
        const storedSummary = summarySnap.exists
          ? (summarySnap.data() as StoredUserTrophySummaryDoc)
          : buildSummaryDoc(replayState, existingAdj.createdAt);
        return {
          idempotentReplay: true,
          adjustmentDocId,
          userState: replayState,
          storedSummary,
        };
      }

      const nextState = evaluateTrophiesForUser(adjustment.userId, {
        attempts: userAttempts,
        adjustments: [...userAdjustmentsBefore, adjustment],
        catalog,
      });

      const rejectedThisAdj = nextState.rejectedRecords.find(
        (r) => r.recordType === 'adjustment' && r.recordId === adjustment.adjustmentId
      );
      if (rejectedThisAdj) {
        throw new TrophyStoreError('INVALID_STORE_RECORD', 400, rejectedThisAdj.detail);
      }

      const nowIso = new Date().toISOString();
      const previousScore = targetAttempt.effectiveScore;
      const previousPassed = !targetAttempt.isRevoked && previousScore >= targetAttempt.passingScore;
      const nextRevoked = adjustment.action === 'revocation' ? true : targetAttempt.isRevoked;
      const nextScore =
        adjustment.action === 'correction' && adjustment.correctedScore !== undefined
          ? adjustment.correctedScore
          : previousScore;
      const nextPassed = !nextRevoked && nextScore >= targetAttempt.passingScore;

      const updatedAttempt: StoredVerifiedAttemptDoc = {
        ...targetAttempt,
        effectiveScore: nextScore,
        isRevoked: nextRevoked,
        updatedAt: nowIso,
      };
      const storedAdj: StoredTrophyAdjustmentDoc = {
        ...adjustment,
        adjustmentDocId,
        previousScore,
        newScore: nextScore,
        previousPassed,
        newPassed: nextPassed,
        createdAt: nowIso,
      };

      const refreshedAttempts = userAttempts.map((a) =>
        a.attemptDocId === targetAttemptDocId ? updatedAttempt : a
      );
      const storedSummary = buildSummaryDoc(nextState, nowIso);
      const attemptMap = new Map(refreshedAttempts.map((a) => [a.attemptId, a]));
      const nextTrophyDocs = buildTrophyRecordDocs(nextState, attemptMap, nowIso);
      const nextTrophyIds = new Set(nextTrophyDocs.map((d) => d.assessmentId));

      tx.set(targetAttemptRef, updatedAttempt);
      tx.set(adjRef, storedAdj);
      tx.set(summaryRef, storedSummary);
      for (const trophyDoc of nextTrophyDocs) {
        tx.set(trophiesColRef.doc(trophyDoc.assessmentId), trophyDoc);
      }
      for (const prevDoc of trophiesSnap.docs) {
        if (!nextTrophyIds.has(prevDoc.id)) {
          tx.delete(prevDoc.ref);
        }
      }

      return {
        idempotentReplay: false,
        adjustmentDocId,
        userState: nextState,
        storedSummary,
      };
    });
  }

  async getUserTrophySummary(userId: string): Promise<StoredUserTrophySnapshot | null> {
    const summaryRef = this.db.collection(TROPHY_COLLECTIONS.userTrophies).doc(userId);
    const [summarySnap, trophiesSnap] = await Promise.all([
      summaryRef.get(),
      summaryRef.collection(TROPHY_COLLECTIONS.trophiesSubcollection).get(),
    ]);
    if (!summarySnap.exists) {
      return null;
    }
    return {
      summary: summarySnap.data() as StoredUserTrophySummaryDoc,
      trophies: trophiesSnap.docs.map((d) => d.data() as StoredUserTrophyRecordDoc),
    };
  }
}

export function createProductionTrophyStore(env: NodeJS.ProcessEnv = process.env): TrophyStore {
  const firestoreState = getFirebaseAdminFirestoreIfEnabled(env);
  if (!firestoreState.enabled) {
    return new DisabledTrophyStore(firestoreState.reason);
  }
  return new FirestoreAdminTrophyStore(firestoreState.db);
}
