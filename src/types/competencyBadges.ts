import type { BadgeRarity } from './pharmacy.ts';

export type CompetencyBadgeSourceType =
  | 'server_verified_competency_evidence'
  | 'trusted_admin_audit';

export type UntrustedCompetencyEvidenceSource =
  | 'local_storage'
  | 'screen_visit'
  | 'sheet_open'
  | 'local_counter'
  | 'global_score_only'
  | 'subject_approval_only'
  | 'client_browser'
  | 'client_sync'
  | 'self_reported_flashcards'
  | 'feedback_form';

export type CompetencyEvidenceKind =
  | 'clinical_case_rubric'
  | 'progressive_competency_assessment'
  | 'regulatory_audit_evaluation'
  | 'cold_chain_protocol_check'
  | 'dosage_calculation_exam'
  | 'pharmacovigilance_notification_sim'
  | 'clinical_justification_rubric';

export type CompetencyBadgeStatus = 'active' | 'revoked';

export type CompetencyCriterionStatus =
  | 'verifiable_contract_pending_server_source'
  | 'pending_objective_criterion';

export type BadgeProvenanceStatus =
  | 'technical_base_pending_historical_validation';

export type BadgeDocumentaryApprovalStatus =
  | 'not_documentarily_approved';

export type GamDoc07RegistryStatus =
  | 'absent_not_activated';

export type CompetencyBadgeRejectionReason =
  | 'MISSING_USER_ID'
  | 'USER_ID_MISMATCH'
  | 'MISSING_BADGE_ID'
  | 'UNAPPROVED_GAM_DOC_07_OR_RESERVE'
  | 'UNKNOWN_BADGE'
  | 'CONDITION_VERSION_MISMATCH'
  | 'COMPETENCY_DOMAIN_MISMATCH'
  | 'CONDITION_PENDING_OBJECTIVE_CRITERION'
  | 'INVALID_EVIDENCE_DATE'
  | 'MISSING_EVIDENCE_OR_SOURCE_REF'
  | 'NON_COMPETENCY_OR_UNTRUSTED_EVIDENCE'
  | 'UNSUPPORTED_EVIDENCE_KIND_FOR_CONDITION'
  | 'NON_PASSING_EVIDENCE_STATUS'
  | 'INVALID_ADJUSTMENT_REFERENCE'
  | 'ADJUSTMENT_TARGET_NOT_FOUND'
  | 'MISSING_CORRECTION_VALUE';

export interface CompetencyBadgeCatalogEntry {
  /** Identificador estable de insignia proveniente de ALL_BADGES. */
  readonly badgeId: string;
  readonly title: string;
  readonly description: string;
  readonly category: string;
  readonly requirement: string;
  readonly iconName: string;
  readonly hasImageAsset: boolean;
  readonly rarity: BadgeRarity;
  readonly difficultyMilestone?: string;
  readonly legalFramework?: string;
  readonly learningTip?: string;
  /** Dominio competencial explícito de esta insignia. */
  readonly competencyDomain: string;
  /** Identificador y versión estable de la condición evaluable. */
  readonly conditionId: string;
  readonly conditionVersion: string;
  readonly criterionStatus: CompetencyCriterionStatus;
  readonly acceptedEvidenceKinds: readonly CompetencyEvidenceKind[];
  readonly pendingCriterionReason: string | null;
  readonly provenanceStatus: BadgeProvenanceStatus;
  readonly documentaryApprovalStatus: BadgeDocumentaryApprovalStatus;
}

export interface CompetencyBadgeCatalogProvenance {
  readonly totalExistingTechnicalBaseCount: 35;
  readonly provenanceStatus: BadgeProvenanceStatus;
  readonly documentaryApprovalStatus: BadgeDocumentaryApprovalStatus;
  readonly documentaryApprovalClaimed: false;
  readonly gamDoc07PresentInRepo: false;
  readonly gamDoc07ProposedCount: 48;
  readonly gamDoc07ActivationState: GamDoc07RegistryStatus;
  readonly futureReservesActivated: false;
  readonly customRanksOrRaritiesAssigned: false;
  readonly note: string;
}

export interface TrustedCompetencyVerificationEvidence {
  readonly sourceType: CompetencyBadgeSourceType;
  readonly verificationId: string;
  readonly verifiedAt: string;
  readonly issuer: string;
  readonly clientVerifiedOnly?: false;
  readonly serverEvidenceHash?: string;
}

export interface UntrustedCompetencyEvidenceShape {
  readonly sourceType?: UntrustedCompetencyEvidenceSource | string;
  readonly verificationId?: string;
  readonly verifiedAt?: string;
  readonly issuer?: string;
  readonly clientVerifiedOnly?: boolean;
}

export interface VerifiedCompetencyEvidenceInput {
  readonly evidenceId: string;
  readonly userId: string;
  readonly badgeId: string;
  readonly conditionVersion: string;
  readonly competencyDomain: string;
  readonly evidenceKind: CompetencyEvidenceKind | UntrustedCompetencyEvidenceSource | string;
  readonly sourceRef: string;
  readonly evaluatedAt: string;
  readonly status: 'verified' | 'rejected' | 'pending' | string;
  readonly passed: boolean;
  readonly score?: number;
  readonly passingScore?: number;
  readonly evidence:
    | TrustedCompetencyVerificationEvidence
    | UntrustedCompetencyEvidenceShape
    | null
    | undefined;
}

export type CompetencyAdjustmentAction = 'correction' | 'revocation';

export interface AuthorizedCompetencyAdjustmentInput {
  readonly adjustmentId: string;
  readonly userId: string;
  readonly badgeId: string;
  readonly targetEvidenceId: string;
  readonly action: CompetencyAdjustmentAction;
  readonly reason: string;
  readonly referenceId: string;
  readonly authorizedAt: string;
  readonly authorizedBy: string;
  readonly evidence:
    | TrustedCompetencyVerificationEvidence
    | UntrustedCompetencyEvidenceShape
    | null
    | undefined;
  readonly correctedStatus?: 'verified' | 'rejected';
  readonly correctedPassed?: boolean;
  readonly correctedScore?: number;
  readonly correctedEvaluatedAt?: string;
}

export interface CompetencyBadgeHistoryEntry {
  readonly action: 'granted' | 'revalidated_or_improved' | 'correction' | 'revocation';
  readonly timestamp: string;
  readonly referenceId: string;
  readonly reason: string;
  readonly actor: string;
  readonly evidenceId: string;
  readonly conditionVersion: string;
  readonly previousStatus: CompetencyBadgeStatus | null;
  readonly newStatus: CompetencyBadgeStatus;
  readonly previousScore: number | null;
  readonly newScore: number | null;
}

export interface ActiveCompetencyBadgeRecord {
  readonly recordId: string;
  readonly userId: string;
  readonly badgeId: string;
  readonly title: string;
  readonly competencyDomain: string;
  readonly conditionId: string;
  readonly conditionVersion: string;
  readonly category: string;
  readonly originalRarity: BadgeRarity;
  readonly status: 'active';
  readonly supportingEvidenceId: string;
  readonly supportingSourceRef: string;
  readonly supportingVerificationId: string;
  readonly evidenceKind: CompetencyEvidenceKind;
  readonly evaluatedAt: string;
  readonly effectiveScore: number | null;
  readonly passingScore: number | null;
  readonly lastReferenceId: string;
  readonly history: readonly CompetencyBadgeHistoryEntry[];
}

export interface RevokedCompetencyBadgeRecord {
  readonly recordId: string;
  readonly userId: string;
  readonly badgeId: string;
  readonly title: string;
  readonly competencyDomain: string;
  readonly conditionId: string;
  readonly conditionVersion: string;
  readonly status: 'revoked';
  readonly revokedEvidenceIds: readonly string[];
  readonly lastRevocationReferenceId: string;
  readonly lastRevocationReason: string;
  readonly lastRevokedAt: string;
  readonly evaluatedAt: string;
  readonly effectiveScore: number | null;
  readonly history: readonly CompetencyBadgeHistoryEntry[];
}

export interface RejectedCompetencyEvidenceRecord {
  readonly recordType: 'evidence' | 'adjustment';
  readonly recordId: string;
  readonly userId: string;
  readonly badgeId: string;
  readonly reasonCode: CompetencyBadgeRejectionReason;
  readonly detail: string;
}

export interface CompetencyBadgeIntegrationGuardStatus {
  readonly autoGrantEnabledInProduction: false;
  readonly trustedCompetencySourceAvailable: boolean;
  readonly excludedNonCompetencySignals: readonly string[];
  readonly reason: string;
}

export interface UserCompetencyBadgeState {
  readonly userId: string;
  readonly activeBadges: readonly ActiveCompetencyBadgeRecord[];
  readonly revokedBadges: readonly RevokedCompetencyBadgeRecord[];
  readonly activeCompetencyBadgeCount: number;
  readonly awardedBadgeIds: readonly string[];
  /** Garantías estrictas de aislamiento entre dominios */
  readonly incrementsEvaluationTrophyCount: false;
  readonly affectsTrophyMilestones: false;
  readonly altersGrades: false;
  readonly grantsProfessionalAttribution: false;
  readonly rejectedRecords: readonly RejectedCompetencyEvidenceRecord[];
  readonly totalVerifiedEvidencesProcessed: number;
  readonly totalRevokedEvidences: number;
  readonly integrationGuard: CompetencyBadgeIntegrationGuardStatus;
}

export interface CompetencyBadgeEvaluationOptions {
  readonly catalog?: readonly CompetencyBadgeCatalogEntry[];
  readonly evidences: readonly VerifiedCompetencyEvidenceInput[];
  readonly adjustments?: readonly AuthorizedCompetencyAdjustmentInput[];
}
