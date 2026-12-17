import crypto from 'crypto';
import type { Firestore } from 'firebase-admin/firestore';
import type {
  ActiveCompetencyBadgeRecord,
  AuthorizedCompetencyAdjustmentInput,
  CompetencyBadgeCatalogEntry,
  RevokedCompetencyBadgeRecord,
  UserCompetencyBadgeState,
  VerifiedCompetencyEvidenceInput,
} from '../../types/competencyBadges.ts';
import { evaluateCompetencyBadgesForUser } from '../../services/competencyBadgeRules.ts';
import { getFirebaseAdminFirestoreIfEnabled } from '../trophies/firebaseAdminApp.ts';

export const COMPETENCY_BADGE_COLLECTIONS = {
  verifiedEvidences: 'verifiedCompetencyEvidences',
  userCompetencyBadges: 'userCompetencyBadges',
  badgesSubcollection: 'badges',
  adjustments: 'competencyBadgeAdjustments',
} as const;

export type CompetencyBadgeStoreErrorCode =
  | 'STORAGE_NOT_CONFIGURED'
  | 'CONFLICTING_DUPLICATE_EVIDENCE'
  | 'CONFLICTING_DUPLICATE_ADJUSTMENT'
  | 'ADJUSTMENT_TARGET_NOT_FOUND'
  | 'INVALID_STORE_RECORD';

export class CompetencyBadgeStoreError extends Error {
  readonly code: CompetencyBadgeStoreErrorCode;
  readonly httpStatus: number;

  constructor(
    code: CompetencyBadgeStoreErrorCode,
    httpStatus: number,
    message: string
  ) {
    super(message);
    this.name = 'CompetencyBadgeStoreError';
    this.code = code;
    this.httpStatus = httpStatus;
  }
}

export interface StoredVerifiedCompetencyEvidenceDoc
  extends VerifiedCompetencyEvidenceInput {
  readonly evidenceDocId: string;
  readonly isRevoked: boolean;
  readonly effectiveScore: number | null;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface StoredUserCompetencyBadgeSummaryDoc {
  readonly userId: string;
  readonly activeCompetencyBadgeCount: number;
  readonly awardedBadgeIds: readonly string[];
  readonly incrementsEvaluationTrophyCount: false;
  readonly affectsTrophyMilestones: false;
  readonly altersGrades: false;
  readonly grantsProfessionalAttribution: false;
  readonly updatedAt: string;
}

export interface StoredUserCompetencyBadgeRecordDoc {
  readonly recordId: string;
  readonly userId: string;
  readonly badgeId: string;
  readonly title: string;
  readonly competencyDomain: string;
  readonly conditionId: string;
  readonly conditionVersion: string;
  readonly status: 'active' | 'revoked';
  readonly supportingEvidenceId: string | null;
  readonly supportingSourceRef: string | null;
  readonly supportingVerificationId: string | null;
  readonly evidenceKind: string | null;
  readonly evaluatedAt: string;
  readonly effectiveScore: number | null;
  readonly passingScore: number | null;
  readonly lastReferenceId: string;
  readonly lastRevocationReferenceId: string | null;
  readonly history: ActiveCompetencyBadgeRecord['history'];
  readonly updatedAt: string;
}

export interface StoredCompetencyBadgeAdjustmentDoc
  extends AuthorizedCompetencyAdjustmentInput {
  readonly adjustmentDocId: string;
  readonly previousStatus: 'verified' | 'rejected';
  readonly newStatus: 'verified' | 'rejected';
  readonly createdAt: string;
}

export interface StoredUserCompetencyBadgeSnapshot {
  readonly summary: StoredUserCompetencyBadgeSummaryDoc;
  readonly badges: readonly StoredUserCompetencyBadgeRecordDoc[];
}

export interface RecordCompetencyEvidenceStoreInput {
  readonly evidence: VerifiedCompetencyEvidenceInput;
  readonly catalog?: readonly CompetencyBadgeCatalogEntry[];
}

export interface RecordCompetencyEvidenceStoreOutput {
  readonly idempotentReplay: boolean;
  readonly isNewBadgeGrant: boolean;
  readonly evidenceDocId: string;
  readonly userState: UserCompetencyBadgeState;
  readonly storedSummary: StoredUserCompetencyBadgeSummaryDoc;
}

export interface ApplyCompetencyAdjustmentStoreInput {
  readonly adjustment: AuthorizedCompetencyAdjustmentInput;
  readonly catalog?: readonly CompetencyBadgeCatalogEntry[];
}

export interface ApplyCompetencyAdjustmentStoreOutput {
  readonly idempotentReplay: boolean;
  readonly adjustmentDocId: string;
  readonly userState: UserCompetencyBadgeState;
  readonly storedSummary: StoredUserCompetencyBadgeSummaryDoc;
}

export interface CompetencyBadgeStore {
  isEnabled(): boolean;
  getDisabledReason(): string | null;
  recordVerifiedEvidenceAndRecompute(
    input: RecordCompetencyEvidenceStoreInput
  ): Promise<RecordCompetencyEvidenceStoreOutput>;
  applyAuthorizedAdjustmentAndRecompute(
    input: ApplyCompetencyAdjustmentStoreInput
  ): Promise<ApplyCompetencyAdjustmentStoreOutput>;
  getUserCompetencyBadgeSummary(
    userId: string
  ): Promise<StoredUserCompetencyBadgeSnapshot | null>;
}

export function buildCompetencyEvidenceDocId(
  userId: string,
  badgeId: string,
  evidenceId: string
): string {
  const hash = crypto
    .createHash('sha256')
    .update(`${userId.trim()}\0${badgeId.trim()}\0${evidenceId.trim()}`)
    .digest('hex')
    .slice(0, 48);
  return `cev_${hash}`;
}

export function buildCompetencyAdjustmentDocId(
  userId: string,
  badgeId: string,
  targetEvidenceId: string,
  adjustmentId: string
): string {
  const hash = crypto
    .createHash('sha256')
    .update(
      `${userId.trim()}\0${badgeId.trim()}\0${targetEvidenceId.trim()}\0${adjustmentId.trim()}`
    )
    .digest('hex')
    .slice(0, 48);
  return `cadj_${hash}`;
}

function isSameEvidenceLogicalPayload(
  existing: StoredVerifiedCompetencyEvidenceDoc,
  incoming: VerifiedCompetencyEvidenceInput
): boolean {
  return (
    existing.userId === incoming.userId &&
    existing.badgeId === incoming.badgeId &&
    existing.evidenceId === incoming.evidenceId &&
    existing.conditionVersion === incoming.conditionVersion &&
    existing.status === incoming.status &&
    existing.passed === incoming.passed &&
    (existing.score ?? null) === (incoming.score ?? null) &&
    existing.evaluatedAt === incoming.evaluatedAt
  );
}

function isSameCompetencyAdjustmentLogicalPayload(
  existing: StoredCompetencyBadgeAdjustmentDoc,
  incoming: AuthorizedCompetencyAdjustmentInput
): boolean {
  return (
    existing.adjustmentId === incoming.adjustmentId &&
    existing.userId === incoming.userId &&
    existing.badgeId === incoming.badgeId &&
    existing.targetEvidenceId === incoming.targetEvidenceId &&
    existing.action === incoming.action &&
    existing.reason === incoming.reason &&
    existing.referenceId === incoming.referenceId &&
    existing.correctedStatus === incoming.correctedStatus &&
    existing.correctedPassed === incoming.correctedPassed &&
    existing.correctedScore === incoming.correctedScore
  );
}

function buildSummaryDoc(
  userState: UserCompetencyBadgeState,
  nowIso: string
): StoredUserCompetencyBadgeSummaryDoc {
  return {
    userId: userState.userId,
    activeCompetencyBadgeCount: userState.activeCompetencyBadgeCount,
    awardedBadgeIds: userState.awardedBadgeIds,
    incrementsEvaluationTrophyCount: false,
    affectsTrophyMilestones: false,
    altersGrades: false,
    grantsProfessionalAttribution: false,
    updatedAt: nowIso,
  };
}

function buildBadgeRecordDocs(
  userState: UserCompetencyBadgeState,
  nowIso: string
): StoredUserCompetencyBadgeRecordDoc[] {
  const docs: StoredUserCompetencyBadgeRecordDoc[] = [];

  for (const active of userState.activeBadges) {
    docs.push({
      recordId: active.recordId,
      userId: active.userId,
      badgeId: active.badgeId,
      title: active.title,
      competencyDomain: active.competencyDomain,
      conditionId: active.conditionId,
      conditionVersion: active.conditionVersion,
      status: 'active',
      supportingEvidenceId: active.supportingEvidenceId,
      supportingSourceRef: active.supportingSourceRef,
      supportingVerificationId: active.supportingVerificationId,
      evidenceKind: active.evidenceKind,
      evaluatedAt: active.evaluatedAt,
      effectiveScore: active.effectiveScore,
      passingScore: active.passingScore,
      lastReferenceId: active.lastReferenceId,
      lastRevocationReferenceId: null,
      history: active.history,
      updatedAt: nowIso,
    });
  }

  for (const revoked of userState.revokedBadges as readonly RevokedCompetencyBadgeRecord[]) {
    docs.push({
      recordId: revoked.recordId,
      userId: revoked.userId,
      badgeId: revoked.badgeId,
      title: revoked.title,
      competencyDomain: revoked.competencyDomain,
      conditionId: revoked.conditionId,
      conditionVersion: revoked.conditionVersion,
      status: 'revoked',
      supportingEvidenceId: null,
      supportingSourceRef: null,
      supportingVerificationId: null,
      evidenceKind: null,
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

export class DisabledCompetencyBadgeStore implements CompetencyBadgeStore {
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

  async recordVerifiedEvidenceAndRecompute(): Promise<RecordCompetencyEvidenceStoreOutput> {
    throw new CompetencyBadgeStoreError('STORAGE_NOT_CONFIGURED', 503, this.reason);
  }

  async applyAuthorizedAdjustmentAndRecompute(): Promise<ApplyCompetencyAdjustmentStoreOutput> {
    throw new CompetencyBadgeStoreError('STORAGE_NOT_CONFIGURED', 503, this.reason);
  }

  async getUserCompetencyBadgeSummary(): Promise<StoredUserCompetencyBadgeSnapshot | null> {
    throw new CompetencyBadgeStoreError('STORAGE_NOT_CONFIGURED', 503, this.reason);
  }
}

export class InMemoryCompetencyBadgeStore implements CompetencyBadgeStore {
  private readonly evidences = new Map<string, StoredVerifiedCompetencyEvidenceDoc>();
  private readonly adjustments = new Map<string, StoredCompetencyBadgeAdjustmentDoc>();
  private readonly summaries = new Map<string, StoredUserCompetencyBadgeSummaryDoc>();
  private readonly badgesByUser = new Map<
    string,
    Map<string, StoredUserCompetencyBadgeRecordDoc>
  >();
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

  private async runInUserTransaction<T>(
    userId: string,
    fn: () => Promise<T>
  ): Promise<T> {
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

  private getUserEvidences(userId: string): StoredVerifiedCompetencyEvidenceDoc[] {
    return [...this.evidences.values()].filter((e) => e.userId === userId);
  }

  private getUserAdjustments(userId: string): StoredCompetencyBadgeAdjustmentDoc[] {
    return [...this.adjustments.values()].filter((a) => a.userId === userId);
  }

  private persistRecomputedState(
    userId: string,
    userState: UserCompetencyBadgeState,
    nowIso: string
  ): StoredUserCompetencyBadgeSummaryDoc {
    const summary = buildSummaryDoc(userState, nowIso);
    this.summaries.set(userId, summary);

    const badgeDocs = buildBadgeRecordDocs(userState, nowIso);
    const nextSubMap = new Map<string, StoredUserCompetencyBadgeRecordDoc>();
    for (const doc of badgeDocs) {
      nextSubMap.set(doc.badgeId, doc);
    }
    this.badgesByUser.set(userId, nextSubMap);
    return summary;
  }

  async recordVerifiedEvidenceAndRecompute(
    input: RecordCompetencyEvidenceStoreInput
  ): Promise<RecordCompetencyEvidenceStoreOutput> {
    const { evidence, catalog } = input;
    const evidenceDocId = buildCompetencyEvidenceDocId(
      evidence.userId,
      evidence.badgeId,
      evidence.evidenceId
    );

    return this.runInUserTransaction(evidence.userId, async () => {
      const existing = this.evidences.get(evidenceDocId);
      const userEvidencesBefore = this.getUserEvidences(evidence.userId);
      const userAdjustments = this.getUserAdjustments(evidence.userId);

      const previousState = evaluateCompetencyBadgesForUser(evidence.userId, {
        evidences: userEvidencesBefore,
        adjustments: userAdjustments,
        catalog,
      });

      if (existing) {
        if (!isSameEvidenceLogicalPayload(existing, evidence)) {
          throw new CompetencyBadgeStoreError(
            'CONFLICTING_DUPLICATE_EVIDENCE',
            409,
            `La evidencia '${evidence.evidenceId}' ya existe con datos en conflicto.`
          );
        }
        const existingSummary =
          this.summaries.get(evidence.userId) ??
          buildSummaryDoc(previousState, existing.updatedAt);
        return {
          idempotentReplay: true,
          isNewBadgeGrant: false,
          evidenceDocId,
          userState: previousState,
          storedSummary: existingSummary,
        };
      }

      const nextState = evaluateCompetencyBadgesForUser(evidence.userId, {
        evidences: [...userEvidencesBefore, evidence],
        adjustments: userAdjustments,
        catalog,
      });

      const rejectedThisEvidence = nextState.rejectedRecords.find(
        (r) => r.recordType === 'evidence' && r.recordId === evidence.evidenceId
      );
      if (rejectedThisEvidence) {
        throw new CompetencyBadgeStoreError(
          'INVALID_STORE_RECORD',
          400,
          rejectedThisEvidence.detail
        );
      }

      const hadActiveBefore = previousState.activeBadges.some(
        (b) => b.badgeId === evidence.badgeId
      );
      const hasActiveNow = nextState.activeBadges.some(
        (b) => b.badgeId === evidence.badgeId
      );
      const isNewBadgeGrant = !hadActiveBefore && hasActiveNow;

      const nowIso = this.nowFn();
      const storedEvidence: StoredVerifiedCompetencyEvidenceDoc = {
        ...evidence,
        evidenceDocId,
        isRevoked: false,
        effectiveScore: evidence.score ?? null,
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      this.evidences.set(evidenceDocId, storedEvidence);
      const storedSummary = this.persistRecomputedState(evidence.userId, nextState, nowIso);

      return {
        idempotentReplay: false,
        isNewBadgeGrant,
        evidenceDocId,
        userState: nextState,
        storedSummary,
      };
    });
  }

  async applyAuthorizedAdjustmentAndRecompute(
    input: ApplyCompetencyAdjustmentStoreInput
  ): Promise<ApplyCompetencyAdjustmentStoreOutput> {
    const { adjustment, catalog } = input;
    const adjustmentDocId = buildCompetencyAdjustmentDocId(
      adjustment.userId,
      adjustment.badgeId,
      adjustment.targetEvidenceId,
      adjustment.adjustmentId
    );
    const targetEvidenceDocId = buildCompetencyEvidenceDocId(
      adjustment.userId,
      adjustment.badgeId,
      adjustment.targetEvidenceId
    );

    return this.runInUserTransaction(adjustment.userId, async () => {
      const targetEvidence = this.evidences.get(targetEvidenceDocId);
      if (!targetEvidence) {
        throw new CompetencyBadgeStoreError(
          'ADJUSTMENT_TARGET_NOT_FOUND',
          404,
          `No existe evidencia verificada '${adjustment.targetEvidenceId}' para aplicar ajuste.`
        );
      }

      const userEvidences = this.getUserEvidences(adjustment.userId);
      const userAdjustmentsBefore = this.getUserAdjustments(adjustment.userId);
      const existingAdj = this.adjustments.get(adjustmentDocId);

      if (existingAdj) {
        if (!isSameCompetencyAdjustmentLogicalPayload(existingAdj, adjustment)) {
          throw new CompetencyBadgeStoreError(
            'CONFLICTING_DUPLICATE_ADJUSTMENT',
            409,
            `El ajuste '${adjustment.adjustmentId}' ya existe con datos en conflicto.`
          );
        }
        const replayState = evaluateCompetencyBadgesForUser(adjustment.userId, {
          evidences: userEvidences,
          adjustments: userAdjustmentsBefore,
          catalog,
        });
        const existingSummary =
          this.summaries.get(adjustment.userId) ??
          buildSummaryDoc(replayState, existingAdj.createdAt);
        return {
          idempotentReplay: true,
          adjustmentDocId,
          userState: replayState,
          storedSummary: existingSummary,
        };
      }

      const nextState = evaluateCompetencyBadgesForUser(adjustment.userId, {
        evidences: userEvidences,
        adjustments: [...userAdjustmentsBefore, adjustment],
        catalog,
      });

      const rejectedThisAdj = nextState.rejectedRecords.find(
        (r) => r.recordType === 'adjustment' && r.recordId === adjustment.adjustmentId
      );
      if (rejectedThisAdj) {
        throw new CompetencyBadgeStoreError(
          'INVALID_STORE_RECORD',
          400,
          rejectedThisAdj.detail
        );
      }

      const nowIso = this.nowFn();
      const previousStatus =
        targetEvidence.status === 'verified' && !targetEvidence.isRevoked
          ? 'verified'
          : 'rejected';
      const nextRevoked =
        adjustment.action === 'revocation' ? true : targetEvidence.isRevoked;
      const nextStatus: 'verified' | 'rejected' =
        adjustment.action === 'revocation'
          ? 'rejected'
          : adjustment.correctedStatus ?? previousStatus;
      const nextScore =
        adjustment.action === 'correction' && adjustment.correctedScore !== undefined
          ? adjustment.correctedScore
          : targetEvidence.effectiveScore;

      const updatedEvidence: StoredVerifiedCompetencyEvidenceDoc = {
        ...targetEvidence,
        isRevoked: nextRevoked,
        effectiveScore: nextScore,
        updatedAt: nowIso,
      };
      this.evidences.set(targetEvidenceDocId, updatedEvidence);

      const storedAdj: StoredCompetencyBadgeAdjustmentDoc = {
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

  async getUserCompetencyBadgeSummary(
    userId: string
  ): Promise<StoredUserCompetencyBadgeSnapshot | null> {
    const summary = this.summaries.get(userId);
    if (!summary) return null;
    const subMap = this.badgesByUser.get(userId);
    return {
      summary,
      badges: subMap ? [...subMap.values()] : [],
    };
  }
}

export class FirestoreAdminCompetencyBadgeStore implements CompetencyBadgeStore {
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

  async recordVerifiedEvidenceAndRecompute(
    input: RecordCompetencyEvidenceStoreInput
  ): Promise<RecordCompetencyEvidenceStoreOutput> {
    const { evidence, catalog } = input;
    const evidenceDocId = buildCompetencyEvidenceDocId(
      evidence.userId,
      evidence.badgeId,
      evidence.evidenceId
    );

    return this.db.runTransaction(async (tx) => {
      const evidenceRef = this.db
        .collection(COMPETENCY_BADGE_COLLECTIONS.verifiedEvidences)
        .doc(evidenceDocId);
      const evidencesQuery = this.db
        .collection(COMPETENCY_BADGE_COLLECTIONS.verifiedEvidences)
        .where('userId', '==', evidence.userId);
      const adjustmentsQuery = this.db
        .collection(COMPETENCY_BADGE_COLLECTIONS.adjustments)
        .where('userId', '==', evidence.userId);
      const summaryRef = this.db
        .collection(COMPETENCY_BADGE_COLLECTIONS.userCompetencyBadges)
        .doc(evidence.userId);
      const badgesColRef = summaryRef.collection(
        COMPETENCY_BADGE_COLLECTIONS.badgesSubcollection
      );

      const [existingSnap, evidencesSnap, adjustmentsSnap, summarySnap, badgesSnap] =
        await Promise.all([
          tx.get(evidenceRef),
          tx.get(evidencesQuery),
          tx.get(adjustmentsQuery),
          tx.get(summaryRef),
          tx.get(badgesColRef),
        ]);

      const userEvidencesBefore = evidencesSnap.docs.map(
        (d) => d.data() as StoredVerifiedCompetencyEvidenceDoc
      );
      const userAdjustments = adjustmentsSnap.docs.map(
        (d) => d.data() as StoredCompetencyBadgeAdjustmentDoc
      );

      const previousState = evaluateCompetencyBadgesForUser(evidence.userId, {
        evidences: userEvidencesBefore,
        adjustments: userAdjustments,
        catalog,
      });

      if (existingSnap.exists) {
        const existing = existingSnap.data() as StoredVerifiedCompetencyEvidenceDoc;
        if (!isSameEvidenceLogicalPayload(existing, evidence)) {
          throw new CompetencyBadgeStoreError(
            'CONFLICTING_DUPLICATE_EVIDENCE',
            409,
            `La evidencia '${evidence.evidenceId}' ya existe con datos en conflicto.`
          );
        }
        const storedSummary = summarySnap.exists
          ? (summarySnap.data() as StoredUserCompetencyBadgeSummaryDoc)
          : buildSummaryDoc(previousState, existing.updatedAt);
        return {
          idempotentReplay: true,
          isNewBadgeGrant: false,
          evidenceDocId,
          userState: previousState,
          storedSummary,
        };
      }

      const nextState = evaluateCompetencyBadgesForUser(evidence.userId, {
        evidences: [...userEvidencesBefore, evidence],
        adjustments: userAdjustments,
        catalog,
      });

      const rejectedThisEvidence = nextState.rejectedRecords.find(
        (r) => r.recordType === 'evidence' && r.recordId === evidence.evidenceId
      );
      if (rejectedThisEvidence) {
        throw new CompetencyBadgeStoreError(
          'INVALID_STORE_RECORD',
          400,
          rejectedThisEvidence.detail
        );
      }

      const hadActiveBefore = previousState.activeBadges.some(
        (b) => b.badgeId === evidence.badgeId
      );
      const hasActiveNow = nextState.activeBadges.some(
        (b) => b.badgeId === evidence.badgeId
      );
      const isNewBadgeGrant = !hadActiveBefore && hasActiveNow;

      const nowIso = new Date().toISOString();
      const storedEvidence: StoredVerifiedCompetencyEvidenceDoc = {
        ...evidence,
        evidenceDocId,
        isRevoked: false,
        effectiveScore: evidence.score ?? null,
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      const storedSummary = buildSummaryDoc(nextState, nowIso);
      const nextBadgeDocs = buildBadgeRecordDocs(nextState, nowIso);
      const nextBadgeIds = new Set(nextBadgeDocs.map((d) => d.badgeId));

      tx.set(evidenceRef, storedEvidence);
      tx.set(summaryRef, storedSummary);
      for (const badgeDoc of nextBadgeDocs) {
        tx.set(badgesColRef.doc(badgeDoc.badgeId), badgeDoc);
      }
      for (const prevDoc of badgesSnap.docs) {
        if (!nextBadgeIds.has(prevDoc.id)) {
          tx.delete(prevDoc.ref);
        }
      }

      return {
        idempotentReplay: false,
        isNewBadgeGrant,
        evidenceDocId,
        userState: nextState,
        storedSummary,
      };
    });
  }

  async applyAuthorizedAdjustmentAndRecompute(
    input: ApplyCompetencyAdjustmentStoreInput
  ): Promise<ApplyCompetencyAdjustmentStoreOutput> {
    const { adjustment, catalog } = input;
    const adjustmentDocId = buildCompetencyAdjustmentDocId(
      adjustment.userId,
      adjustment.badgeId,
      adjustment.targetEvidenceId,
      adjustment.adjustmentId
    );
    const targetEvidenceDocId = buildCompetencyEvidenceDocId(
      adjustment.userId,
      adjustment.badgeId,
      adjustment.targetEvidenceId
    );

    return this.db.runTransaction(async (tx) => {
      const adjRef = this.db
        .collection(COMPETENCY_BADGE_COLLECTIONS.adjustments)
        .doc(adjustmentDocId);
      const targetEvidenceRef = this.db
        .collection(COMPETENCY_BADGE_COLLECTIONS.verifiedEvidences)
        .doc(targetEvidenceDocId);
      const evidencesQuery = this.db
        .collection(COMPETENCY_BADGE_COLLECTIONS.verifiedEvidences)
        .where('userId', '==', adjustment.userId);
      const adjustmentsQuery = this.db
        .collection(COMPETENCY_BADGE_COLLECTIONS.adjustments)
        .where('userId', '==', adjustment.userId);
      const summaryRef = this.db
        .collection(COMPETENCY_BADGE_COLLECTIONS.userCompetencyBadges)
        .doc(adjustment.userId);
      const badgesColRef = summaryRef.collection(
        COMPETENCY_BADGE_COLLECTIONS.badgesSubcollection
      );

      const [
        existingAdjSnap,
        targetEvidenceSnap,
        evidencesSnap,
        adjustmentsSnap,
        summarySnap,
        badgesSnap,
      ] = await Promise.all([
        tx.get(adjRef),
        tx.get(targetEvidenceRef),
        tx.get(evidencesQuery),
        tx.get(adjustmentsQuery),
        tx.get(summaryRef),
        tx.get(badgesColRef),
      ]);

      if (!targetEvidenceSnap.exists) {
        throw new CompetencyBadgeStoreError(
          'ADJUSTMENT_TARGET_NOT_FOUND',
          404,
          `No existe evidencia verificada '${adjustment.targetEvidenceId}' para aplicar ajuste.`
        );
      }

      const targetEvidence =
        targetEvidenceSnap.data() as StoredVerifiedCompetencyEvidenceDoc;
      const userEvidences = evidencesSnap.docs.map(
        (d) => d.data() as StoredVerifiedCompetencyEvidenceDoc
      );
      const userAdjustmentsBefore = adjustmentsSnap.docs.map(
        (d) => d.data() as StoredCompetencyBadgeAdjustmentDoc
      );

      if (existingAdjSnap.exists) {
        const existingAdj =
          existingAdjSnap.data() as StoredCompetencyBadgeAdjustmentDoc;
        if (!isSameCompetencyAdjustmentLogicalPayload(existingAdj, adjustment)) {
          throw new CompetencyBadgeStoreError(
            'CONFLICTING_DUPLICATE_ADJUSTMENT',
            409,
            `El ajuste '${adjustment.adjustmentId}' ya existe con datos en conflicto.`
          );
        }
        const replayState = evaluateCompetencyBadgesForUser(adjustment.userId, {
          evidences: userEvidences,
          adjustments: userAdjustmentsBefore,
          catalog,
        });
        const storedSummary = summarySnap.exists
          ? (summarySnap.data() as StoredUserCompetencyBadgeSummaryDoc)
          : buildSummaryDoc(replayState, existingAdj.createdAt);
        return {
          idempotentReplay: true,
          adjustmentDocId,
          userState: replayState,
          storedSummary,
        };
      }

      const nextState = evaluateCompetencyBadgesForUser(adjustment.userId, {
        evidences: userEvidences,
        adjustments: [...userAdjustmentsBefore, adjustment],
        catalog,
      });

      const rejectedThisAdj = nextState.rejectedRecords.find(
        (r) => r.recordType === 'adjustment' && r.recordId === adjustment.adjustmentId
      );
      if (rejectedThisAdj) {
        throw new CompetencyBadgeStoreError(
          'INVALID_STORE_RECORD',
          400,
          rejectedThisAdj.detail
        );
      }

      const nowIso = new Date().toISOString();
      const previousStatus =
        targetEvidence.status === 'verified' && !targetEvidence.isRevoked
          ? 'verified'
          : 'rejected';
      const nextRevoked =
        adjustment.action === 'revocation' ? true : targetEvidence.isRevoked;
      const nextStatus: 'verified' | 'rejected' =
        adjustment.action === 'revocation'
          ? 'rejected'
          : adjustment.correctedStatus ?? previousStatus;
      const nextScore =
        adjustment.action === 'correction' && adjustment.correctedScore !== undefined
          ? adjustment.correctedScore
          : targetEvidence.effectiveScore;

      const updatedEvidence: StoredVerifiedCompetencyEvidenceDoc = {
        ...targetEvidence,
        isRevoked: nextRevoked,
        effectiveScore: nextScore,
        updatedAt: nowIso,
      };
      const storedAdj: StoredCompetencyBadgeAdjustmentDoc = {
        ...adjustment,
        adjustmentDocId,
        previousStatus,
        newStatus: nextStatus,
        createdAt: nowIso,
      };

      const storedSummary = buildSummaryDoc(nextState, nowIso);
      const nextBadgeDocs = buildBadgeRecordDocs(nextState, nowIso);
      const nextBadgeIds = new Set(nextBadgeDocs.map((d) => d.badgeId));

      tx.set(targetEvidenceRef, updatedEvidence);
      tx.set(adjRef, storedAdj);
      tx.set(summaryRef, storedSummary);
      for (const badgeDoc of nextBadgeDocs) {
        tx.set(badgesColRef.doc(badgeDoc.badgeId), badgeDoc);
      }
      for (const prevDoc of badgesSnap.docs) {
        if (!nextBadgeIds.has(prevDoc.id)) {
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

  async getUserCompetencyBadgeSummary(
    userId: string
  ): Promise<StoredUserCompetencyBadgeSnapshot | null> {
    const summaryRef = this.db
      .collection(COMPETENCY_BADGE_COLLECTIONS.userCompetencyBadges)
      .doc(userId);
    const [summarySnap, badgesSnap] = await Promise.all([
      summaryRef.get(),
      summaryRef.collection(COMPETENCY_BADGE_COLLECTIONS.badgesSubcollection).get(),
    ]);
    if (!summarySnap.exists) {
      return null;
    }
    return {
      summary: summarySnap.data() as StoredUserCompetencyBadgeSummaryDoc,
      badges: badgesSnap.docs.map((d) => d.data() as StoredUserCompetencyBadgeRecordDoc),
    };
  }
}

export function createProductionCompetencyBadgeStore(
  env: NodeJS.ProcessEnv = process.env
): CompetencyBadgeStore {
  const firestoreState = getFirebaseAdminFirestoreIfEnabled(env);
  if (!firestoreState.enabled) {
    return new DisabledCompetencyBadgeStore(firestoreState.reason);
  }
  return new FirestoreAdminCompetencyBadgeStore(firestoreState.db);
}
