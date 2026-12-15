/**
 * Contratos de dominio para reglas base de trofeos por evaluaciones.
 *
 * Alcance y límites:
 * - No modifica medallas de asignatura ni insignias existentes (`BadgeItem`).
 * - Mantiene las escalas reales del proyecto: porcentaje (0..100) y nota chilena (1.0..7.0).
 * - Las categorías visuales de trofeo quedan sin asignar (`null`) hasta disponer de
 *   la definición oficial GAM-DOC-06 DEC-01.
 * - Exige resultados verificados por una fuente confiable; rechaza banderas o notas
 *   afirmadas únicamente por el navegador del cliente.
 */

export type AssessmentScale = 'percentage' | 'chilean_grade_1_to_7';

export type AssessmentDomainKind = 'assessment_module' | 'degree_exam' | 'case_simulation';

/**
 * Fuentes confiables permitidas como evidencia de evaluación o ajuste.
 * Los eventos originados solo en el navegador del usuario quedan excluidos por contrato.
 */
export type TrustedVerificationSourceType = 'server_graded_attempt' | 'trusted_admin_audit';

export interface TrustedVerificationEvidence {
  readonly sourceType: TrustedVerificationSourceType;
  readonly verificationId: string;
  readonly verifiedAt: string;
  readonly issuer: string;
  readonly serverAttemptHash?: string;
}

export interface AssessmentCatalogEntry {
  readonly assessmentId: string;
  readonly title: string;
  readonly kind: AssessmentDomainKind;
  readonly sourceModule: 'AssessmentsHub' | 'StudentAcademy' | 'CasesSimulator';
  readonly scale: AssessmentScale;
  readonly minScore: number;
  readonly maxScore: number;
  readonly passingScore: number;
  readonly legacyFirestoreTitle?: string;
}

/**
 * Registro de intento de evaluación previamente verificado por una fuente confiable.
 * Precondición: `evidence` debe provenir de corrección/auditoría confiable en servidor.
 */
export interface VerifiedAssessmentAttemptInput {
  readonly userId: string;
  readonly assessmentId: string;
  readonly attemptId: string;
  readonly scale: AssessmentScale;
  readonly score: number;
  readonly evaluatedAt: string;
  readonly evidence: TrustedVerificationEvidence;
  /**
   * Campo defensivo explícito: si llega en true (por ejemplo desde un adaptador
   * sin verificación real), la regla rechaza el registro.
   */
  readonly clientVerifiedOnly?: boolean;
}

export type AuthorizedAdjustmentAction = 'correction' | 'revocation';

export interface AuthorizedAssessmentAdjustmentInput {
  readonly adjustmentId: string;
  readonly userId: string;
  readonly assessmentId: string;
  readonly targetAttemptId: string;
  readonly action: AuthorizedAdjustmentAction;
  readonly reason: string;
  readonly referenceId: string;
  readonly authorizedAt: string;
  readonly authorizedBy: string;
  readonly evidence: TrustedVerificationEvidence;
  readonly correctedScale?: AssessmentScale;
  readonly correctedScore?: number;
}

export interface AdjustmentHistoryEntry {
  readonly adjustmentId: string;
  readonly action: AuthorizedAdjustmentAction;
  readonly referenceId: string;
  readonly reason: string;
  readonly authorizedAt: string;
  readonly authorizedBy: string;
  readonly verificationId: string;
  readonly previousScore: number;
  readonly newScore: number;
  readonly previousPassed: boolean;
  readonly newPassed: boolean;
}

export type TrophyVisualCategoryStatus = 'unassigned_pending_dec_01';

export interface ActiveTrophyRecord {
  readonly userId: string;
  readonly assessmentId: string;
  readonly assessmentTitle: string;
  readonly kind: AssessmentDomainKind;
  readonly supportingAttemptId: string;
  readonly supportingVerificationId: string;
  readonly scale: AssessmentScale;
  readonly effectiveScore: number;
  readonly passingScore: number;
  readonly evaluatedAt: string;
  /**
   * Sin asignar mientras GAM-DOC-06 DEC-01 no esté disponible en el repositorio.
   */
  readonly visualCategory: null;
  readonly visualCategoryStatus: TrophyVisualCategoryStatus;
  readonly history: readonly AdjustmentHistoryEntry[];
}

export interface RevokedTrophyRecord {
  readonly userId: string;
  readonly assessmentId: string;
  readonly revokedAttemptIds: readonly string[];
  readonly lastRevocationReferenceId: string;
  readonly lastRevokedAt: string;
  readonly history: readonly AdjustmentHistoryEntry[];
}

export interface NonPassingAttemptSummary {
  readonly userId: string;
  readonly assessmentId: string;
  readonly attemptId: string;
  readonly scale: AssessmentScale;
  readonly effectiveScore: number;
  readonly passingScore: number;
  readonly evaluatedAt: string;
  readonly history: readonly AdjustmentHistoryEntry[];
}

export type CollectionMilestoneId =
  | 'milestone_10_distinct_assessments'
  | 'milestone_20_distinct_assessments';

export interface CollectionMilestone {
  readonly id: CollectionMilestoneId;
  readonly label: string;
  readonly threshold: 10 | 20;
  readonly currentDistinctPassedCount: number;
  readonly unlocked: boolean;
  /**
   * Los hitos de colección son reconocimientos separados y nunca suman al conteo de trofeos.
   */
  readonly incrementsTrophyCount: false;
}

export type RejectedRecordReason =
  | 'missing_user_id'
  | 'missing_assessment_id'
  | 'missing_attempt_id'
  | 'unknown_assessment_id'
  | 'untrusted_or_missing_evidence'
  | 'client_flag_not_accepted'
  | 'invalid_evaluated_at'
  | 'incompatible_scale'
  | 'non_numeric_score'
  | 'score_out_of_range'
  | 'conflicting_duplicate_attempt'
  | 'invalid_adjustment_record'
  | 'adjustment_target_not_found'
  | 'conflicting_duplicate_adjustment';

export interface RejectedAssessmentRecord {
  readonly recordType: 'attempt' | 'adjustment';
  readonly userId?: string;
  readonly assessmentId?: string;
  readonly recordId?: string;
  readonly reason: RejectedRecordReason;
  readonly detail: string;
}

export interface TrophyIntegrationGuardStatus {
  readonly autoGrantEnabledInProduction: false;
  readonly dec01VisualCategoriesDefined: false;
  readonly reason: string;
  readonly requiredConditions: readonly string[];
}

export interface UserTrophyState {
  readonly userId: string;
  readonly activeTrophyCount: number;
  readonly distinctPassedAssessmentsCount: number;
  readonly activeTrophies: readonly ActiveTrophyRecord[];
  readonly revokedTrophies: readonly RevokedTrophyRecord[];
  readonly nonPassingAttempts: readonly NonPassingAttemptSummary[];
  readonly collectionMilestones: readonly [CollectionMilestone, CollectionMilestone];
  readonly rejectedRecords: readonly RejectedAssessmentRecord[];
  readonly integrationGuard: TrophyIntegrationGuardStatus;
}

export interface TrophyEvaluationResult {
  readonly users: Readonly<Record<string, UserTrophyState>>;
  readonly rejectedRecords: readonly RejectedAssessmentRecord[];
  readonly integrationGuard: TrophyIntegrationGuardStatus;
}
