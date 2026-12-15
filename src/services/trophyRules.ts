import type {
  ActiveTrophyRecord,
  AdjustmentHistoryEntry,
  AssessmentCatalogEntry,
  AuthorizedAssessmentAdjustmentInput,
  CollectionMilestone,
  NonPassingAttemptSummary,
  RejectedAssessmentRecord,
  RevokedTrophyRecord,
  TrophyEvaluationResult,
  TrophyIntegrationGuardStatus,
  TrustedVerificationEvidence,
  UserTrophyState,
  VerifiedAssessmentAttemptInput,
} from '../types/trophies.ts';
import { buildAssessmentCatalogMap, PHARMATECH_ASSESSMENT_CATALOG } from './trophyCatalog.ts';

/**
 * Guardia explícita de integración en producción.
 * Mantiene desactivada la concesión automática hasta contar con verificación y
 * escritura autorizada en servidor + definición visual DEC-01 (opcional para lo visual).
 */
export const TROPHY_INTEGRATION_GUARD: TrophyIntegrationGuardStatus = {
  autoGrantEnabledInProduction: false,
  dec01VisualCategoriesDefined: false,
  reason:
    'La concesión automática en producción permanece desactivada porque actualmente las evaluaciones se calculan y envían desde el navegador sin corrección ni emisión verificada en servidor, y falta la definición GAM-DOC-06 DEC-01 para categorías visuales.',
  requiredConditions: [
    'Mover el cálculo y calificación de intentos a un endpoint o Cloud Function confiable en servidor.',
    'Restringir escritura directa del cliente sobre registros oficiales de trofeos en firestore.rules (solo escritura de servidor/Admin SDK).',
    'Emitir evidencia verificada (`server_graded_attempt` / `trusted_admin_audit`) con `verificationId` único.',
    'Incorporar GAM-DOC-06 DEC-01 para habilitar categorías visuales oficiales sin inventar umbrales.',
  ],
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isValidIsoTimestamp(value: unknown): value is string {
  if (!isNonEmptyString(value) || !value.includes('T')) {
    return false;
  }
  const parsed = Date.parse(value);
  return Number.isFinite(parsed);
}

function compareStrings(a: string, b: string): number {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

function validateTrustedEvidence(
  evidence: unknown,
  clientVerifiedOnly?: boolean
): { ok: true; evidence: TrustedVerificationEvidence } | { ok: false; reason: 'client_flag_not_accepted' | 'untrusted_or_missing_evidence'; detail: string } {
  if (clientVerifiedOnly === true) {
    return {
      ok: false,
      reason: 'client_flag_not_accepted',
      detail: 'Una bandera de verificación enviada por el navegador no constituye evidencia confiable.',
    };
  }

  if (!evidence || typeof evidence !== 'object') {
    return {
      ok: false,
      reason: 'untrusted_or_missing_evidence',
      detail: 'Falta la evidencia de verificación confiable.',
    };
  }

  const candidate = evidence as Omit<Partial<TrustedVerificationEvidence>, 'sourceType'> & {
    sourceType?: string;
    verifiedByClient?: boolean;
  };

  if (candidate.verifiedByClient === true || candidate.sourceType === 'client_browser' || candidate.sourceType === 'client_flag') {
    return {
      ok: false,
      reason: 'client_flag_not_accepted',
      detail: 'Se rechazó evidencia originada o afirmada únicamente por el navegador.',
    };
  }

  if (candidate.sourceType !== 'server_graded_attempt' && candidate.sourceType !== 'trusted_admin_audit') {
    return {
      ok: false,
      reason: 'untrusted_or_missing_evidence',
      detail: 'El origen de verificación no pertenece a una fuente confiable permitida.',
    };
  }

  if (!isNonEmptyString(candidate.verificationId) || !isNonEmptyString(candidate.issuer) || !isValidIsoTimestamp(candidate.verifiedAt)) {
    return {
      ok: false,
      reason: 'untrusted_or_missing_evidence',
      detail: 'La evidencia confiable debe incluir verificationId, issuer y verifiedAt ISO-8601 válido.',
    };
  }

  return {
    ok: true,
    evidence: {
      sourceType: candidate.sourceType,
      verificationId: candidate.verificationId.trim(),
      verifiedAt: candidate.verifiedAt.trim(),
      issuer: candidate.issuer.trim(),
      ...(isNonEmptyString(candidate.serverAttemptHash) ? { serverAttemptHash: candidate.serverAttemptHash.trim() } : {}),
    },
  };
}

function attemptPayloadKey(record: VerifiedAssessmentAttemptInput): string {
  return [
    record.userId.trim(),
    record.assessmentId.trim(),
    record.attemptId.trim(),
    record.scale,
    String(record.score),
    record.evaluatedAt.trim(),
    record.evidence.sourceType,
    record.evidence.verificationId.trim(),
    record.evidence.verifiedAt.trim(),
    record.evidence.issuer.trim(),
    record.evidence.serverAttemptHash?.trim() ?? '',
  ].join('|');
}

function adjustmentPayloadKey(adj: AuthorizedAssessmentAdjustmentInput): string {
  return [
    adj.adjustmentId.trim(),
    adj.userId.trim(),
    adj.assessmentId.trim(),
    adj.targetAttemptId.trim(),
    adj.action,
    adj.reason.trim(),
    adj.referenceId.trim(),
    adj.authorizedAt.trim(),
    adj.authorizedBy.trim(),
    adj.correctedScale ?? '',
    adj.correctedScore !== undefined ? String(adj.correctedScore) : '',
    adj.evidence.verificationId.trim(),
  ].join('|');
}

function buildCollectionMilestones(distinctPassedCount: number): readonly [CollectionMilestone, CollectionMilestone] {
  return [
    {
      id: 'milestone_10_distinct_assessments',
      label: 'Colección de 10 evaluaciones distintas aprobadas',
      threshold: 10,
      currentDistinctPassedCount: distinctPassedCount,
      unlocked: distinctPassedCount >= 10,
      incrementsTrophyCount: false,
    },
    {
      id: 'milestone_20_distinct_assessments',
      label: 'Colección de 20 evaluaciones distintas aprobadas',
      threshold: 20,
      currentDistinctPassedCount: distinctPassedCount,
      unlocked: distinctPassedCount >= 20,
      incrementsTrophyCount: false,
    },
  ];
}

interface InternalAttemptState {
  readonly userId: string;
  readonly assessmentId: string;
  readonly attemptId: string;
  readonly catalogEntry: AssessmentCatalogEntry;
  readonly initialScore: number;
  readonly evaluatedAt: string;
  readonly evidence: TrustedVerificationEvidence;
  effectiveScore: number;
  isRevoked: boolean;
  history: AdjustmentHistoryEntry[];
}

export interface EvaluateTrophiesInput {
  readonly attempts: readonly VerifiedAssessmentAttemptInput[];
  readonly adjustments?: readonly AuthorizedAssessmentAdjustmentInput[];
  readonly catalog?: readonly AssessmentCatalogEntry[];
}

/**
 * Función pura y determinista para evaluar intentos verificados de evaluaciones,
 * aplicar correcciones o revocaciones autorizadas y construir el estado de trofeos por usuario.
 *
 * Precondición obligatoria:
 * Los registros de entrada deben provenir de una fuente confiable (servidor o auditoría autorizada).
 * Cualquier registro incompleto, fuera de rango, con escala incompatible o sin evidencia confiable
 * es rechazado explícitamente sin otorgar trofeos.
 */
export function evaluateTrophies(input: EvaluateTrophiesInput): TrophyEvaluationResult {
  const catalogMap = buildAssessmentCatalogMap(input.catalog ?? PHARMATECH_ASSESSMENT_CATALOG);
  const rejectedRecords: RejectedAssessmentRecord[] = [];
  const allUserIds = new Set<string>();

  // 1. Validar y agrupar intentos por clave única (userId, assessmentId, attemptId)
  const attemptsByCompositeKey = new Map<string, VerifiedAssessmentAttemptInput[]>();

  for (const rawAttempt of input.attempts) {
    if (!rawAttempt || typeof rawAttempt !== 'object') {
      rejectedRecords.push({
        recordType: 'attempt',
        reason: 'missing_attempt_id',
        detail: 'Registro de intento nulo o malformado.',
      });
      continue;
    }

    const userId = isNonEmptyString(rawAttempt.userId) ? rawAttempt.userId.trim() : undefined;
    const assessmentId = isNonEmptyString(rawAttempt.assessmentId) ? rawAttempt.assessmentId.trim() : undefined;
    const attemptId = isNonEmptyString(rawAttempt.attemptId) ? rawAttempt.attemptId.trim() : undefined;

    if (userId) {
      allUserIds.add(userId);
    }

    if (!userId) {
      rejectedRecords.push({
        recordType: 'attempt',
        assessmentId,
        recordId: attemptId,
        reason: 'missing_user_id',
        detail: 'Falta el identificador de usuario.',
      });
      continue;
    }

    if (!assessmentId) {
      rejectedRecords.push({
        recordType: 'attempt',
        userId,
        recordId: attemptId,
        reason: 'missing_assessment_id',
        detail: 'Falta el identificador estable de la evaluación académica.',
      });
      continue;
    }

    if (!attemptId) {
      rejectedRecords.push({
        recordType: 'attempt',
        userId,
        assessmentId,
        reason: 'missing_attempt_id',
        detail: 'Falta el identificador del intento.',
      });
      continue;
    }

    const evidenceCheck = validateTrustedEvidence(rawAttempt.evidence, rawAttempt.clientVerifiedOnly);
    if (!evidenceCheck.ok) {
      rejectedRecords.push({
        recordType: 'attempt',
        userId,
        assessmentId,
        recordId: attemptId,
        reason: evidenceCheck.reason,
        detail: evidenceCheck.detail,
      });
      continue;
    }

    const catalogEntry = catalogMap.get(assessmentId);
    if (!catalogEntry) {
      rejectedRecords.push({
        recordType: 'attempt',
        userId,
        assessmentId,
        recordId: attemptId,
        reason: 'unknown_assessment_id',
        detail: `La evaluación '${assessmentId}' no pertenece al catálogo académico reconocido.`,
      });
      continue;
    }

    if (!isValidIsoTimestamp(rawAttempt.evaluatedAt)) {
      rejectedRecords.push({
        recordType: 'attempt',
        userId,
        assessmentId,
        recordId: attemptId,
        reason: 'invalid_evaluated_at',
        detail: 'La fecha evaluatedAt debe ser una marca temporal ISO-8601 válida.',
      });
      continue;
    }

    if (rawAttempt.scale !== catalogEntry.scale) {
      rejectedRecords.push({
        recordType: 'attempt',
        userId,
        assessmentId,
        recordId: attemptId,
        reason: 'incompatible_scale',
        detail: `La escala '${rawAttempt.scale}' no coincide con la escala '${catalogEntry.scale}' de '${assessmentId}'.`,
      });
      continue;
    }

    if (typeof rawAttempt.score !== 'number' || !Number.isFinite(rawAttempt.score)) {
      rejectedRecords.push({
        recordType: 'attempt',
        userId,
        assessmentId,
        recordId: attemptId,
        reason: 'non_numeric_score',
        detail: 'El puntaje o nota debe ser un número finito.',
      });
      continue;
    }

    if (rawAttempt.score < catalogEntry.minScore || rawAttempt.score > catalogEntry.maxScore) {
      rejectedRecords.push({
        recordType: 'attempt',
        userId,
        assessmentId,
        recordId: attemptId,
        reason: 'score_out_of_range',
        detail: `Valor ${rawAttempt.score} fuera del rango [${catalogEntry.minScore}, ${catalogEntry.maxScore}] para '${assessmentId}'.`,
      });
      continue;
    }

    const normalizedAttempt: VerifiedAssessmentAttemptInput = {
      userId,
      assessmentId,
      attemptId,
      scale: rawAttempt.scale,
      score: rawAttempt.score,
      evaluatedAt: rawAttempt.evaluatedAt.trim(),
      evidence: evidenceCheck.evidence,
    };

    const compositeKey = `${userId}\0${assessmentId}\0${attemptId}`;
    const list = attemptsByCompositeKey.get(compositeKey) ?? [];
    list.push(normalizedAttempt);
    attemptsByCompositeKey.set(compositeKey, list);
  }

  // Deduplicar intentos de forma independiente al orden de entrada
  const attemptsState = new Map<string, InternalAttemptState>();

  for (const [compositeKey, candidates] of attemptsByCompositeKey.entries()) {
    const sorted = [...candidates].sort((a, b) => compareStrings(attemptPayloadKey(a), attemptPayloadKey(b)));
    const canonical = sorted[0];
    const canonicalSignature = attemptPayloadKey(canonical);

    for (let i = 1; i < sorted.length; i++) {
      if (attemptPayloadKey(sorted[i]) !== canonicalSignature) {
        rejectedRecords.push({
          recordType: 'attempt',
          userId: sorted[i].userId,
          assessmentId: sorted[i].assessmentId,
          recordId: sorted[i].attemptId,
          reason: 'conflicting_duplicate_attempt',
          detail: `Registro duplicado en conflicto para intento '${sorted[i].attemptId}'.`,
        });
      }
    }

    const catalogEntry = catalogMap.get(canonical.assessmentId)!;
    attemptsState.set(compositeKey, {
      userId: canonical.userId,
      assessmentId: canonical.assessmentId,
      attemptId: canonical.attemptId,
      catalogEntry,
      initialScore: canonical.score,
      evaluatedAt: canonical.evaluatedAt,
      evidence: canonical.evidence,
      effectiveScore: canonical.score,
      isRevoked: false,
      history: [],
    });
  }

  // 2. Validar y deduplicar correcciones/revocaciones autorizadas
  const adjustmentsByUniqueKey = new Map<string, AuthorizedAssessmentAdjustmentInput[]>();

  for (const rawAdj of input.adjustments ?? []) {
    if (!rawAdj || typeof rawAdj !== 'object') {
      rejectedRecords.push({
        recordType: 'adjustment',
        reason: 'invalid_adjustment_record',
        detail: 'Registro de ajuste nulo o malformado.',
      });
      continue;
    }

    const userId = isNonEmptyString(rawAdj.userId) ? rawAdj.userId.trim() : undefined;
    const assessmentId = isNonEmptyString(rawAdj.assessmentId) ? rawAdj.assessmentId.trim() : undefined;
    const adjustmentId = isNonEmptyString(rawAdj.adjustmentId) ? rawAdj.adjustmentId.trim() : undefined;
    const targetAttemptId = isNonEmptyString(rawAdj.targetAttemptId) ? rawAdj.targetAttemptId.trim() : undefined;

    if (userId) {
      allUserIds.add(userId);
    }

    const evidenceCheck = validateTrustedEvidence(
      rawAdj.evidence,
      (rawAdj as { clientVerifiedOnly?: boolean }).clientVerifiedOnly
    );
    if (!evidenceCheck.ok) {
      rejectedRecords.push({
        recordType: 'adjustment',
        userId,
        assessmentId,
        recordId: adjustmentId,
        reason: evidenceCheck.reason,
        detail: evidenceCheck.detail,
      });
      continue;
    }

    if (
      !userId ||
      !assessmentId ||
      !adjustmentId ||
      !targetAttemptId ||
      (rawAdj.action !== 'correction' && rawAdj.action !== 'revocation') ||
      !isNonEmptyString(rawAdj.reason) ||
      !isNonEmptyString(rawAdj.referenceId) ||
      !isNonEmptyString(rawAdj.authorizedBy) ||
      !isValidIsoTimestamp(rawAdj.authorizedAt)
    ) {
      rejectedRecords.push({
        recordType: 'adjustment',
        userId,
        assessmentId,
        recordId: adjustmentId,
        reason: 'invalid_adjustment_record',
        detail: 'El ajuste autorizado carece de campos obligatorios válidos.',
      });
      continue;
    }

    const catalogEntry = catalogMap.get(assessmentId);
    if (!catalogEntry) {
      rejectedRecords.push({
        recordType: 'adjustment',
        userId,
        assessmentId,
        recordId: adjustmentId,
        reason: 'unknown_assessment_id',
        detail: `La evaluación '${assessmentId}' del ajuste no está en el catálogo.`,
      });
      continue;
    }

    if (rawAdj.action === 'correction') {
      if (rawAdj.correctedScale !== undefined && rawAdj.correctedScale !== catalogEntry.scale) {
        rejectedRecords.push({
          recordType: 'adjustment',
          userId,
          assessmentId,
          recordId: adjustmentId,
          reason: 'incompatible_scale',
          detail: `Escala corregida incompatible para '${assessmentId}'.`,
        });
        continue;
      }
      if (
        typeof rawAdj.correctedScore !== 'number' ||
        !Number.isFinite(rawAdj.correctedScore) ||
        rawAdj.correctedScore < catalogEntry.minScore ||
        rawAdj.correctedScore > catalogEntry.maxScore
      ) {
        rejectedRecords.push({
          recordType: 'adjustment',
          userId,
          assessmentId,
          recordId: adjustmentId,
          reason: 'score_out_of_range',
          detail: `Puntaje corregido fuera de rango [${catalogEntry.minScore}, ${catalogEntry.maxScore}].`,
        });
        continue;
      }
    }

    const normalizedAdj: AuthorizedAssessmentAdjustmentInput = {
      adjustmentId,
      userId,
      assessmentId,
      targetAttemptId,
      action: rawAdj.action,
      reason: rawAdj.reason.trim(),
      referenceId: rawAdj.referenceId.trim(),
      authorizedAt: rawAdj.authorizedAt.trim(),
      authorizedBy: rawAdj.authorizedBy.trim(),
      evidence: evidenceCheck.evidence,
      ...(rawAdj.correctedScale !== undefined ? { correctedScale: rawAdj.correctedScale } : {}),
      ...(rawAdj.correctedScore !== undefined ? { correctedScore: rawAdj.correctedScore } : {}),
    };

    const uniqueKey = `${userId}\0${assessmentId}\0${targetAttemptId}\0${adjustmentId}`;
    const list = adjustmentsByUniqueKey.get(uniqueKey) ?? [];
    list.push(normalizedAdj);
    adjustmentsByUniqueKey.set(uniqueKey, list);
  }

  const dedupedAdjustments: AuthorizedAssessmentAdjustmentInput[] = [];
  for (const candidates of adjustmentsByUniqueKey.values()) {
    const sorted = [...candidates].sort((a, b) => compareStrings(adjustmentPayloadKey(a), adjustmentPayloadKey(b)));
    const canonical = sorted[0];
    const sig = adjustmentPayloadKey(canonical);
    for (let i = 1; i < sorted.length; i++) {
      if (adjustmentPayloadKey(sorted[i]) !== sig) {
        rejectedRecords.push({
          recordType: 'adjustment',
          userId: sorted[i].userId,
          assessmentId: sorted[i].assessmentId,
          recordId: sorted[i].adjustmentId,
          reason: 'conflicting_duplicate_adjustment',
          detail: `Ajuste duplicado en conflicto '${sorted[i].adjustmentId}'.`,
        });
      }
    }
    dedupedAdjustments.push(canonical);
  }

  // Orden cronológico determinista de ajustes independiente del arreglo de entrada
  dedupedAdjustments.sort((a, b) => {
    const tDiff = Date.parse(a.authorizedAt) - Date.parse(b.authorizedAt);
    if (tDiff !== 0) return tDiff;
    const isoDiff = compareStrings(a.authorizedAt, b.authorizedAt);
    if (isoDiff !== 0) return isoDiff;
    return compareStrings(a.adjustmentId, b.adjustmentId);
  });

  // 3. Aplicar ajustes sobre los intentos verificados
  for (const adj of dedupedAdjustments) {
    const compositeKey = `${adj.userId}\0${adj.assessmentId}\0${adj.targetAttemptId}`;
    const target = attemptsState.get(compositeKey);
    if (!target) {
      rejectedRecords.push({
        recordType: 'adjustment',
        userId: adj.userId,
        assessmentId: adj.assessmentId,
        recordId: adj.adjustmentId,
        reason: 'adjustment_target_not_found',
        detail: `No existe intento válido '${adj.targetAttemptId}' para aplicar '${adj.adjustmentId}'.`,
      });
      continue;
    }

    const prevScore = target.effectiveScore;
    const prevPassed = !target.isRevoked && prevScore >= target.catalogEntry.passingScore;

    if (adj.action === 'revocation') {
      target.isRevoked = true;
      target.history.push({
        adjustmentId: adj.adjustmentId,
        action: 'revocation',
        referenceId: adj.referenceId,
        reason: adj.reason,
        authorizedAt: adj.authorizedAt,
        authorizedBy: adj.authorizedBy,
        verificationId: adj.evidence.verificationId,
        previousScore: prevScore,
        newScore: prevScore,
        previousPassed: prevPassed,
        newPassed: false,
      });
    } else if (adj.action === 'correction') {
      const nextScore = adj.correctedScore!;
      target.effectiveScore = nextScore;
      const nextPassed = !target.isRevoked && nextScore >= target.catalogEntry.passingScore;
      target.history.push({
        adjustmentId: adj.adjustmentId,
        action: 'correction',
        referenceId: adj.referenceId,
        reason: adj.reason,
        authorizedAt: adj.authorizedAt,
        authorizedBy: adj.authorizedBy,
        verificationId: adj.evidence.verificationId,
        previousScore: prevScore,
        newScore: nextScore,
        previousPassed: prevPassed,
        newPassed: nextPassed,
      });
    }
  }

  // 4. Construir estado aislado por usuario
  const attemptsByUser = new Map<string, InternalAttemptState[]>();
  for (const attempt of attemptsState.values()) {
    const list = attemptsByUser.get(attempt.userId) ?? [];
    list.push(attempt);
    attemptsByUser.set(attempt.userId, list);
  }

  const sortedRejectedGlobal = [...rejectedRecords].sort((a, b) =>
    compareStrings(
      `${a.userId ?? ''}|${a.recordType}|${a.assessmentId ?? ''}|${a.recordId ?? ''}|${a.reason}`,
      `${b.userId ?? ''}|${b.recordType}|${b.assessmentId ?? ''}|${b.recordId ?? ''}|${b.reason}`
    )
  );

  const users: Record<string, UserTrophyState> = {};
  const sortedUserIds = [...allUserIds].sort(compareStrings);

  for (const userId of sortedUserIds) {
    const userAttempts = attemptsByUser.get(userId) ?? [];
    const attemptsByAssessment = new Map<string, InternalAttemptState[]>();

    for (const attempt of userAttempts) {
      const list = attemptsByAssessment.get(attempt.assessmentId) ?? [];
      list.push(attempt);
      attemptsByAssessment.set(attempt.assessmentId, list);
    }

    const activeTrophies: ActiveTrophyRecord[] = [];
    const revokedTrophies: RevokedTrophyRecord[] = [];
    const nonPassingAttempts: NonPassingAttemptSummary[] = [];

    const sortedAssessmentIds = [...attemptsByAssessment.keys()].sort(compareStrings);
    for (const assessmentId of sortedAssessmentIds) {
      const group = attemptsByAssessment.get(assessmentId)!;
      const catalogEntry = group[0].catalogEntry;

      const passingCandidates = group.filter(
        (a) => !a.isRevoked && a.effectiveScore >= catalogEntry.passingScore
      );

      // Todos los eventos de historial de esta evaluación para el usuario en orden determinista
      const assessmentHistory = group
        .flatMap((a) => a.history)
        .sort((a, b) => {
          const tDiff = Date.parse(a.authorizedAt) - Date.parse(b.authorizedAt);
          if (tDiff !== 0) return tDiff;
          return compareStrings(a.adjustmentId, b.adjustmentId);
        });

      if (passingCandidates.length > 0) {
        // Selección determinista del intento que sustenta el único trofeo vigente:
        // mayor puntaje efectivo -> fecha de evaluación más temprana -> attemptId menor
        const sortedWinners = [...passingCandidates].sort((a, b) => {
          if (b.effectiveScore !== a.effectiveScore) {
            return b.effectiveScore - a.effectiveScore;
          }
          const evalDiff = Date.parse(a.evaluatedAt) - Date.parse(b.evaluatedAt);
          if (evalDiff !== 0) return evalDiff;
          return compareStrings(a.attemptId, b.attemptId);
        });

        const winner = sortedWinners[0];
        activeTrophies.push({
          userId,
          assessmentId,
          assessmentTitle: catalogEntry.title,
          kind: catalogEntry.kind,
          supportingAttemptId: winner.attemptId,
          supportingVerificationId: winner.evidence.verificationId,
          scale: catalogEntry.scale,
          effectiveScore: winner.effectiveScore,
          passingScore: catalogEntry.passingScore,
          evaluatedAt: winner.evaluatedAt,
          visualCategory: null,
          visualCategoryStatus: 'unassigned_pending_dec_01',
          history: assessmentHistory,
        });
      } else {
        const revokedAttempts = group.filter((a) => a.isRevoked);
        if (revokedAttempts.length > 0) {
          const revEvents = assessmentHistory.filter((h) => h.action === 'revocation');
          const lastRev = revEvents[revEvents.length - 1];
          revokedTrophies.push({
            userId,
            assessmentId,
            revokedAttemptIds: revokedAttempts.map((a) => a.attemptId).sort(compareStrings),
            lastRevocationReferenceId: lastRev?.referenceId ?? '',
            lastRevokedAt: lastRev?.authorizedAt ?? '',
            history: assessmentHistory,
          });
        }
      }

      for (const attempt of group) {
        if (!attempt.isRevoked && attempt.effectiveScore < catalogEntry.passingScore) {
          nonPassingAttempts.push({
            userId,
            assessmentId,
            attemptId: attempt.attemptId,
            scale: catalogEntry.scale,
            effectiveScore: attempt.effectiveScore,
            passingScore: catalogEntry.passingScore,
            evaluatedAt: attempt.evaluatedAt,
            history: [...attempt.history],
          });
        }
      }
    }

    nonPassingAttempts.sort((a, b) => {
      const evalDiff = Date.parse(a.evaluatedAt) - Date.parse(b.evaluatedAt);
      if (evalDiff !== 0) return evalDiff;
      const assDiff = compareStrings(a.assessmentId, b.assessmentId);
      if (assDiff !== 0) return assDiff;
      return compareStrings(a.attemptId, b.attemptId);
    });

    const distinctPassedCount = activeTrophies.length;
    const userRejected = sortedRejectedGlobal.filter((r) => r.userId === userId);

    users[userId] = {
      userId,
      activeTrophyCount: distinctPassedCount,
      distinctPassedAssessmentsCount: distinctPassedCount,
      activeTrophies,
      revokedTrophies,
      nonPassingAttempts,
      collectionMilestones: buildCollectionMilestones(distinctPassedCount),
      rejectedRecords: userRejected,
      integrationGuard: TROPHY_INTEGRATION_GUARD,
    };
  }

  return {
    users,
    rejectedRecords: sortedRejectedGlobal,
    integrationGuard: TROPHY_INTEGRATION_GUARD,
  };
}

/**
 * Helper puro para consultar el estado aislado de un único usuario.
 */
export function evaluateTrophiesForUser(
  userId: string,
  input: EvaluateTrophiesInput
): UserTrophyState {
  const result = evaluateTrophies(input);
  if (result.users[userId]) {
    return result.users[userId];
  }
  return {
    userId,
    activeTrophyCount: 0,
    distinctPassedAssessmentsCount: 0,
    activeTrophies: [],
    revokedTrophies: [],
    nonPassingAttempts: [],
    collectionMilestones: buildCollectionMilestones(0),
    rejectedRecords: [],
    integrationGuard: TROPHY_INTEGRATION_GUARD,
  };
}
