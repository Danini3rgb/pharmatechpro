import type {
  ActiveSubjectMedalRecord,
  AuthorizedSubjectAdjustmentInput,
  RejectedSubjectApprovalRecord,
  RevokedSubjectMedalRecord,
  SubjectCatalogEntry,
  SubjectMedalEvaluationOptions,
  SubjectMedalHistoryEntry,
  SubjectMedalIntegrationGuardStatus,
  TrustedSubjectVerificationEvidence,
  UntrustedSubjectEvidenceShape,
  UserSubjectMedalState,
  VerifiedSubjectApprovalInput,
} from '../types/subjectMedals.ts';
import { buildSubjectCatalogMap } from './subjectMedalCatalog.ts';

/**
 * Guardia explícita para el proyecto actual:
 * No existe fuente verificada en servidor que acredite la aprobación final
 * de asignaturas completas. `completedStudentLessons`, `quickCheck`,
 * `studentExamScore` (simulacro global único de grado) y `localStorage`
 * quedan excluidos por diseño.
 */
export const SUBJECT_MEDAL_INTEGRATION_GUARD: SubjectMedalIntegrationGuardStatus = {
  autoGrantEnabledInProduction: false,
  trustedSubjectApprovalSourceAvailable: false,
  excludedClientSources: [
    'completedStudentLessons',
    'studentAcademy_quickCheck',
    'studentExamScore_global_simulator',
    'localStorage',
    'users/{uid}',
    'evaluations/{id}',
  ],
  reason:
    'La emisión real de medallas por asignatura permanece desactivada porque el proyecto solo cuenta con avance local de diapositivas y un simulacro global de grado en cliente, sin fuente de aprobación final verificada por asignatura en servidor.',
};

const ALLOWED_SERVER_SOURCES = new Set<string>([
  'server_verified_subject_approval',
  'trusted_admin_audit',
]);

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isValidIsoTimestamp(value: unknown): value is string {
  if (!isNonEmptyString(value)) return false;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed);
}

export function isTrustedSubjectEvidence(
  evidence: TrustedSubjectVerificationEvidence | UntrustedSubjectEvidenceShape | null | undefined
): evidence is TrustedSubjectVerificationEvidence {
  if (!evidence || typeof evidence !== 'object') {
    return false;
  }
  if (evidence.clientVerifiedOnly === true) {
    return false;
  }
  if (!isNonEmptyString(evidence.sourceType) || !ALLOWED_SERVER_SOURCES.has(evidence.sourceType)) {
    return false;
  }
  if (!isNonEmptyString(evidence.verificationId) || !isNonEmptyString(evidence.issuer)) {
    return false;
  }
  if (!isValidIsoTimestamp(evidence.verifiedAt)) {
    return false;
  }
  return true;
}

function isValidFiniteScore(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

function resolvePassingThreshold(
  approval: VerifiedSubjectApprovalInput,
  catalogEntry: SubjectCatalogEntry
): number | null {
  if (isValidFiniteScore(approval.passingScore)) {
    return approval.passingScore;
  }
  if (isValidFiniteScore(catalogEntry.passingScore)) {
    return catalogEntry.passingScore;
  }
  return null;
}

interface EffectiveApprovalState {
  readonly approval: VerifiedSubjectApprovalInput;
  readonly catalogEntry: SubjectCatalogEntry;
  readonly effectiveScore: number | null;
  readonly passingScore: number | null;
  readonly effectiveEvaluatedAt: string;
  readonly effectivePassed: boolean;
  readonly effectiveStatus: 'approved' | 'rejected';
  readonly isRevoked: boolean;
  readonly revocationReferenceId: string | null;
  readonly revocationReason: string | null;
  readonly revocationTimestamp: string | null;
  readonly adjustmentHistory: SubjectMedalHistoryEntry[];
}

function compareApprovalsDeterministic(
  a: EffectiveApprovalState,
  b: EffectiveApprovalState
): number {
  // 1. Mayor puntaje verificado (cuando ambos tienen puntaje) gana al consolidar reintentos
  const scoreA = a.effectiveScore;
  const scoreB = b.effectiveScore;
  if (scoreA !== null && scoreB !== null && scoreA !== scoreB) {
    return scoreB - scoreA;
  }
  if (scoreA !== null && scoreB === null) return -1;
  if (scoreA === null && scoreB !== null) return 1;

  // 2. Fecha de evaluación más reciente gana en reintento / actualización sin cambio de puntaje
  const timeA = Date.parse(a.effectiveEvaluatedAt);
  const timeB = Date.parse(b.effectiveEvaluatedAt);
  if (timeA !== timeB) {
    return timeB - timeA;
  }

  // 3. Desempate lexicográfico estable por approvalReferenceId
  return a.approval.approvalReferenceId.localeCompare(b.approval.approvalReferenceId);
}

function compareApprovalsChronological(
  a: EffectiveApprovalState,
  b: EffectiveApprovalState
): number {
  const timeA = Date.parse(a.effectiveEvaluatedAt);
  const timeB = Date.parse(b.effectiveEvaluatedAt);
  if (timeA !== timeB) {
    return timeA - timeB;
  }
  return a.approval.approvalReferenceId.localeCompare(b.approval.approvalReferenceId);
}

export function evaluateSubjectMedalsForUser(
  targetUserId: string,
  options: SubjectMedalEvaluationOptions
): UserSubjectMedalState {
  const normalizedTargetUserId = targetUserId.trim();
  const catalogMap = buildSubjectCatalogMap(options.catalog);
  const rejectedRecords: RejectedSubjectApprovalRecord[] = [];

  if (!normalizedTargetUserId) {
    return {
      userId: '',
      activeMedals: [],
      revokedMedals: [],
      activeSubjectMedalCount: 0,
      approvedSubjectIds: [],
      incrementsEvaluationTrophyCount: false,
      affectsTrophyMilestones: false,
      rejectedRecords: [
        {
          recordType: 'approval',
          recordId: 'N/A',
          userId: '',
          subjectId: '',
          reasonCode: 'MISSING_USER_ID',
          detail: 'Se requiere un identificador de usuario autenticado válido.',
        },
      ],
      totalVerifiedApprovalsProcessed: 0,
      totalRevokedApprovals: 0,
      integrationGuard: SUBJECT_MEDAL_INTEGRATION_GUARD,
    };
  }

  const stateByApprovalKey = new Map<string, EffectiveApprovalState>();

  for (const approval of options.approvals) {
    const rawApprovalRef = isNonEmptyString(approval.approvalReferenceId)
      ? approval.approvalReferenceId.trim()
      : 'SIN_REFERENCIA';
    const rawSubjectId = isNonEmptyString(approval.subjectId) ? approval.subjectId.trim() : '';
    const rawUserId = isNonEmptyString(approval.userId) ? approval.userId.trim() : '';

    if (!rawUserId) {
      rejectedRecords.push({
        recordType: 'approval',
        recordId: rawApprovalRef,
        userId: '',
        subjectId: rawSubjectId,
        reasonCode: 'MISSING_USER_ID',
        detail: 'El registro de aprobación no especifica userId.',
      });
      continue;
    }

    if (rawUserId !== normalizedTargetUserId) {
      rejectedRecords.push({
        recordType: 'approval',
        recordId: rawApprovalRef,
        userId: rawUserId,
        subjectId: rawSubjectId,
        reasonCode: 'USER_ID_MISMATCH',
        detail: `Aislamiento estricto: el registro pertenece a '${rawUserId}', no a '${normalizedTargetUserId}'.`,
      });
      continue;
    }

    if (!isNonEmptyString(approval.approvalReferenceId)) {
      rejectedRecords.push({
        recordType: 'approval',
        recordId: rawApprovalRef,
        userId: rawUserId,
        subjectId: rawSubjectId,
        reasonCode: 'MISSING_APPROVAL_REFERENCE',
        detail: 'La aprobación no incluye un identificador/referencia oficial de aprobación.',
      });
      continue;
    }

    if (!rawSubjectId) {
      rejectedRecords.push({
        recordType: 'approval',
        recordId: rawApprovalRef,
        userId: rawUserId,
        subjectId: '',
        reasonCode: 'MISSING_SUBJECT_ID',
        detail: 'La aprobación no especifica subjectId.',
      });
      continue;
    }

    const catalogEntry = catalogMap.get(rawSubjectId);
    if (!catalogEntry) {
      rejectedRecords.push({
        recordType: 'approval',
        recordId: rawApprovalRef,
        userId: rawUserId,
        subjectId: rawSubjectId,
        reasonCode: 'UNKNOWN_SUBJECT',
        detail: `La asignatura '${rawSubjectId}' no existe en el catálogo oficial de asignaturas.`,
      });
      continue;
    }

    if (
      isNonEmptyString(approval.courseId) &&
      approval.courseId.trim() !== catalogEntry.courseLessonId
    ) {
      rejectedRecords.push({
        recordType: 'approval',
        recordId: rawApprovalRef,
        userId: rawUserId,
        subjectId: rawSubjectId,
        reasonCode: 'SUBJECT_COURSE_MISMATCH',
        detail: `El courseId '${approval.courseId.trim()}' no coincide con '${catalogEntry.courseLessonId}' para '${catalogEntry.subjectId}'.`,
      });
      continue;
    }

    if (!isValidIsoTimestamp(approval.evaluatedAt)) {
      rejectedRecords.push({
        recordType: 'approval',
        recordId: rawApprovalRef,
        userId: rawUserId,
        subjectId: rawSubjectId,
        reasonCode: 'INVALID_EVALUATION_DATE',
        detail: 'La fecha de evaluación de la asignatura es inválida.',
      });
      continue;
    }

    if (
      !isTrustedSubjectEvidence(approval.evidence) ||
      approval.evidence.sourceType !== 'server_verified_subject_approval'
    ) {
      rejectedRecords.push({
        recordType: 'approval',
        recordId: rawApprovalRef,
        userId: rawUserId,
        subjectId: rawSubjectId,
        reasonCode: 'UNTRUSTED_OR_CLIENT_ONLY_EVIDENCE',
        detail:
          'Solo se aceptan aprobaciones de asignatura emitidas por servidor confiable (`server_verified_subject_approval`).',
      });
      continue;
    }

    const passingScore = resolvePassingThreshold(approval, catalogEntry);
    const hasScore = approval.score !== undefined;
    if (hasScore && !isValidFiniteScore(approval.score)) {
      rejectedRecords.push({
        recordType: 'approval',
        recordId: rawApprovalRef,
        userId: rawUserId,
        subjectId: rawSubjectId,
        reasonCode: 'NON_PASSING_APPROVAL_STATUS',
        detail: 'El puntaje numérico de aprobación es inválido.',
      });
      continue;
    }

    const effectiveScore = hasScore ? (approval.score as number) : null;
    const meetsScoreThreshold =
      passingScore === null || effectiveScore === null || effectiveScore >= passingScore;
    const initialPassed =
      approval.status === 'approved' && approval.passed === true && meetsScoreThreshold;

    const approvalKey = `${catalogEntry.subjectId}::${rawApprovalRef}`;
    const existingDuplicate = stateByApprovalKey.get(approvalKey);
    if (existingDuplicate) {
      // Idempotencia ante registros duplicados del mismo evento/referencia de aprobación
      continue;
    }

    stateByApprovalKey.set(approvalKey, {
      approval: {
        ...approval,
        userId: rawUserId,
        subjectId: catalogEntry.subjectId,
        approvalReferenceId: rawApprovalRef,
      },
      catalogEntry,
      effectiveScore,
      passingScore,
      effectiveEvaluatedAt: approval.evaluatedAt,
      effectivePassed: initialPassed,
      effectiveStatus: initialPassed ? 'approved' : 'rejected',
      isRevoked: false,
      revocationReferenceId: null,
      revocationReason: null,
      revocationTimestamp: null,
      adjustmentHistory: [],
    });
  }

  // Aplicar correcciones y revocaciones autorizadas en orden cronológico estable
  const sortedAdjustments = [...(options.adjustments ?? [])].sort((a, b) => {
    const timeA = isValidIsoTimestamp(a.authorizedAt) ? Date.parse(a.authorizedAt) : 0;
    const timeB = isValidIsoTimestamp(b.authorizedAt) ? Date.parse(b.authorizedAt) : 0;
    if (timeA !== timeB) return timeA - timeB;
    return (a.adjustmentId || '').localeCompare(b.adjustmentId || '');
  });

  const processedAdjustmentIds = new Set<string>();

  for (const adj of sortedAdjustments) {
    const adjId = isNonEmptyString(adj.adjustmentId) ? adj.adjustmentId.trim() : 'SIN_AJUSTE';
    const adjUserId = isNonEmptyString(adj.userId) ? adj.userId.trim() : '';
    const adjSubjectId = isNonEmptyString(adj.subjectId) ? adj.subjectId.trim() : '';

    if (!adjUserId || adjUserId !== normalizedTargetUserId) {
      rejectedRecords.push({
        recordType: 'adjustment',
        recordId: adjId,
        userId: adjUserId,
        subjectId: adjSubjectId,
        reasonCode: 'USER_ID_MISMATCH',
        detail: 'El ajuste administrativo corresponde a otro usuario.',
      });
      continue;
    }

    if (processedAdjustmentIds.has(adjId)) {
      continue;
    }

    if (
      !isTrustedSubjectEvidence(adj.evidence) ||
      adj.evidence.sourceType !== 'trusted_admin_audit'
    ) {
      rejectedRecords.push({
        recordType: 'adjustment',
        recordId: adjId,
        userId: adjUserId,
        subjectId: adjSubjectId,
        reasonCode: 'UNTRUSTED_OR_CLIENT_ONLY_EVIDENCE',
        detail: 'Los ajustes y revocaciones requieren evidencia `trusted_admin_audit` del servidor.',
      });
      continue;
    }

    if (
      !isNonEmptyString(adj.referenceId) ||
      !isNonEmptyString(adj.reason) ||
      !isNonEmptyString(adj.authorizedBy) ||
      !isValidIsoTimestamp(adj.authorizedAt)
    ) {
      rejectedRecords.push({
        recordType: 'adjustment',
        recordId: adjId,
        userId: adjUserId,
        subjectId: adjSubjectId,
        reasonCode: 'INVALID_ADJUSTMENT_REFERENCE',
        detail: 'El ajuste requiere referenceId, reason, authorizedBy y authorizedAt válidos.',
      });
      continue;
    }

    const targetKey = `${adjSubjectId}::${adj.targetApprovalReferenceId.trim()}`;
    const targetState = stateByApprovalKey.get(targetKey);
    if (!targetState) {
      rejectedRecords.push({
        recordType: 'adjustment',
        recordId: adjId,
        userId: adjUserId,
        subjectId: adjSubjectId,
        reasonCode: 'ADJUSTMENT_TARGET_NOT_FOUND',
        detail: `No existe aprobación verificada '${adj.targetApprovalReferenceId}' para '${adjSubjectId}'.`,
      });
      continue;
    }

    if (adj.action === 'revocation') {
      const prevStatus = targetState.effectivePassed && !targetState.isRevoked ? 'approved' : 'revoked';
      const entry: SubjectMedalHistoryEntry = {
        action: 'revocation',
        timestamp: adj.authorizedAt,
        referenceId: adj.referenceId.trim(),
        reason: adj.reason.trim(),
        actor: adj.authorizedBy.trim(),
        approvalReferenceId: targetState.approval.approvalReferenceId,
        previousStatus: prevStatus,
        newStatus: 'revoked',
        previousScore: targetState.effectiveScore,
        newScore: targetState.effectiveScore,
      };
      processedAdjustmentIds.add(adjId);
      stateByApprovalKey.set(targetKey, {
        ...targetState,
        effectivePassed: false,
        effectiveStatus: 'rejected',
        isRevoked: true,
        revocationReferenceId: adj.referenceId.trim(),
        revocationReason: adj.reason.trim(),
        revocationTimestamp: adj.authorizedAt,
        adjustmentHistory: [...targetState.adjustmentHistory, entry],
      });
      continue;
    }

    // Corrección autorizada
    const hasCorrectedScore = adj.correctedScore !== undefined;
    const hasCorrectedStatus = adj.correctedStatus !== undefined;
    const hasCorrectedPassed = adj.correctedPassed !== undefined;
    if (!hasCorrectedScore && !hasCorrectedStatus && !hasCorrectedPassed) {
      rejectedRecords.push({
        recordType: 'adjustment',
        recordId: adjId,
        userId: adjUserId,
        subjectId: adjSubjectId,
        reasonCode: 'MISSING_CORRECTION_VALUE',
        detail: 'Una corrección debe especificar correctedStatus, correctedPassed o correctedScore.',
      });
      continue;
    }

    if (hasCorrectedScore && !isValidFiniteScore(adj.correctedScore)) {
      rejectedRecords.push({
        recordType: 'adjustment',
        recordId: adjId,
        userId: adjUserId,
        subjectId: adjSubjectId,
        reasonCode: 'MISSING_CORRECTION_VALUE',
        detail: 'El puntaje corregido debe ser un número válido >= 0.',
      });
      continue;
    }

    const nextScore = hasCorrectedScore ? (adj.correctedScore as number) : targetState.effectiveScore;
    const nextStatus = adj.correctedStatus ?? targetState.effectiveStatus;
    const nextPassedFlag = adj.correctedPassed ?? (nextStatus === 'approved');
    const meetsThreshold =
      targetState.passingScore === null ||
      nextScore === null ||
      nextScore >= targetState.passingScore;
    const nextPassed = !targetState.isRevoked && nextStatus === 'approved' && nextPassedFlag && meetsThreshold;
    const nextEvalAt =
      adj.correctedEvaluatedAt && isValidIsoTimestamp(adj.correctedEvaluatedAt)
        ? adj.correctedEvaluatedAt
        : targetState.effectiveEvaluatedAt;

    const prevMedalStatus = targetState.effectivePassed && !targetState.isRevoked ? 'approved' : 'revoked';
    const nextMedalStatus = nextPassed ? 'approved' : 'revoked';

    const entry: SubjectMedalHistoryEntry = {
      action: 'correction',
      timestamp: adj.authorizedAt,
      referenceId: adj.referenceId.trim(),
      reason: adj.reason.trim(),
      actor: adj.authorizedBy.trim(),
      approvalReferenceId: targetState.approval.approvalReferenceId,
      previousStatus: prevMedalStatus,
      newStatus: nextMedalStatus,
      previousScore: targetState.effectiveScore,
      newScore: nextScore,
    };

    processedAdjustmentIds.add(adjId);
    stateByApprovalKey.set(targetKey, {
      ...targetState,
      effectiveScore: nextScore,
      effectiveEvaluatedAt: nextEvalAt,
      effectiveStatus: nextStatus,
      effectivePassed: nextPassed,
      adjustmentHistory: [...targetState.adjustmentHistory, entry],
    });
  }

  // Agrupar por subjectId: máximo 1 medalla por (userId, subjectId)
  const statesBySubject = new Map<string, EffectiveApprovalState[]>();
  let totalRevokedApprovals = 0;

  for (const state of stateByApprovalKey.values()) {
    if (state.isRevoked) {
      totalRevokedApprovals += 1;
    }
    const existing = statesBySubject.get(state.catalogEntry.subjectId) ?? [];
    existing.push(state);
    statesBySubject.set(state.catalogEntry.subjectId, existing);
  }

  const activeMedals: ActiveSubjectMedalRecord[] = [];
  const revokedMedals: RevokedSubjectMedalRecord[] = [];

  for (const [subjectId, subjectStates] of statesBySubject.entries()) {
    const passingStates = subjectStates
      .filter((s) => s.effectivePassed && !s.isRevoked)
      .sort(compareApprovalsDeterministic);

    const sample = subjectStates[0];

    if (passingStates.length > 0) {
      const winner = passingStates[0];
      const chronologicalPassing = [...passingStates].sort(compareApprovalsChronological);
      const firstGranted = chronologicalPassing[0];

      const baseHistory: SubjectMedalHistoryEntry[] = [
        {
          action: 'granted',
          timestamp: firstGranted.effectiveEvaluatedAt,
          referenceId: firstGranted.approval.approvalReferenceId,
          reason: 'Aprobación final de asignatura verificada en servidor.',
          actor: firstGranted.approval.evidence && isTrustedSubjectEvidence(firstGranted.approval.evidence)
            ? firstGranted.approval.evidence.issuer
            : 'server',
          approvalReferenceId: firstGranted.approval.approvalReferenceId,
          previousStatus: null,
          newStatus: 'approved',
          previousScore: null,
          newScore: firstGranted.effectiveScore,
        },
      ];

      for (const retry of chronologicalPassing.slice(1)) {
        baseHistory.push({
          action: 'upgraded_retry',
          timestamp: retry.effectiveEvaluatedAt,
          referenceId: retry.approval.approvalReferenceId,
          reason: 'Actualización de evidencia por reintento verificado de la misma asignatura (sin duplicar medalla).',
          actor: retry.approval.evidence && isTrustedSubjectEvidence(retry.approval.evidence)
            ? retry.approval.evidence.issuer
            : 'server',
          approvalReferenceId: retry.approval.approvalReferenceId,
          previousStatus: 'approved',
          newStatus: 'approved',
          previousScore: firstGranted.effectiveScore,
          newScore: retry.effectiveScore,
        });
      }

      const allAdjustments = subjectStates
        .flatMap((s) => s.adjustmentHistory)
        .sort((a, b) => Date.parse(a.timestamp) - Date.parse(b.timestamp));
      const fullHistory = [...baseHistory, ...allAdjustments].sort(
        (a, b) => Date.parse(a.timestamp) - Date.parse(b.timestamp)
      );
      const latestRef = fullHistory[fullHistory.length - 1]?.referenceId ?? winner.approval.approvalReferenceId;
      const evidence = winner.approval.evidence as TrustedSubjectVerificationEvidence;

      activeMedals.push({
        medalId: `medal_${normalizedTargetUserId}_${subjectId}`,
        userId: normalizedTargetUserId,
        subjectId,
        courseLessonId: winner.catalogEntry.courseLessonId,
        subjectCode: winner.catalogEntry.code,
        subjectTitle: winner.catalogEntry.title,
        status: 'approved',
        supportingApprovalReferenceId: winner.approval.approvalReferenceId,
        supportingVerificationId: evidence.verificationId,
        evaluatedAt: winner.effectiveEvaluatedAt,
        effectiveScore: winner.effectiveScore,
        passingScore: winner.passingScore,
        lastReferenceId: latestRef,
        history: fullHistory,
      });
    } else {
      // Verificar si hubo revocación o corrección que dejó la asignatura sin aprobación vigente
      const revokedOrCorrectedOut = subjectStates.filter(
        (s) => s.isRevoked || s.adjustmentHistory.length > 0
      );

      if (revokedOrCorrectedOut.length > 0) {
        const allAdjustments = subjectStates
          .flatMap((s) => s.adjustmentHistory)
          .sort((a, b) => Date.parse(a.timestamp) - Date.parse(b.timestamp));
        const lastAdj = allAdjustments[allAdjustments.length - 1];
        const latestRevoked = [...subjectStates]
          .filter((s) => s.isRevoked)
          .sort((a, b) => Date.parse(b.revocationTimestamp ?? b.effectiveEvaluatedAt) - Date.parse(a.revocationTimestamp ?? a.effectiveEvaluatedAt))[0];

        revokedMedals.push({
          medalId: `medal_${normalizedTargetUserId}_${subjectId}`,
          userId: normalizedTargetUserId,
          subjectId,
          courseLessonId: sample.catalogEntry.courseLessonId,
          subjectCode: sample.catalogEntry.code,
          subjectTitle: sample.catalogEntry.title,
          status: 'revoked',
          revokedApprovalReferenceIds: subjectStates.map((s) => s.approval.approvalReferenceId),
          lastRevocationReferenceId:
            latestRevoked?.revocationReferenceId ?? lastAdj?.referenceId ?? 'SIN_REFERENCIA',
          lastRevocationReason:
            latestRevoked?.revocationReason ?? lastAdj?.reason ?? 'Ajuste administrativo sin aprobación vigente.',
          lastRevokedAt:
            latestRevoked?.revocationTimestamp ?? lastAdj?.timestamp ?? sample.effectiveEvaluatedAt,
          evaluatedAt: sample.effectiveEvaluatedAt,
          effectiveScore: lastAdj?.newScore ?? sample.effectiveScore,
          history: allAdjustments,
        });
      }
    }
  }

  activeMedals.sort((a, b) => a.subjectCode.localeCompare(b.subjectCode, 'es'));
  revokedMedals.sort((a, b) => a.subjectCode.localeCompare(b.subjectCode, 'es'));

  return {
    userId: normalizedTargetUserId,
    activeMedals,
    revokedMedals,
    activeSubjectMedalCount: activeMedals.length,
    approvedSubjectIds: activeMedals.map((m) => m.subjectId),
    incrementsEvaluationTrophyCount: false,
    affectsTrophyMilestones: false,
    rejectedRecords,
    totalVerifiedApprovalsProcessed: stateByApprovalKey.size,
    totalRevokedApprovals,
    integrationGuard: SUBJECT_MEDAL_INTEGRATION_GUARD,
  };
}
