import type {
  ActiveCompetencyBadgeRecord,
  AuthorizedCompetencyAdjustmentInput,
  CompetencyBadgeCatalogEntry,
  CompetencyBadgeEvaluationOptions,
  CompetencyBadgeHistoryEntry,
  CompetencyBadgeIntegrationGuardStatus,
  CompetencyEvidenceKind,
  RejectedCompetencyEvidenceRecord,
  RevokedCompetencyBadgeRecord,
  TrustedCompetencyVerificationEvidence,
  UntrustedCompetencyEvidenceShape,
  UserCompetencyBadgeState,
  VerifiedCompetencyEvidenceInput,
} from '../types/competencyBadges.ts';
import {
  buildCompetencyBadgeCatalogMap,
  isGamDoc07OrReserveBadgeId,
} from './competencyBadgeCatalog.ts';

/**
 * Guardia explícita en producción:
 * Las señales actuales en el cliente (visitas a pantallas, apertura de fichas, minutos locales,
 * tarjetas auto-marcadas, notas globales o lecciones finalizadas) no constituyen evidencia
 * verificada de competencias en servidor.
 */
export const COMPETENCY_BADGE_INTEGRATION_GUARD: CompetencyBadgeIntegrationGuardStatus = {
  autoGrantEnabledInProduction: false,
  trustedCompetencySourceAvailable: false,
  excludedNonCompetencySignals: [
    'screen_visit',
    'sheet_open',
    'local_counter',
    'study_minutes',
    'global_degree_exam_score',
    'completed_subject_alone',
    'completed_lessons_array',
    'self_marked_flashcards',
    'feedback_form',
    'pdf_download',
    'localStorage',
    'users/{uid}',
    'evaluations/{id}',
  ],
  reason:
    'La entrega automática oficial de insignias de competencias permanece desactivada en producción porque no existe aún una fuente verificada en servidor ni validación documental histórica completa. Las señales locales se muestran únicamente como progreso interno de estudio.',
};

const ALLOWED_SERVER_SOURCES = new Set<string>([
  'server_verified_competency_evidence',
  'trusted_admin_audit',
]);

const NON_COMPETENCY_EVIDENCE_KINDS = new Set<string>([
  'local_storage',
  'screen_visit',
  'sheet_open',
  'local_counter',
  'global_score_only',
  'subject_approval_only',
  'client_browser',
  'client_sync',
  'self_reported_flashcards',
  'feedback_form',
]);

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isValidIsoTimestamp(value: unknown): value is string {
  if (!isNonEmptyString(value) || !value.includes('T')) return false;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed);
}

function isValidFiniteScore(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

export function isTrustedCompetencyEvidence(
  evidence:
    | TrustedCompetencyVerificationEvidence
    | UntrustedCompetencyEvidenceShape
    | null
    | undefined
): evidence is TrustedCompetencyVerificationEvidence {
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

interface EffectiveEvidenceState {
  readonly evidenceInput: VerifiedCompetencyEvidenceInput;
  readonly catalogEntry: CompetencyBadgeCatalogEntry;
  readonly effectiveScore: number | null;
  readonly passingScore: number | null;
  readonly effectiveEvaluatedAt: string;
  readonly effectivePassed: boolean;
  readonly effectiveStatus: 'verified' | 'rejected';
  readonly isRevoked: boolean;
  readonly revocationReferenceId: string | null;
  readonly revocationReason: string | null;
  readonly revocationTimestamp: string | null;
  readonly adjustmentHistory: CompetencyBadgeHistoryEntry[];
}

function compareEvidencesDeterministic(
  a: EffectiveEvidenceState,
  b: EffectiveEvidenceState
): number {
  const scoreA = a.effectiveScore;
  const scoreB = b.effectiveScore;
  if (scoreA !== null && scoreB !== null && scoreA !== scoreB) {
    return scoreB - scoreA;
  }
  if (scoreA !== null && scoreB === null) return -1;
  if (scoreA === null && scoreB !== null) return 1;

  const timeA = Date.parse(a.effectiveEvaluatedAt);
  const timeB = Date.parse(b.effectiveEvaluatedAt);
  if (timeA !== timeB) {
    return timeB - timeA;
  }

  return a.evidenceInput.evidenceId.localeCompare(b.evidenceInput.evidenceId);
}

function compareEvidencesChronological(
  a: EffectiveEvidenceState,
  b: EffectiveEvidenceState
): number {
  const timeA = Date.parse(a.effectiveEvaluatedAt);
  const timeB = Date.parse(b.effectiveEvaluatedAt);
  if (timeA !== timeB) {
    return timeA - timeB;
  }
  return a.evidenceInput.evidenceId.localeCompare(b.evidenceInput.evidenceId);
}

export function evaluateCompetencyBadgesForUser(
  targetUserId: string,
  options: CompetencyBadgeEvaluationOptions
): UserCompetencyBadgeState {
  const normalizedTargetUserId = targetUserId.trim();
  const catalogMap = buildCompetencyBadgeCatalogMap(options.catalog);
  const rejectedRecords: RejectedCompetencyEvidenceRecord[] = [];

  if (!normalizedTargetUserId) {
    return {
      userId: '',
      activeBadges: [],
      revokedBadges: [],
      activeCompetencyBadgeCount: 0,
      awardedBadgeIds: [],
      incrementsEvaluationTrophyCount: false,
      affectsTrophyMilestones: false,
      altersGrades: false,
      grantsProfessionalAttribution: false,
      rejectedRecords: [
        {
          recordType: 'evidence',
          recordId: 'N/A',
          userId: '',
          badgeId: '',
          reasonCode: 'MISSING_USER_ID',
          detail: 'Se requiere un identificador de usuario autenticado válido.',
        },
      ],
      totalVerifiedEvidencesProcessed: 0,
      totalRevokedEvidences: 0,
      integrationGuard: COMPETENCY_BADGE_INTEGRATION_GUARD,
    };
  }

  const stateByEvidenceKey = new Map<string, EffectiveEvidenceState>();

  for (const ev of options.evidences) {
    const rawEvidenceId = isNonEmptyString(ev.evidenceId) ? ev.evidenceId.trim() : 'SIN_EVIDENCIA';
    const rawBadgeId = isNonEmptyString(ev.badgeId) ? ev.badgeId.trim() : '';
    const rawUserId = isNonEmptyString(ev.userId) ? ev.userId.trim() : '';

    if (!rawUserId) {
      rejectedRecords.push({
        recordType: 'evidence',
        recordId: rawEvidenceId,
        userId: '',
        badgeId: rawBadgeId,
        reasonCode: 'MISSING_USER_ID',
        detail: 'La evidencia de competencia no especifica userId.',
      });
      continue;
    }

    if (rawUserId !== normalizedTargetUserId) {
      rejectedRecords.push({
        recordType: 'evidence',
        recordId: rawEvidenceId,
        userId: rawUserId,
        badgeId: rawBadgeId,
        reasonCode: 'USER_ID_MISMATCH',
        detail: `Aislamiento estricto: la evidencia pertenece a '${rawUserId}', no a '${normalizedTargetUserId}'.`,
      });
      continue;
    }

    if (!rawBadgeId) {
      rejectedRecords.push({
        recordType: 'evidence',
        recordId: rawEvidenceId,
        userId: rawUserId,
        badgeId: '',
        reasonCode: 'MISSING_BADGE_ID',
        detail: 'La evidencia no especifica un badgeId estable.',
      });
      continue;
    }

    if (isGamDoc07OrReserveBadgeId(rawBadgeId)) {
      rejectedRecords.push({
        recordType: 'evidence',
        recordId: rawEvidenceId,
        userId: rawUserId,
        badgeId: rawBadgeId,
        reasonCode: 'UNAPPROVED_GAM_DOC_07_OR_RESERVE',
        detail:
          'Propuestas GAM-DOC-07 (48 fichas) y reservas futuras no están aprobadas ni activadas en el proyecto.',
      });
      continue;
    }

    const catalogEntry = catalogMap.get(rawBadgeId);
    if (!catalogEntry) {
      rejectedRecords.push({
        recordType: 'evidence',
        recordId: rawEvidenceId,
        userId: rawUserId,
        badgeId: rawBadgeId,
        reasonCode: 'UNKNOWN_BADGE',
        detail: `La insignia '${rawBadgeId}' no existe en el catálogo técnico base registrado.`,
      });
      continue;
    }

    if (catalogEntry.criterionStatus === 'pending_objective_criterion') {
      rejectedRecords.push({
        recordType: 'evidence',
        recordId: rawEvidenceId,
        userId: rawUserId,
        badgeId: rawBadgeId,
        reasonCode: 'CONDITION_PENDING_OBJECTIVE_CRITERION',
        detail:
          catalogEntry.pendingCriterionReason ??
          'La condición de esta insignia permanece pendiente de criterio competencial objetivo.',
      });
      continue;
    }

    if (!isNonEmptyString(ev.evidenceId) || !isNonEmptyString(ev.sourceRef)) {
      rejectedRecords.push({
        recordType: 'evidence',
        recordId: rawEvidenceId,
        userId: rawUserId,
        badgeId: rawBadgeId,
        reasonCode: 'MISSING_EVIDENCE_OR_SOURCE_REF',
        detail: 'Toda insignia exige evidenceId y referencia de origen (sourceRef) verificables.',
      });
      continue;
    }

    if (
      !isNonEmptyString(ev.conditionVersion) ||
      ev.conditionVersion.trim() !== catalogEntry.conditionVersion
    ) {
      rejectedRecords.push({
        recordType: 'evidence',
        recordId: rawEvidenceId,
        userId: rawUserId,
        badgeId: rawBadgeId,
        reasonCode: 'CONDITION_VERSION_MISMATCH',
        detail: `La versión de condición '${ev.conditionVersion}' no coincide con '${catalogEntry.conditionVersion}'.`,
      });
      continue;
    }

    if (
      !isNonEmptyString(ev.competencyDomain) ||
      ev.competencyDomain.trim() !== catalogEntry.competencyDomain
    ) {
      rejectedRecords.push({
        recordType: 'evidence',
        recordId: rawEvidenceId,
        userId: rawUserId,
        badgeId: rawBadgeId,
        reasonCode: 'COMPETENCY_DOMAIN_MISMATCH',
        detail: `El dominio competencial '${ev.competencyDomain}' no corresponde a '${catalogEntry.competencyDomain}'.`,
      });
      continue;
    }

    if (!isValidIsoTimestamp(ev.evaluatedAt)) {
      rejectedRecords.push({
        recordType: 'evidence',
        recordId: rawEvidenceId,
        userId: rawUserId,
        badgeId: rawBadgeId,
        reasonCode: 'INVALID_EVIDENCE_DATE',
        detail: 'La fecha de evidencia de competencia es inválida.',
      });
      continue;
    }

    if (
      !isNonEmptyString(ev.evidenceKind) ||
      NON_COMPETENCY_EVIDENCE_KINDS.has(ev.evidenceKind.trim())
    ) {
      rejectedRecords.push({
        recordType: 'evidence',
        recordId: rawEvidenceId,
        userId: rawUserId,
        badgeId: rawBadgeId,
        reasonCode: 'NON_COMPETENCY_OR_UNTRUSTED_EVIDENCE',
        detail:
          'Visitar una pantalla, abrir fichas, contadores locales, puntaje global o aprobar asignaturas por sí solas no acreditan una competencia.',
      });
      continue;
    }

    if (
      !catalogEntry.acceptedEvidenceKinds.includes(
        ev.evidenceKind.trim() as CompetencyEvidenceKind
      )
    ) {
      rejectedRecords.push({
        recordType: 'evidence',
        recordId: rawEvidenceId,
        userId: rawUserId,
        badgeId: rawBadgeId,
        reasonCode: 'UNSUPPORTED_EVIDENCE_KIND_FOR_CONDITION',
        detail: `El tipo de evidencia '${ev.evidenceKind}' no acredita la condición '${catalogEntry.conditionId}'.`,
      });
      continue;
    }

    if (
      !isTrustedCompetencyEvidence(ev.evidence) ||
      ev.evidence.sourceType !== 'server_verified_competency_evidence'
    ) {
      rejectedRecords.push({
        recordType: 'evidence',
        recordId: rawEvidenceId,
        userId: rawUserId,
        badgeId: rawBadgeId,
        reasonCode: 'NON_COMPETENCY_OR_UNTRUSTED_EVIDENCE',
        detail:
          'Solo se aceptan evidencias emitidas por fuente verificada en servidor (`server_verified_competency_evidence`).',
      });
      continue;
    }

    const hasScore = ev.score !== undefined;
    const hasPassing = ev.passingScore !== undefined;
    if ((hasScore && !isValidFiniteScore(ev.score)) || (hasPassing && !isValidFiniteScore(ev.passingScore))) {
      rejectedRecords.push({
        recordType: 'evidence',
        recordId: rawEvidenceId,
        userId: rawUserId,
        badgeId: rawBadgeId,
        reasonCode: 'NON_PASSING_EVIDENCE_STATUS',
        detail: 'Los puntajes de evidencia deben ser numéricos válidos >= 0.',
      });
      continue;
    }

    const effectiveScore = hasScore ? (ev.score as number) : null;
    const passingScore = hasPassing ? (ev.passingScore as number) : null;
    const meetsThreshold =
      passingScore === null || effectiveScore === null || effectiveScore >= passingScore;
    const initialPassed = ev.status === 'verified' && ev.passed === true && meetsThreshold;

    const evidenceKey = `${catalogEntry.badgeId}::${rawEvidenceId}`;
    if (stateByEvidenceKey.has(evidenceKey)) {
      continue;
    }

    stateByEvidenceKey.set(evidenceKey, {
      evidenceInput: {
        ...ev,
        userId: rawUserId,
        badgeId: catalogEntry.badgeId,
        evidenceId: rawEvidenceId,
        sourceRef: ev.sourceRef.trim(),
      },
      catalogEntry,
      effectiveScore,
      passingScore,
      effectiveEvaluatedAt: ev.evaluatedAt,
      effectivePassed: initialPassed,
      effectiveStatus: initialPassed ? 'verified' : 'rejected',
      isRevoked: false,
      revocationReferenceId: null,
      revocationReason: null,
      revocationTimestamp: null,
      adjustmentHistory: [],
    });
  }

  // Aplicar correcciones y revocaciones autorizadas en orden cronológico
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
    const adjBadgeId = isNonEmptyString(adj.badgeId) ? adj.badgeId.trim() : '';

    if (!adjUserId || adjUserId !== normalizedTargetUserId) {
      rejectedRecords.push({
        recordType: 'adjustment',
        recordId: adjId,
        userId: adjUserId,
        badgeId: adjBadgeId,
        reasonCode: 'USER_ID_MISMATCH',
        detail: 'El ajuste administrativo de insignia pertenece a otro usuario.',
      });
      continue;
    }

    if (processedAdjustmentIds.has(adjId)) {
      continue;
    }

    if (
      !isTrustedCompetencyEvidence(adj.evidence) ||
      adj.evidence.sourceType !== 'trusted_admin_audit'
    ) {
      rejectedRecords.push({
        recordType: 'adjustment',
        recordId: adjId,
        userId: adjUserId,
        badgeId: adjBadgeId,
        reasonCode: 'NON_COMPETENCY_OR_UNTRUSTED_EVIDENCE',
        detail: 'Las correcciones y revocaciones requieren evidencia `trusted_admin_audit`.',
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
        badgeId: adjBadgeId,
        reasonCode: 'INVALID_ADJUSTMENT_REFERENCE',
        detail: 'El ajuste requiere referenceId, reason, authorizedBy y authorizedAt válidos.',
      });
      continue;
    }

    const targetKey = `${adjBadgeId}::${adj.targetEvidenceId.trim()}`;
    const targetState = stateByEvidenceKey.get(targetKey);
    if (!targetState) {
      rejectedRecords.push({
        recordType: 'adjustment',
        recordId: adjId,
        userId: adjUserId,
        badgeId: adjBadgeId,
        reasonCode: 'ADJUSTMENT_TARGET_NOT_FOUND',
        detail: `No existe evidencia verificada '${adj.targetEvidenceId}' para '${adjBadgeId}'.`,
      });
      continue;
    }

    if (adj.action === 'revocation') {
      const prevBadgeStatus =
        targetState.effectivePassed && !targetState.isRevoked ? 'active' : 'revoked';
      const entry: CompetencyBadgeHistoryEntry = {
        action: 'revocation',
        timestamp: adj.authorizedAt,
        referenceId: adj.referenceId.trim(),
        reason: adj.reason.trim(),
        actor: adj.authorizedBy.trim(),
        evidenceId: targetState.evidenceInput.evidenceId,
        conditionVersion: targetState.catalogEntry.conditionVersion,
        previousStatus: prevBadgeStatus,
        newStatus: 'revoked',
        previousScore: targetState.effectiveScore,
        newScore: targetState.effectiveScore,
      };
      processedAdjustmentIds.add(adjId);
      stateByEvidenceKey.set(targetKey, {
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

    const hasCorrectedScore = adj.correctedScore !== undefined;
    const hasCorrectedStatus = adj.correctedStatus !== undefined;
    const hasCorrectedPassed = adj.correctedPassed !== undefined;
    if (!hasCorrectedScore && !hasCorrectedStatus && !hasCorrectedPassed) {
      rejectedRecords.push({
        recordType: 'adjustment',
        recordId: adjId,
        userId: adjUserId,
        badgeId: adjBadgeId,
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
        badgeId: adjBadgeId,
        reasonCode: 'MISSING_CORRECTION_VALUE',
        detail: 'El puntaje corregido debe ser un número válido >= 0.',
      });
      continue;
    }

    const nextScore = hasCorrectedScore ? (adj.correctedScore as number) : targetState.effectiveScore;
    const nextStatus = adj.correctedStatus ?? targetState.effectiveStatus;
    const nextPassedFlag = adj.correctedPassed ?? nextStatus === 'verified';
    const meetsThreshold =
      targetState.passingScore === null ||
      nextScore === null ||
      nextScore >= targetState.passingScore;
    const nextPassed =
      !targetState.isRevoked && nextStatus === 'verified' && nextPassedFlag && meetsThreshold;
    const nextEvalAt =
      adj.correctedEvaluatedAt && isValidIsoTimestamp(adj.correctedEvaluatedAt)
        ? adj.correctedEvaluatedAt
        : targetState.effectiveEvaluatedAt;

    const prevBadgeStatus =
      targetState.effectivePassed && !targetState.isRevoked ? 'active' : 'revoked';
    const nextBadgeStatus = nextPassed ? 'active' : 'revoked';

    const entry: CompetencyBadgeHistoryEntry = {
      action: 'correction',
      timestamp: adj.authorizedAt,
      referenceId: adj.referenceId.trim(),
      reason: adj.reason.trim(),
      actor: adj.authorizedBy.trim(),
      evidenceId: targetState.evidenceInput.evidenceId,
      conditionVersion: targetState.catalogEntry.conditionVersion,
      previousStatus: prevBadgeStatus,
      newStatus: nextBadgeStatus,
      previousScore: targetState.effectiveScore,
      newScore: nextScore,
    };

    processedAdjustmentIds.add(adjId);
    stateByEvidenceKey.set(targetKey, {
      ...targetState,
      effectiveScore: nextScore,
      effectiveEvaluatedAt: nextEvalAt,
      effectiveStatus: nextStatus,
      effectivePassed: nextPassed,
      adjustmentHistory: [...targetState.adjustmentHistory, entry],
    });
  }

  // Agrupar por badgeId: máximo 1 insignia vigente por (userId, badgeId)
  const statesByBadge = new Map<string, EffectiveEvidenceState[]>();
  let totalRevokedEvidences = 0;

  for (const state of stateByEvidenceKey.values()) {
    if (state.isRevoked) {
      totalRevokedEvidences += 1;
    }
    const list = statesByBadge.get(state.catalogEntry.badgeId) ?? [];
    list.push(state);
    statesByBadge.set(state.catalogEntry.badgeId, list);
  }

  const activeBadges: ActiveCompetencyBadgeRecord[] = [];
  const revokedBadges: RevokedCompetencyBadgeRecord[] = [];

  for (const [badgeId, badgeStates] of statesByBadge.entries()) {
    const passingStates = badgeStates
      .filter((s) => s.effectivePassed && !s.isRevoked)
      .sort(compareEvidencesDeterministic);
    const sample = badgeStates[0];

    if (passingStates.length > 0) {
      const winner = passingStates[0];
      const chronologicalPassing = [...passingStates].sort(compareEvidencesChronological);
      const firstGranted = chronologicalPassing[0];

      const baseHistory: CompetencyBadgeHistoryEntry[] = [
        {
          action: 'granted',
          timestamp: firstGranted.effectiveEvaluatedAt,
          referenceId: firstGranted.evidenceInput.sourceRef,
          reason: 'Evidencia verificada de competencia acreditada en servidor.',
          actor: isTrustedCompetencyEvidence(firstGranted.evidenceInput.evidence)
            ? firstGranted.evidenceInput.evidence.issuer
            : 'server',
          evidenceId: firstGranted.evidenceInput.evidenceId,
          conditionVersion: firstGranted.catalogEntry.conditionVersion,
          previousStatus: null,
          newStatus: 'active',
          previousScore: null,
          newScore: firstGranted.effectiveScore,
        },
      ];

      for (const improved of chronologicalPassing.slice(1)) {
        baseHistory.push({
          action: 'revalidated_or_improved',
          timestamp: improved.effectiveEvaluatedAt,
          referenceId: improved.evidenceInput.sourceRef,
          reason:
            'Repetición o mejora verificada de la misma competencia (actualiza respaldo sin duplicar insignia).',
          actor: isTrustedCompetencyEvidence(improved.evidenceInput.evidence)
            ? improved.evidenceInput.evidence.issuer
            : 'server',
          evidenceId: improved.evidenceInput.evidenceId,
          conditionVersion: improved.catalogEntry.conditionVersion,
          previousStatus: 'active',
          newStatus: 'active',
          previousScore: firstGranted.effectiveScore,
          newScore: improved.effectiveScore,
        });
      }

      const allAdjustments = badgeStates
        .flatMap((s) => s.adjustmentHistory)
        .sort((a, b) => Date.parse(a.timestamp) - Date.parse(b.timestamp));
      const fullHistory = [...baseHistory, ...allAdjustments].sort(
        (a, b) => Date.parse(a.timestamp) - Date.parse(b.timestamp)
      );
      const latestRef =
        fullHistory[fullHistory.length - 1]?.referenceId ?? winner.evidenceInput.sourceRef;
      const evidence = winner.evidenceInput.evidence as TrustedCompetencyVerificationEvidence;

      activeBadges.push({
        recordId: `cbadge_${normalizedTargetUserId}_${badgeId}`,
        userId: normalizedTargetUserId,
        badgeId,
        title: winner.catalogEntry.title,
        competencyDomain: winner.catalogEntry.competencyDomain,
        conditionId: winner.catalogEntry.conditionId,
        conditionVersion: winner.catalogEntry.conditionVersion,
        category: winner.catalogEntry.category,
        originalRarity: winner.catalogEntry.rarity,
        status: 'active',
        supportingEvidenceId: winner.evidenceInput.evidenceId,
        supportingSourceRef: winner.evidenceInput.sourceRef,
        supportingVerificationId: evidence.verificationId,
        evidenceKind: winner.evidenceInput.evidenceKind as CompetencyEvidenceKind,
        evaluatedAt: winner.effectiveEvaluatedAt,
        effectiveScore: winner.effectiveScore,
        passingScore: winner.passingScore,
        lastReferenceId: latestRef,
        history: fullHistory,
      });
    } else {
      const revokedOrAdjustedOut = badgeStates.filter(
        (s) => s.isRevoked || s.adjustmentHistory.length > 0
      );

      if (revokedOrAdjustedOut.length > 0) {
        const allAdjustments = badgeStates
          .flatMap((s) => s.adjustmentHistory)
          .sort((a, b) => Date.parse(a.timestamp) - Date.parse(b.timestamp));
        const lastAdj = allAdjustments[allAdjustments.length - 1];
        const latestRevoked = [...badgeStates]
          .filter((s) => s.isRevoked)
          .sort(
            (a, b) =>
              Date.parse(b.revocationTimestamp ?? b.effectiveEvaluatedAt) -
              Date.parse(a.revocationTimestamp ?? a.effectiveEvaluatedAt)
          )[0];

        revokedBadges.push({
          recordId: `cbadge_${normalizedTargetUserId}_${badgeId}`,
          userId: normalizedTargetUserId,
          badgeId,
          title: sample.catalogEntry.title,
          competencyDomain: sample.catalogEntry.competencyDomain,
          conditionId: sample.catalogEntry.conditionId,
          conditionVersion: sample.catalogEntry.conditionVersion,
          status: 'revoked',
          revokedEvidenceIds: badgeStates.map((s) => s.evidenceInput.evidenceId),
          lastRevocationReferenceId:
            latestRevoked?.revocationReferenceId ?? lastAdj?.referenceId ?? 'SIN_REFERENCIA',
          lastRevocationReason:
            latestRevoked?.revocationReason ??
            lastAdj?.reason ??
            'Ajuste administrativo sin evidencia competente vigente.',
          lastRevokedAt:
            latestRevoked?.revocationTimestamp ??
            lastAdj?.timestamp ??
            sample.effectiveEvaluatedAt,
          evaluatedAt: sample.effectiveEvaluatedAt,
          effectiveScore: lastAdj?.newScore ?? sample.effectiveScore,
          history: allAdjustments,
        });
      }
    }
  }

  activeBadges.sort((a, b) => a.badgeId.localeCompare(b.badgeId));
  revokedBadges.sort((a, b) => a.badgeId.localeCompare(b.badgeId));

  return {
    userId: normalizedTargetUserId,
    activeBadges,
    revokedBadges,
    activeCompetencyBadgeCount: activeBadges.length,
    awardedBadgeIds: activeBadges.map((b) => b.badgeId),
    incrementsEvaluationTrophyCount: false,
    affectsTrophyMilestones: false,
    altersGrades: false,
    grantsProfessionalAttribution: false,
    rejectedRecords,
    totalVerifiedEvidencesProcessed: stateByEvidenceKey.size,
    totalRevokedEvidences,
    integrationGuard: COMPETENCY_BADGE_INTEGRATION_GUARD,
  };
}
