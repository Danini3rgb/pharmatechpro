import crypto from 'crypto';
import type { Firestore } from 'firebase-admin/firestore';
import type {
  ActiveSubjectMedalRecord,
  AuthorizedSubjectAdjustmentInput,
  RevokedSubjectMedalRecord,
  SubjectCatalogEntry,
  UserSubjectMedalState,
  VerifiedSubjectApprovalInput,
} from '../../types/subjectMedals.ts';
import { evaluateSubjectMedalsForUser } from '../../services/subjectMedalRules.ts';
import { getFirebaseAdminFirestoreIfEnabled } from '../trophies/firebaseAdminApp.ts';

export const SUBJECT_MEDAL_COLLECTIONS = {
  verifiedApprovals: 'verifiedSubjectApprovals',
  userSubjectMedals: 'userSubjectMedals',
  medalsSubcollection: 'medals',
  adjustments: 'subjectMedalAdjustments',
} as const;

export type SubjectMedalStoreErrorCode =
  | 'STORAGE_NOT_CONFIGURED'
  | 'CONFLICTING_DUPLICATE_APPROVAL'
  | 'CONFLICTING_DUPLICATE_ADJUSTMENT'
  | 'ADJUSTMENT_TARGET_NOT_FOUND'
  | 'INVALID_STORE_RECORD';

export class SubjectMedalStoreError extends Error {
  readonly code: SubjectMedalStoreErrorCode;
  readonly httpStatus: number;

  constructor(code: SubjectMedalStoreErrorCode, httpStatus: number, message: string) {
    super(message);
    this.name = 'SubjectMedalStoreError';
    this.code = code;
    this.httpStatus = httpStatus;
  }
}

export interface StoredVerifiedSubjectApprovalDoc extends VerifiedSubjectApprovalInput {
  readonly approvalDocId: string;
  readonly isRevoked: boolean;
  readonly effectiveScore: number | null;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface StoredUserSubjectMedalSummaryDoc {
  readonly userId: string;
  readonly activeSubjectMedalCount: number;
  readonly approvedSubjectIds: readonly string[];
  readonly incrementsEvaluationTrophyCount: false;
  readonly affectsTrophyMilestones: false;
  readonly updatedAt: string;
}

export interface StoredUserSubjectMedalRecordDoc {
  readonly medalId: string;
  readonly userId: string;
  readonly subjectId: string;
  readonly courseLessonId: string;
  readonly subjectCode: string;
  readonly subjectTitle: string;
  readonly status: 'approved' | 'revoked';
  readonly supportingApprovalReferenceId: string | null;
  readonly supportingVerificationId: string | null;
  readonly evaluatedAt: string;
  readonly effectiveScore: number | null;
  readonly passingScore: number | null;
  readonly lastReferenceId: string;
  readonly lastRevocationReferenceId: string | null;
  readonly history: ActiveSubjectMedalRecord['history'];
  readonly updatedAt: string;
}

export interface StoredSubjectMedalAdjustmentDoc extends AuthorizedSubjectAdjustmentInput {
  readonly adjustmentDocId: string;
  readonly previousStatus: 'approved' | 'rejected';
  readonly newStatus: 'approved' | 'rejected';
  readonly createdAt: string;
}

export interface StoredUserSubjectMedalSnapshot {
  readonly summary: StoredUserSubjectMedalSummaryDoc;
  readonly medals: readonly StoredUserSubjectMedalRecordDoc[];
}

export interface RecordSubjectApprovalStoreInput {
  readonly approval: VerifiedSubjectApprovalInput;
  readonly catalog?: readonly SubjectCatalogEntry[];
}

export interface RecordSubjectApprovalStoreOutput {
  readonly idempotentReplay: boolean;
  readonly isNewMedalGrant: boolean;
  readonly approvalDocId: string;
  readonly userState: UserSubjectMedalState;
  readonly storedSummary: StoredUserSubjectMedalSummaryDoc;
}

export interface ApplySubjectAdjustmentStoreInput {
  readonly adjustment: AuthorizedSubjectAdjustmentInput;
  readonly catalog?: readonly SubjectCatalogEntry[];
}

export interface ApplySubjectAdjustmentStoreOutput {
  readonly idempotentReplay: boolean;
  readonly adjustmentDocId: string;
  readonly userState: UserSubjectMedalState;
  readonly storedSummary: StoredUserSubjectMedalSummaryDoc;
}

export interface SubjectMedalStore {
  isEnabled(): boolean;
  getDisabledReason(): string | null;
  recordVerifiedApprovalAndRecompute(
    input: RecordSubjectApprovalStoreInput
  ): Promise<RecordSubjectApprovalStoreOutput>;
  applyAuthorizedAdjustmentAndRecompute(
    input: ApplySubjectAdjustmentStoreInput
  ): Promise<ApplySubjectAdjustmentStoreOutput>;
  getUserSubjectMedalSummary(userId: string): Promise<StoredUserSubjectMedalSnapshot | null>;
}

export function buildSubjectApprovalDocId(
  userId: string,
  subjectId: string,
  approvalReferenceId: string
): string {
  const hash = crypto
    .createHash('sha256')
    .update(`${userId.trim()}\0${subjectId.trim()}\0${approvalReferenceId.trim()}`)
    .digest('hex')
    .slice(0, 48);
  return `sap_${hash}`;
}

export function buildSubjectAdjustmentDocId(
  userId: string,
  subjectId: string,
  targetApprovalReferenceId: string,
  adjustmentId: string
): string {
  const hash = crypto
    .createHash('sha256')
    .update(
      `${userId.trim()}\0${subjectId.trim()}\0${targetApprovalReferenceId.trim()}\0${adjustmentId.trim()}`
    )
    .digest('hex')
    .slice(0, 48);
  return `sadj_${hash}`;
}

function isSameApprovalLogicalPayload(
  existing: StoredVerifiedSubjectApprovalDoc,
  incoming: VerifiedSubjectApprovalInput
): boolean {
  return (
    existing.userId === incoming.userId &&
    existing.subjectId === incoming.subjectId &&
    existing.approvalReferenceId === incoming.approvalReferenceId &&
    existing.status === incoming.status &&
    existing.passed === incoming.passed &&
    (existing.score ?? null) === (incoming.score ?? null) &&
    existing.evaluatedAt === incoming.evaluatedAt
  );
}

function isSameSubjectAdjustmentLogicalPayload(
  existing: StoredSubjectMedalAdjustmentDoc,
  incoming: AuthorizedSubjectAdjustmentInput
): boolean {
  return (
    existing.adjustmentId === incoming.adjustmentId &&
    existing.userId === incoming.userId &&
    existing.subjectId === incoming.subjectId &&
    existing.targetApprovalReferenceId === incoming.targetApprovalReferenceId &&
    existing.action === incoming.action &&
    existing.reason === incoming.reason &&
    existing.referenceId === incoming.referenceId &&
    existing.correctedStatus === incoming.correctedStatus &&
    existing.correctedPassed === incoming.correctedPassed &&
    existing.correctedScore === incoming.correctedScore
  );
}

function buildSummaryDoc(
  userState: UserSubjectMedalState,
  nowIso: string
): StoredUserSubjectMedalSummaryDoc {
  return {
    userId: userState.userId,
    activeSubjectMedalCount: userState.activeSubjectMedalCount,
    approvedSubjectIds: userState.approvedSubjectIds,
    incrementsEvaluationTrophyCount: false,
    affectsTrophyMilestones: false,
    updatedAt: nowIso,
  };
}

function buildMedalRecordDocs(
  userState: UserSubjectMedalState,
  nowIso: string
): StoredUserSubjectMedalRecordDoc[] {
  const docs: StoredUserSubjectMedalRecordDoc[] = [];

  for (const active of userState.activeMedals) {
    docs.push({
      medalId: active.medalId,
      userId: active.userId,
      subjectId: active.subjectId,
      courseLessonId: active.courseLessonId,
      subjectCode: active.subjectCode,
      subjectTitle: active.subjectTitle,
      status: 'approved',
      supportingApprovalReferenceId: active.supportingApprovalReferenceId,
      supportingVerificationId: active.supportingVerificationId,
      evaluatedAt: active.evaluatedAt,
      effectiveScore: active.effectiveScore,
      passingScore: active.passingScore,
      lastReferenceId: active.lastReferenceId,
      lastRevocationReferenceId: null,
      history: active.history,
      updatedAt: nowIso,
    });
  }

  for (const revoked of userState.revokedMedals as readonly RevokedSubjectMedalRecord[]) {
    docs.push({
      medalId: revoked.medalId,
      userId: revoked.userId,
      subjectId: revoked.subjectId,
      courseLessonId: revoked.courseLessonId,
      subjectCode: revoked.subjectCode,
      subjectTitle: revoked.subjectTitle,
      status: 'revoked',
      supportingApprovalReferenceId: null,
      supportingVerificationId: null,
      evaluatedAt: revoked.evaluatedAt,
      effectiveScore: revoked.effectiveScore,
      passingScore: null,
      lastReferenceId: revoked.lastRevocationReferenceId,
      lastRevocationReferenceId: revoked.lastRevocationReferenceId,
      history: revoked.history,
      updatedAt: nowIso,
    });
  }

  return docs;
}

export class DisabledSubjectMedalStore implements SubjectMedalStore {
  private readonly reason: string;

  constructor(reason: string) {
    this.reason = reason;
  }

  isEnabled(): boolean {
    return false;
  }

  getDisabledReason(): string | null {
    return this.reason;
  }

  async recordVerifiedApprovalAndRecompute(): Promise<RecordSubjectApprovalStoreOutput> {
    throw new SubjectMedalStoreError('STORAGE_NOT_CONFIGURED', 503, this.reason);
  }

  async applyAuthorizedAdjustmentAndRecompute(): Promise<ApplySubjectAdjustmentStoreOutput> {
    throw new SubjectMedalStoreError('STORAGE_NOT_CONFIGURED', 503, this.reason);
  }

  async getUserSubjectMedalSummary(): Promise<StoredUserSubjectMedalSnapshot | null> {
    throw new SubjectMedalStoreError('STORAGE_NOT_CONFIGURED', 503, this.reason);
  }
}

export class InMemorySubjectMedalStore implements SubjectMedalStore {
  private readonly approvals = new Map<string, StoredVerifiedSubjectApprovalDoc>();
  private readonly adjustments = new Map<string, StoredSubjectMedalAdjustmentDoc>();
  private readonly summaries = new Map<string, StoredUserSubjectMedalSummaryDoc>();
  private readonly medalsByUser = new Map<string, Map<string, StoredUserSubjectMedalRecordDoc>>();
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
      await Promise.resolve();
      return await fn();
    } finally {
      release();
      if (this.userLocks.get(userId) === nextChain) {
        this.userLocks.delete(userId);
      }
    }
  }

  private getUserApprovals(userId: string): StoredVerifiedSubjectApprovalDoc[] {
    return [...this.approvals.values()].filter((a) => a.userId === userId);
  }

  private getUserAdjustments(userId: string): StoredSubjectMedalAdjustmentDoc[] {
    return [...this.adjustments.values()].filter((a) => a.userId === userId);
  }

  private persistRecomputedState(
    userId: string,
    userState: UserSubjectMedalState,
    nowIso: string
  ): StoredUserSubjectMedalSummaryDoc {
    const summary = buildSummaryDoc(userState, nowIso);
    this.summaries.set(userId, summary);

    const medalDocs = buildMedalRecordDocs(userState, nowIso);
    const nextSubMap = new Map<string, StoredUserSubjectMedalRecordDoc>();
    for (const doc of medalDocs) {
      nextSubMap.set(doc.subjectId, doc);
    }
    this.medalsByUser.set(userId, nextSubMap);
    return summary;
  }

  async recordVerifiedApprovalAndRecompute(
    input: RecordSubjectApprovalStoreInput
  ): Promise<RecordSubjectApprovalStoreOutput> {
    const { approval, catalog } = input;
    const approvalDocId = buildSubjectApprovalDocId(
      approval.userId,
      approval.subjectId,
      approval.approvalReferenceId
    );

    return this.runInUserTransaction(approval.userId, async () => {
      const existing = this.approvals.get(approvalDocId);
      const userApprovalsBefore = this.getUserApprovals(approval.userId);
      const userAdjustments = this.getUserAdjustments(approval.userId);

      const previousState = evaluateSubjectMedalsForUser(approval.userId, {
        approvals: userApprovalsBefore,
        adjustments: userAdjustments,
        catalog,
      });

      if (existing) {
        if (!isSameApprovalLogicalPayload(existing, approval)) {
          throw new SubjectMedalStoreError(
            'CONFLICTING_DUPLICATE_APPROVAL',
            409,
            `La aprobación '${approval.approvalReferenceId}' ya existe con datos distintos.`
          );
        }
        const existingSummary =
          this.summaries.get(approval.userId) ?? buildSummaryDoc(previousState, existing.updatedAt);
        return {
          idempotentReplay: true,
          isNewMedalGrant: false,
          approvalDocId,
          userState: previousState,
          storedSummary: existingSummary,
        };
      }

      const nextState = evaluateSubjectMedalsForUser(approval.userId, {
        approvals: [...userApprovalsBefore, approval],
        adjustments: userAdjustments,
        catalog,
      });

      const rejectedThisApproval = nextState.rejectedRecords.find(
        (r) => r.recordType === 'approval' && r.recordId === approval.approvalReferenceId
      );
      if (rejectedThisApproval) {
        throw new SubjectMedalStoreError('INVALID_STORE_RECORD', 400, rejectedThisApproval.detail);
      }

      const hadActiveMedalBefore = previousState.activeMedals.some(
        (m) => m.subjectId === approval.subjectId
      );
      const hasActiveMedalNow = nextState.activeMedals.some(
        (m) => m.subjectId === approval.subjectId
      );
      const isNewMedalGrant = !hadActiveMedalBefore && hasActiveMedalNow;

      const nowIso = this.nowFn();
      const storedApproval: StoredVerifiedSubjectApprovalDoc = {
        ...approval,
        approvalDocId,
        isRevoked: false,
        effectiveScore: approval.score ?? null,
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      this.approvals.set(approvalDocId, storedApproval);
      const storedSummary = this.persistRecomputedState(approval.userId, nextState, nowIso);

      return {
        idempotentReplay: false,
        isNewMedalGrant,
        approvalDocId,
        userState: nextState,
        storedSummary,
      };
    });
  }

  async applyAuthorizedAdjustmentAndRecompute(
    input: ApplySubjectAdjustmentStoreInput
  ): Promise<ApplySubjectAdjustmentStoreOutput> {
    const { adjustment, catalog } = input;
    const adjustmentDocId = buildSubjectAdjustmentDocId(
      adjustment.userId,
      adjustment.subjectId,
      adjustment.targetApprovalReferenceId,
      adjustment.adjustmentId
    );
    const targetApprovalDocId = buildSubjectApprovalDocId(
      adjustment.userId,
      adjustment.subjectId,
      adjustment.targetApprovalReferenceId
    );

    return this.runInUserTransaction(adjustment.userId, async () => {
      const targetApproval = this.approvals.get(targetApprovalDocId);
      if (!targetApproval) {
        throw new SubjectMedalStoreError(
          'ADJUSTMENT_TARGET_NOT_FOUND',
          404,
          `No existe aprobación verificada '${adjustment.targetApprovalReferenceId}' para aplicar ajuste.`
        );
      }

      const userApprovals = this.getUserApprovals(adjustment.userId);
      const userAdjustmentsBefore = this.getUserAdjustments(adjustment.userId);
      const existingAdj = this.adjustments.get(adjustmentDocId);

      if (existingAdj) {
        if (!isSameSubjectAdjustmentLogicalPayload(existingAdj, adjustment)) {
          throw new SubjectMedalStoreError(
            'CONFLICTING_DUPLICATE_ADJUSTMENT',
            409,
            `El ajuste '${adjustment.adjustmentId}' ya existe con datos en conflicto.`
          );
        }
        const replayState = evaluateSubjectMedalsForUser(adjustment.userId, {
          approvals: userApprovals,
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

      const nextState = evaluateSubjectMedalsForUser(adjustment.userId, {
        approvals: userApprovals,
        adjustments: [...userAdjustmentsBefore, adjustment],
        catalog,
      });

      const rejectedThisAdj = nextState.rejectedRecords.find(
        (r) => r.recordType === 'adjustment' && r.recordId === adjustment.adjustmentId
      );
      if (rejectedThisAdj) {
        throw new SubjectMedalStoreError('INVALID_STORE_RECORD', 400, rejectedThisAdj.detail);
      }

      const nowIso = this.nowFn();
      const previousStatus = targetApproval.status === 'approved' && !targetApproval.isRevoked
        ? 'approved'
        : 'rejected';
      const nextRevoked = adjustment.action === 'revocation' ? true : targetApproval.isRevoked;
      const nextStatus: 'approved' | 'rejected' =
        adjustment.action === 'revocation'
          ? 'rejected'
          : adjustment.correctedStatus ?? previousStatus;
      const nextScore =
        adjustment.action === 'correction' && adjustment.correctedScore !== undefined
          ? adjustment.correctedScore
          : targetApproval.effectiveScore;

      const updatedApproval: StoredVerifiedSubjectApprovalDoc = {
        ...targetApproval,
        isRevoked: nextRevoked,
        effectiveScore: nextScore,
        updatedAt: nowIso,
      };
      this.approvals.set(targetApprovalDocId, updatedApproval);

      const storedAdj: StoredSubjectMedalAdjustmentDoc = {
        ...adjustment,
        adjustmentDocId,
        previousStatus,
        newStatus: nextStatus,
        createdAt: nowIso,
      };
      this.adjustments.set(adjustmentDocId, storedAdj);

      const storedSummary = this.persistRecomputedState(adjustment.userId, nextState, nowIso);
      return {
        idempotentReplay: false,
        adjustmentDocId,
        userState: nextState,
        storedSummary,
      };
    });
  }

  async getUserSubjectMedalSummary(userId: string): Promise<StoredUserSubjectMedalSnapshot | null> {
    const summary = this.summaries.get(userId);
    if (!summary) return null;
    const subMap = this.medalsByUser.get(userId);
    return {
      summary,
      medals: subMap ? [...subMap.values()] : [],
    };
  }
}

export class FirestoreAdminSubjectMedalStore implements SubjectMedalStore {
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

  async recordVerifiedApprovalAndRecompute(
    input: RecordSubjectApprovalStoreInput
  ): Promise<RecordSubjectApprovalStoreOutput> {
    const { approval, catalog } = input;
    const approvalDocId = buildSubjectApprovalDocId(
      approval.userId,
      approval.subjectId,
      approval.approvalReferenceId
    );

    return this.db.runTransaction(async (tx) => {
      const approvalRef = this.db
        .collection(SUBJECT_MEDAL_COLLECTIONS.verifiedApprovals)
        .doc(approvalDocId);
      const approvalsQuery = this.db
        .collection(SUBJECT_MEDAL_COLLECTIONS.verifiedApprovals)
        .where('userId', '==', approval.userId);
      const adjustmentsQuery = this.db
        .collection(SUBJECT_MEDAL_COLLECTIONS.adjustments)
        .where('userId', '==', approval.userId);
      const summaryRef = this.db
        .collection(SUBJECT_MEDAL_COLLECTIONS.userSubjectMedals)
        .doc(approval.userId);
      const medalsColRef = summaryRef.collection(SUBJECT_MEDAL_COLLECTIONS.medalsSubcollection);

      const [existingSnap, approvalsSnap, adjustmentsSnap, summarySnap, medalsSnap] = await Promise.all([
        tx.get(approvalRef),
        tx.get(approvalsQuery),
        tx.get(adjustmentsQuery),
        tx.get(summaryRef),
        tx.get(medalsColRef),
      ]);

      const userApprovalsBefore = approvalsSnap.docs.map(
        (d) => d.data() as StoredVerifiedSubjectApprovalDoc
      );
      const userAdjustments = adjustmentsSnap.docs.map(
        (d) => d.data() as StoredSubjectMedalAdjustmentDoc
      );

      const previousState = evaluateSubjectMedalsForUser(approval.userId, {
        approvals: userApprovalsBefore,
        adjustments: userAdjustments,
        catalog,
      });

      if (existingSnap.exists) {
        const existing = existingSnap.data() as StoredVerifiedSubjectApprovalDoc;
        if (!isSameApprovalLogicalPayload(existing, approval)) {
          throw new SubjectMedalStoreError(
            'CONFLICTING_DUPLICATE_APPROVAL',
            409,
            `La aprobación '${approval.approvalReferenceId}' ya existe con datos distintos.`
          );
        }
        const storedSummary = summarySnap.exists
          ? (summarySnap.data() as StoredUserSubjectMedalSummaryDoc)
          : buildSummaryDoc(previousState, existing.updatedAt);
        return {
          idempotentReplay: true,
          isNewMedalGrant: false,
          approvalDocId,
          userState: previousState,
          storedSummary,
        };
      }

      const nextState = evaluateSubjectMedalsForUser(approval.userId, {
        approvals: [...userApprovalsBefore, approval],
        adjustments: userAdjustments,
        catalog,
      });

      const rejectedThisApproval = nextState.rejectedRecords.find(
        (r) => r.recordType === 'approval' && r.recordId === approval.approvalReferenceId
      );
      if (rejectedThisApproval) {
        throw new SubjectMedalStoreError('INVALID_STORE_RECORD', 400, rejectedThisApproval.detail);
      }

      const hadActiveMedalBefore = previousState.activeMedals.some(
        (m) => m.subjectId === approval.subjectId
      );
      const hasActiveMedalNow = nextState.activeMedals.some(
        (m) => m.subjectId === approval.subjectId
      );
      const isNewMedalGrant = !hadActiveMedalBefore && hasActiveMedalNow;

      const nowIso = new Date().toISOString();
      const storedApproval: StoredVerifiedSubjectApprovalDoc = {
        ...approval,
        approvalDocId,
        isRevoked: false,
        effectiveScore: approval.score ?? null,
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      const storedSummary = buildSummaryDoc(nextState, nowIso);
      const nextMedalDocs = buildMedalRecordDocs(nextState, nowIso);
      const nextMedalIds = new Set(nextMedalDocs.map((d) => d.subjectId));

      tx.set(approvalRef, storedApproval);
      tx.set(summaryRef, storedSummary);
      for (const medalDoc of nextMedalDocs) {
        tx.set(medalsColRef.doc(medalDoc.subjectId), medalDoc);
      }
      for (const prevDoc of medalsSnap.docs) {
        if (!nextMedalIds.has(prevDoc.id)) {
          tx.delete(prevDoc.ref);
        }
      }

      return {
        idempotentReplay: false,
        isNewMedalGrant,
        approvalDocId,
        userState: nextState,
        storedSummary,
      };
    });
  }

  async applyAuthorizedAdjustmentAndRecompute(
    input: ApplySubjectAdjustmentStoreInput
  ): Promise<ApplySubjectAdjustmentStoreOutput> {
    const { adjustment, catalog } = input;
    const adjustmentDocId = buildSubjectAdjustmentDocId(
      adjustment.userId,
      adjustment.subjectId,
      adjustment.targetApprovalReferenceId,
      adjustment.adjustmentId
    );
    const targetApprovalDocId = buildSubjectApprovalDocId(
      adjustment.userId,
      adjustment.subjectId,
      adjustment.targetApprovalReferenceId
    );

    return this.db.runTransaction(async (tx) => {
      const adjRef = this.db
        .collection(SUBJECT_MEDAL_COLLECTIONS.adjustments)
        .doc(adjustmentDocId);
      const targetApprovalRef = this.db
        .collection(SUBJECT_MEDAL_COLLECTIONS.verifiedApprovals)
        .doc(targetApprovalDocId);
      const approvalsQuery = this.db
        .collection(SUBJECT_MEDAL_COLLECTIONS.verifiedApprovals)
        .where('userId', '==', adjustment.userId);
      const adjustmentsQuery = this.db
        .collection(SUBJECT_MEDAL_COLLECTIONS.adjustments)
        .where('userId', '==', adjustment.userId);
      const summaryRef = this.db
        .collection(SUBJECT_MEDAL_COLLECTIONS.userSubjectMedals)
        .doc(adjustment.userId);
      const medalsColRef = summaryRef.collection(SUBJECT_MEDAL_COLLECTIONS.medalsSubcollection);

      const [existingAdjSnap, targetApprovalSnap, approvalsSnap, adjustmentsSnap, summarySnap, medalsSnap] =
        await Promise.all([
          tx.get(adjRef),
          tx.get(targetApprovalRef),
          tx.get(approvalsQuery),
          tx.get(adjustmentsQuery),
          tx.get(summaryRef),
          tx.get(medalsColRef),
        ]);

      if (!targetApprovalSnap.exists) {
        throw new SubjectMedalStoreError(
          'ADJUSTMENT_TARGET_NOT_FOUND',
          404,
          `No existe aprobación verificada '${adjustment.targetApprovalReferenceId}' para aplicar ajuste.`
        );
      }

      const targetApproval = targetApprovalSnap.data() as StoredVerifiedSubjectApprovalDoc;
      const userApprovals = approvalsSnap.docs.map((d) => d.data() as StoredVerifiedSubjectApprovalDoc);
      const userAdjustmentsBefore = adjustmentsSnap.docs.map(
        (d) => d.data() as StoredSubjectMedalAdjustmentDoc
      );

      if (existingAdjSnap.exists) {
        const existingAdj = existingAdjSnap.data() as StoredSubjectMedalAdjustmentDoc;
        if (!isSameSubjectAdjustmentLogicalPayload(existingAdj, adjustment)) {
          throw new SubjectMedalStoreError(
            'CONFLICTING_DUPLICATE_ADJUSTMENT',
            409,
            `El ajuste '${adjustment.adjustmentId}' ya existe con datos en conflicto.`
          );
        }
        const replayState = evaluateSubjectMedalsForUser(adjustment.userId, {
          approvals: userApprovals,
          adjustments: userAdjustmentsBefore,
          catalog,
        });
        const storedSummary = summarySnap.exists
          ? (summarySnap.data() as StoredUserSubjectMedalSummaryDoc)
          : buildSummaryDoc(replayState, existingAdj.createdAt);
        return {
          idempotentReplay: true,
          adjustmentDocId,
          userState: replayState,
          storedSummary,
        };
      }

      const nextState = evaluateSubjectMedalsForUser(adjustment.userId, {
        approvals: userApprovals,
        adjustments: [...userAdjustmentsBefore, adjustment],
        catalog,
      });

      const rejectedThisAdj = nextState.rejectedRecords.find(
        (r) => r.recordType === 'adjustment' && r.recordId === adjustment.adjustmentId
      );
      if (rejectedThisAdj) {
        throw new SubjectMedalStoreError('INVALID_STORE_RECORD', 400, rejectedThisAdj.detail);
      }

      const nowIso = new Date().toISOString();
      const previousStatus = targetApproval.status === 'approved' && !targetApproval.isRevoked
        ? 'approved'
        : 'rejected';
      const nextRevoked = adjustment.action === 'revocation' ? true : targetApproval.isRevoked;
      const nextStatus: 'approved' | 'rejected' =
        adjustment.action === 'revocation'
          ? 'rejected'
          : adjustment.correctedStatus ?? previousStatus;
      const nextScore =
        adjustment.action === 'correction' && adjustment.correctedScore !== undefined
          ? adjustment.correctedScore
          : targetApproval.effectiveScore;

      const updatedApproval: StoredVerifiedSubjectApprovalDoc = {
        ...targetApproval,
        isRevoked: nextRevoked,
        effectiveScore: nextScore,
        updatedAt: nowIso,
      };
      const storedAdj: StoredSubjectMedalAdjustmentDoc = {
        ...adjustment,
        adjustmentDocId,
        previousStatus,
        newStatus: nextStatus,
        createdAt: nowIso,
      };

      const storedSummary = buildSummaryDoc(nextState, nowIso);
      const nextMedalDocs = buildMedalRecordDocs(nextState, nowIso);
      const nextMedalIds = new Set(nextMedalDocs.map((d) => d.subjectId));

      tx.set(targetApprovalRef, updatedApproval);
      tx.set(adjRef, storedAdj);
      tx.set(summaryRef, storedSummary);
      for (const medalDoc of nextMedalDocs) {
        tx.set(medalsColRef.doc(medalDoc.subjectId), medalDoc);
      }
      for (const prevDoc of medalsSnap.docs) {
        if (!nextMedalIds.has(prevDoc.id)) {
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

  async getUserSubjectMedalSummary(userId: string): Promise<StoredUserSubjectMedalSnapshot | null> {
    const summaryRef = this.db.collection(SUBJECT_MEDAL_COLLECTIONS.userSubjectMedals).doc(userId);
    const [summarySnap, medalsSnap] = await Promise.all([
      summaryRef.get(),
      summaryRef.collection(SUBJECT_MEDAL_COLLECTIONS.medalsSubcollection).get(),
    ]);
    if (!summarySnap.exists) {
      return null;
    }
    return {
      summary: summarySnap.data() as StoredUserSubjectMedalSummaryDoc,
      medals: medalsSnap.docs.map((d) => d.data() as StoredUserSubjectMedalRecordDoc),
    };
  }
}

export function createProductionSubjectMedalStore(
  env: NodeJS.ProcessEnv = process.env
): SubjectMedalStore {
  const firestoreState = getFirebaseAdminFirestoreIfEnabled(env);
  if (!firestoreState.enabled) {
    return new DisabledSubjectMedalStore(firestoreState.reason);
  }
  return new FirestoreAdminSubjectMedalStore(firestoreState.db);
}
