export type SubjectMedalSourceType =
  | 'server_verified_subject_approval'
  | 'trusted_admin_audit';

export type UntrustedSubjectClientSourceType =
  | 'local_practice'
  | 'completed_lessons_array'
  | 'global_degree_exam_simulator'
  | 'local_storage'
  | 'client_quiz'
  | 'client_sync';

export type SubjectMedalStatus = 'approved' | 'revoked';

export type SubjectApprovalRejectionReason =
  | 'MISSING_USER_ID'
  | 'USER_ID_MISMATCH'
  | 'MISSING_SUBJECT_ID'
  | 'UNKNOWN_SUBJECT'
  | 'SUBJECT_COURSE_MISMATCH'
  | 'MISSING_APPROVAL_REFERENCE'
  | 'INVALID_EVALUATION_DATE'
  | 'UNTRUSTED_OR_CLIENT_ONLY_EVIDENCE'
  | 'NON_PASSING_APPROVAL_STATUS'
  | 'AUTO_GRANT_DISABLED_IN_PRODUCTION'
  | 'INVALID_ADJUSTMENT_REFERENCE'
  | 'ADJUSTMENT_TARGET_NOT_FOUND'
  | 'MISSING_CORRECTION_VALUE';

export interface SubjectCatalogEntry {
  /** Identificador canónico de la asignatura (ej. FAR-101, LEG-405). */
  readonly subjectId: string;
  /** Identificador del curso correspondiente en STUDENT_LESSONS (ej. st-lesson-1-ladme). */
  readonly courseLessonId: string;
  /** Código visible de la asignatura en la malla TENS. */
  readonly code: string;
  /** Título oficial de la asignatura en STUDENT_LESSONS. */
  readonly title: string;
  /** Porcentaje o nota mínima aprobatoria opcional según fuente oficial de asignatura. */
  readonly passingScore?: number;
  /** Escala opcional si la fuente oficial reporta puntaje numérico. */
  readonly scale?: 'percentage' | 'chilean_grade_1_to_7';
}

export interface TrustedSubjectVerificationEvidence {
  readonly sourceType: SubjectMedalSourceType;
  readonly verificationId: string;
  readonly verifiedAt: string;
  readonly issuer: string;
  readonly clientVerifiedOnly?: false;
  readonly serverApprovalHash?: string;
}

export interface UntrustedSubjectEvidenceShape {
  readonly sourceType?: UntrustedSubjectClientSourceType | string;
  readonly verificationId?: string;
  readonly verifiedAt?: string;
  readonly issuer?: string;
  readonly clientVerifiedOnly?: boolean;
}

export interface VerifiedSubjectApprovalInput {
  readonly approvalReferenceId: string;
  readonly userId: string;
  readonly subjectId: string;
  /** Si se incluye, debe coincidir con `courseLessonId` de la asignatura en catálogo. */
  readonly courseId?: string;
  readonly evaluatedAt: string;
  readonly status: 'approved' | 'rejected' | 'pending' | string;
  readonly passed: boolean;
  readonly score?: number;
  readonly passingScore?: number;
  readonly evidence: TrustedSubjectVerificationEvidence | UntrustedSubjectEvidenceShape | null | undefined;
}

export type SubjectAdjustmentAction = 'correction' | 'revocation';

export interface AuthorizedSubjectAdjustmentInput {
  readonly adjustmentId: string;
  readonly userId: string;
  readonly subjectId: string;
  readonly targetApprovalReferenceId: string;
  readonly action: SubjectAdjustmentAction;
  readonly reason: string;
  readonly referenceId: string;
  readonly authorizedAt: string;
  readonly authorizedBy: string;
  readonly evidence: TrustedSubjectVerificationEvidence | UntrustedSubjectEvidenceShape | null | undefined;
  /** Obligatorio cuando action === 'correction' */
  readonly correctedStatus?: 'approved' | 'rejected';
  readonly correctedPassed?: boolean;
  readonly correctedScore?: number;
  readonly correctedEvaluatedAt?: string;
}

export interface SubjectMedalHistoryEntry {
  readonly action: 'granted' | 'upgraded_retry' | 'correction' | 'revocation';
  readonly timestamp: string;
  readonly referenceId: string;
  readonly reason: string;
  readonly actor: string;
  readonly approvalReferenceId: string;
  readonly previousStatus: SubjectMedalStatus | null;
  readonly newStatus: SubjectMedalStatus;
  readonly previousScore: number | null;
  readonly newScore: number | null;
}

export interface ActiveSubjectMedalRecord {
  readonly medalId: string;
  readonly userId: string;
  readonly subjectId: string;
  readonly courseLessonId: string;
  readonly subjectCode: string;
  readonly subjectTitle: string;
  readonly status: 'approved';
  readonly supportingApprovalReferenceId: string;
  readonly supportingVerificationId: string;
  readonly evaluatedAt: string;
  readonly effectiveScore: number | null;
  readonly passingScore: number | null;
  readonly lastReferenceId: string;
  readonly history: readonly SubjectMedalHistoryEntry[];
}

export interface RevokedSubjectMedalRecord {
  readonly medalId: string;
  readonly userId: string;
  readonly subjectId: string;
  readonly courseLessonId: string;
  readonly subjectCode: string;
  readonly subjectTitle: string;
  readonly status: 'revoked';
  readonly revokedApprovalReferenceIds: readonly string[];
  readonly lastRevocationReferenceId: string;
  readonly lastRevocationReason: string;
  readonly lastRevokedAt: string;
  readonly evaluatedAt: string;
  readonly effectiveScore: number | null;
  readonly history: readonly SubjectMedalHistoryEntry[];
}

export interface RejectedSubjectApprovalRecord {
  readonly recordType: 'approval' | 'adjustment';
  readonly recordId: string;
  readonly userId: string;
  readonly subjectId: string;
  readonly reasonCode: SubjectApprovalRejectionReason;
  readonly detail: string;
}

export interface SubjectMedalIntegrationGuardStatus {
  readonly autoGrantEnabledInProduction: false;
  readonly trustedSubjectApprovalSourceAvailable: boolean;
  readonly excludedClientSources: readonly string[];
  readonly reason: string;
}

export interface UserSubjectMedalState {
  readonly userId: string;
  readonly activeMedals: readonly ActiveSubjectMedalRecord[];
  readonly revokedMedals: readonly RevokedSubjectMedalRecord[];
  readonly activeSubjectMedalCount: number;
  readonly approvedSubjectIds: readonly string[];
  /** Garantía de aislamiento respecto al dominio de trofeos por evaluaciones */
  readonly incrementsEvaluationTrophyCount: false;
  readonly affectsTrophyMilestones: false;
  readonly rejectedRecords: readonly RejectedSubjectApprovalRecord[];
  readonly totalVerifiedApprovalsProcessed: number;
  readonly totalRevokedApprovals: number;
  readonly integrationGuard: SubjectMedalIntegrationGuardStatus;
}

export interface SubjectMedalEvaluationOptions {
  readonly catalog?: readonly SubjectCatalogEntry[];
  readonly approvals: readonly VerifiedSubjectApprovalInput[];
  readonly adjustments?: readonly AuthorizedSubjectAdjustmentInput[];
}
