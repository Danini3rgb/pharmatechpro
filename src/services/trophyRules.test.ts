import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  AssessmentCatalogEntry,
  AuthorizedAssessmentAdjustmentInput,
  TrustedVerificationEvidence,
  VerifiedAssessmentAttemptInput,
} from '../types/trophies';
import { PHARMATECH_ASSESSMENT_CATALOG } from './trophyCatalog';
import {
  evaluateTrophies,
  evaluateTrophiesForUser,
  TROPHY_INTEGRATION_GUARD,
} from './trophyRules';

function makeServerEvidence(verificationId: string, verifiedAt = '2026-12-15T12:00:00.000Z'): TrustedVerificationEvidence {
  return {
    sourceType: 'server_graded_attempt',
    verificationId,
    verifiedAt,
    issuer: 'pharmatech-grading-service',
    serverAttemptHash: `sha256-${verificationId}`,
  };
}

function makeAdminAuditEvidence(verificationId: string, verifiedAt = '2026-12-15T13:00:00.000Z'): TrustedVerificationEvidence {
  return {
    sourceType: 'trusted_admin_audit',
    verificationId,
    verifiedAt,
    issuer: 'pharmatech-academic-committee',
  };
}

function makeAttempt(
  overrides: Partial<VerifiedAssessmentAttemptInput> & { attemptId: string }
): VerifiedAssessmentAttemptInput {
  return {
    userId: 'user-1',
    assessmentId: 'shift',
    scale: 'percentage',
    score: 80,
    evaluatedAt: '2026-12-15T11:55:00.000Z',
    evidence: makeServerEvidence(`ver-${overrides.attemptId}`),
    ...overrides,
  };
}

function buildExtendedCatalog(totalEntries = 22): AssessmentCatalogEntry[] {
  const extended: AssessmentCatalogEntry[] = [...PHARMATECH_ASSESSMENT_CATALOG];
  let idx = 1;
  while (extended.length < totalEntries) {
    extended.push({
      assessmentId: `extra-eval-${idx}`,
      title: `Evaluación de Prueba ${idx}`,
      kind: 'assessment_module',
      sourceModule: 'AssessmentsHub',
      scale: 'percentage',
      minScore: 0,
      maxScore: 100,
      passingScore: 75,
    });
    idx++;
  }
  return extended;
}

describe('Reglas base de trofeos por evaluaciones', () => {
  it('mantiene desactivada la concesión automática en producción y categorías visuales sin asignar', () => {
    assert.equal(TROPHY_INTEGRATION_GUARD.autoGrantEnabledInProduction, false);
    assert.equal(TROPHY_INTEGRATION_GUARD.dec01VisualCategoriesDefined, false);

    const state = evaluateTrophiesForUser('user-1', {
      attempts: [makeAttempt({ attemptId: 'att-pass-shift', assessmentId: 'shift', score: 75 })],
    });

    assert.equal(state.integrationGuard.autoGrantEnabledInProduction, false);
    assert.equal(state.activeTrophyCount, 1);
    assert.equal(state.activeTrophies[0].visualCategory, null);
    assert.equal(state.activeTrophies[0].visualCategoryStatus, 'unassigned_pending_dec_01');
  });

  it('evalúa aprobación vs no aprobación respetando las escalas y umbrales reales de cada evaluación', () => {
    const result = evaluateTrophiesForUser('user-scales', {
      attempts: [
        // AssessmentsHub: porcentaje 0..100, aprueba >= 75
        makeAttempt({ userId: 'user-scales', attemptId: 'shift-74', assessmentId: 'shift', scale: 'percentage', score: 74 }),
        makeAttempt({ userId: 'user-scales', attemptId: 'cert-75', assessmentId: 'cert', scale: 'percentage', score: 75 }),
        // CasesSimulator: porcentaje 0..100, aprueba >= 70
        makeAttempt({ userId: 'user-scales', attemptId: 'caso1-69', assessmentId: 'caso-1-interaccion-hta', scale: 'percentage', score: 69 }),
        makeAttempt({ userId: 'user-scales', attemptId: 'caso2-70', assessmentId: 'caso-2-pediatria-amoxicilina', scale: 'percentage', score: 70 }),
        // StudentAcademy grado: nota chilena 1.0..7.0, aprueba >= 4.0
        makeAttempt({
          userId: 'user-scales',
          attemptId: 'grado-39',
          assessmentId: 'student-degree-exam',
          scale: 'chilean_grade_1_to_7',
          score: 3.9,
        }),
      ],
    });

    assert.equal(result.activeTrophyCount, 2);
    assert.deepEqual(
      result.activeTrophies.map((t) => [t.assessmentId, t.scale, t.effectiveScore, t.passingScore]),
      [
        ['caso-2-pediatria-amoxicilina', 'percentage', 70, 70],
        ['cert', 'percentage', 75, 75],
      ]
    );
    assert.equal(result.nonPassingAttempts.length, 3);

    const degreePass = evaluateTrophiesForUser('user-degree-pass', {
      attempts: [
        makeAttempt({
          userId: 'user-degree-pass',
          attemptId: 'grado-40',
          assessmentId: 'student-degree-exam',
          scale: 'chilean_grade_1_to_7',
          score: 4.0,
        }),
      ],
    });

    assert.equal(degreePass.activeTrophyCount, 1);
    assert.equal(degreePass.activeTrophies[0].scale, 'chilean_grade_1_to_7');
    assert.equal(degreePass.activeTrophies[0].effectiveScore, 4.0);
  });

  it('otorga como máximo un trofeo activo por (userId, assessmentId) ante múltiples intentos o mejoras', () => {
    const state = evaluateTrophiesForUser('user-repeat', {
      attempts: [
        makeAttempt({
          userId: 'user-repeat',
          attemptId: 'att-1',
          assessmentId: 'cert',
          score: 65,
          evaluatedAt: '2026-12-15T10:00:00.000Z',
        }),
        makeAttempt({
          userId: 'user-repeat',
          attemptId: 'att-2',
          assessmentId: 'cert',
          score: 78,
          evaluatedAt: '2026-12-15T10:15:00.000Z',
        }),
        makeAttempt({
          userId: 'user-repeat',
          attemptId: 'att-3',
          assessmentId: 'cert',
          score: 94,
          evaluatedAt: '2026-12-15T10:30:00.000Z',
        }),
        // Empate de puntaje en 'shift': debe elegir fecha más temprana y luego attemptId menor
        makeAttempt({
          userId: 'user-repeat',
          attemptId: 'shift-b',
          assessmentId: 'shift',
          score: 88,
          evaluatedAt: '2026-12-15T11:00:00.000Z',
        }),
        makeAttempt({
          userId: 'user-repeat',
          attemptId: 'shift-a',
          assessmentId: 'shift',
          score: 88,
          evaluatedAt: '2026-12-15T11:00:00.000Z',
        }),
      ],
    });

    assert.equal(state.activeTrophyCount, 2);
    assert.equal(state.distinctPassedAssessmentsCount, 2);
    assert.equal(state.nonPassingAttempts.length, 1);

    const certTrophy = state.activeTrophies.find((t) => t.assessmentId === 'cert');
    const shiftTrophy = state.activeTrophies.find((t) => t.assessmentId === 'shift');
    assert.equal(certTrophy?.supportingAttemptId, 'att-3');
    assert.equal(certTrophy?.effectiveScore, 94);
    assert.equal(shiftTrophy?.supportingAttemptId, 'shift-a');
  });

  it('separa evaluaciones distintas, aísla usuarios y excluye lecciones/insignias del catálogo', () => {
    const result = evaluateTrophies({
      attempts: [
        makeAttempt({ userId: 'alice', attemptId: 'a-1', assessmentId: 'shift', score: 85 }),
        makeAttempt({
          userId: 'alice',
          attemptId: 'a-2',
          assessmentId: 'student-degree-exam',
          scale: 'chilean_grade_1_to_7',
          score: 5.8,
        }),
        makeAttempt({ userId: 'alice', attemptId: 'a-3', assessmentId: 'caso-1-interaccion-hta', score: 90 }),
        makeAttempt({ userId: 'bob', attemptId: 'b-1', assessmentId: 'shift', score: 70 }),
        makeAttempt({ userId: 'bob', attemptId: 'b-2', assessmentId: 'critical', score: 82 }),
        // Lección teórica e insignia existente no deben generar trofeos
        makeAttempt({ userId: 'alice', attemptId: 'a-lesson', assessmentId: 'mod-1', score: 100 }),
        makeAttempt({ userId: 'alice', attemptId: 'a-student-lesson', assessmentId: 'st-lesson-1', score: 100 }),
        makeAttempt({ userId: 'alice', attemptId: 'a-badge', assessmentId: 'badge-first-steps', score: 100 }),
      ],
    });

    assert.equal(result.users['alice'].activeTrophyCount, 3);
    assert.equal(result.users['bob'].activeTrophyCount, 1);
    assert.deepEqual(
      result.users['bob'].activeTrophies.map((t) => t.assessmentId),
      ['critical']
    );
    assert.equal(result.users['alice'].rejectedRecords.length, 3);
    assert.ok(result.users['alice'].rejectedRecords.every((r) => r.reason === 'unknown_assessment_id'));
  });

  it('rechaza registros incompletos, fuera de rango, con escala incompatible o de origen cliente no confiable', () => {
    const untrustedClientEvidence = {
      sourceType: 'client_browser',
      verificationId: 'client-1',
      verifiedAt: '2026-12-15T12:00:00.000Z',
      issuer: 'browser',
    } as unknown as TrustedVerificationEvidence;

    const missingEvidence = undefined as unknown as TrustedVerificationEvidence;

    const result = evaluateTrophies({
      attempts: [
        makeAttempt({ userId: '', attemptId: 'bad-no-user' }),
        makeAttempt({ userId: 'user-bad', assessmentId: '', attemptId: 'bad-no-assessment' }),
        makeAttempt({ userId: 'user-bad', assessmentId: 'shift', attemptId: '' }),
        makeAttempt({ userId: 'user-bad', assessmentId: 'shift', attemptId: 'bad-date', evaluatedAt: 'not-a-date' }),
        makeAttempt({ userId: 'user-bad', assessmentId: 'shift', attemptId: 'bad-pct-low', score: -1 }),
        makeAttempt({ userId: 'user-bad', assessmentId: 'shift', attemptId: 'bad-pct-high', score: 101 }),
        makeAttempt({ userId: 'user-bad', assessmentId: 'shift', attemptId: 'bad-nan', score: Number.NaN }),
        makeAttempt({
          userId: 'user-bad',
          assessmentId: 'student-degree-exam',
          attemptId: 'bad-grade-low',
          scale: 'chilean_grade_1_to_7',
          score: 0.9,
        }),
        makeAttempt({
          userId: 'user-bad',
          assessmentId: 'student-degree-exam',
          attemptId: 'bad-grade-high',
          scale: 'chilean_grade_1_to_7',
          score: 7.1,
        }),
        makeAttempt({
          userId: 'user-bad',
          assessmentId: 'shift',
          attemptId: 'bad-scale-mismatch',
          scale: 'chilean_grade_1_to_7',
          score: 6.5,
        }),
        makeAttempt({
          userId: 'user-bad',
          assessmentId: 'shift',
          attemptId: 'bad-client-flag',
          clientVerifiedOnly: true,
        }),
        makeAttempt({
          userId: 'user-bad',
          assessmentId: 'shift',
          attemptId: 'bad-client-source',
          evidence: untrustedClientEvidence,
        }),
        makeAttempt({
          userId: 'user-bad',
          assessmentId: 'shift',
          attemptId: 'bad-missing-evidence',
          evidence: missingEvidence,
        }),
      ],
    });

    const userState = result.users['user-bad'];
    assert.equal(userState.activeTrophyCount, 0);
    assert.equal(userState.rejectedRecords.length, 12);
    assert.equal(result.rejectedRecords.length, 13);

    const reasons = new Set(result.rejectedRecords.map((r) => r.reason));
    assert.ok(reasons.has('missing_user_id'));
    assert.ok(reasons.has('missing_assessment_id'));
    assert.ok(reasons.has('missing_attempt_id'));
    assert.ok(reasons.has('invalid_evaluated_at'));
    assert.ok(reasons.has('score_out_of_range'));
    assert.ok(reasons.has('non_numeric_score'));
    assert.ok(reasons.has('incompatible_scale'));
    assert.ok(reasons.has('client_flag_not_accepted'));
    assert.ok(reasons.has('untrusted_or_missing_evidence'));
  });

  it('soporta correcciones y revocaciones autorizadas con referenceId e historial, reduciendo o manteniendo el conteo según corresponda', () => {
    const attempts: VerifiedAssessmentAttemptInput[] = [
      // Caso A: único intento aprobado, luego revocado -> conteo pasa de 1 a 0
      makeAttempt({ userId: 'user-adj', attemptId: 'legal-1', assessmentId: 'legal', score: 90 }),
      // Caso B: dos intentos aprobados; se revoca el mayor (95) -> sigue 1 trofeo respaldado por cert-1 (80)
      makeAttempt({ userId: 'user-adj', attemptId: 'cert-1', assessmentId: 'cert', score: 80 }),
      makeAttempt({ userId: 'user-adj', attemptId: 'cert-2', assessmentId: 'cert', score: 95 }),
      // Caso C: intento reprobado (3.8) corregido al alza (4.6) -> gana trofeo
      makeAttempt({
        userId: 'user-adj',
        attemptId: 'deg-1',
        assessmentId: 'student-degree-exam',
        scale: 'chilean_grade_1_to_7',
        score: 3.8,
      }),
      // Caso D: intento aprobado (82) corregido a la baja (68) -> pierde elegibilidad
      makeAttempt({ userId: 'user-adj', attemptId: 'shift-1', assessmentId: 'shift', score: 82 }),
      // Caso E: intento aprobado con intento de revocación NO confiable -> debe permanecer activo
      makeAttempt({ userId: 'user-adj', attemptId: 'crit-1', assessmentId: 'critical', score: 86 }),
    ];

    const adjustments: AuthorizedAssessmentAdjustmentInput[] = [
      {
        adjustmentId: 'adj-rev-legal',
        userId: 'user-adj',
        assessmentId: 'legal',
        targetAttemptId: 'legal-1',
        action: 'revocation',
        reason: 'Anulación por irregularidad detectada en auditoría',
        referenceId: 'ACTA-REV-2026-001',
        authorizedAt: '2026-12-15T14:00:00.000Z',
        authorizedBy: 'direccion-tecnica',
        evidence: makeAdminAuditEvidence('aud-001'),
      },
      {
        adjustmentId: 'adj-rev-cert2',
        userId: 'user-adj',
        assessmentId: 'cert',
        targetAttemptId: 'cert-2',
        action: 'revocation',
        reason: 'Sesión duplicada invalidada',
        referenceId: 'ACTA-REV-2026-002',
        authorizedAt: '2026-12-15T14:05:00.000Z',
        authorizedBy: 'direccion-tecnica',
        evidence: makeAdminAuditEvidence('aud-002'),
      },
      {
        adjustmentId: 'adj-corr-deg',
        userId: 'user-adj',
        assessmentId: 'student-degree-exam',
        targetAttemptId: 'deg-1',
        action: 'correction',
        reason: 'Recorrección oficial de pregunta impugnada',
        referenceId: 'ACTA-CORR-2026-003',
        authorizedAt: '2026-12-15T14:10:00.000Z',
        authorizedBy: 'comite-academico',
        correctedScale: 'chilean_grade_1_to_7',
        correctedScore: 4.6,
        evidence: makeAdminAuditEvidence('aud-003'),
      },
      {
        adjustmentId: 'adj-corr-shift',
        userId: 'user-adj',
        assessmentId: 'shift',
        targetAttemptId: 'shift-1',
        action: 'correction',
        reason: 'Ajuste tras revisión de clave oficial',
        referenceId: 'ACTA-CORR-2026-004',
        authorizedAt: '2026-12-15T14:15:00.000Z',
        authorizedBy: 'comite-academico',
        correctedScale: 'percentage',
        correctedScore: 68,
        evidence: makeAdminAuditEvidence('aud-004'),
      },
      {
        adjustmentId: 'adj-untrusted-crit',
        userId: 'user-adj',
        assessmentId: 'critical',
        targetAttemptId: 'crit-1',
        action: 'revocation',
        reason: 'Intento no confiable desde navegador',
        referenceId: 'CLIENT-FAKE-999',
        authorizedAt: '2026-12-15T14:20:00.000Z',
        authorizedBy: 'browser-user',
        evidence: {
          sourceType: 'client_browser',
          verificationId: 'fake-client',
          verifiedAt: '2026-12-15T14:20:00.000Z',
          issuer: 'browser',
        } as unknown as TrustedVerificationEvidence,
      },
    ];

    const state = evaluateTrophiesForUser('user-adj', { attempts, adjustments });

    // Activos esperados: cert (respaldado por cert-1), student-degree-exam (4.6) y critical (86) => 3
    assert.equal(state.activeTrophyCount, 3);
    assert.deepEqual(
      state.activeTrophies.map((t) => [t.assessmentId, t.supportingAttemptId, t.effectiveScore]),
      [
        ['cert', 'cert-1', 80],
        ['critical', 'crit-1', 86],
        ['student-degree-exam', 'deg-1', 4.6],
      ]
    );

    const certTrophy = state.activeTrophies.find((t) => t.assessmentId === 'cert')!;
    assert.equal(certTrophy.history.length, 1);
    assert.equal(certTrophy.history[0].referenceId, 'ACTA-REV-2026-002');

    const degTrophy = state.activeTrophies.find((t) => t.assessmentId === 'student-degree-exam')!;
    assert.equal(degTrophy.history[0].referenceId, 'ACTA-CORR-2026-003');
    assert.equal(degTrophy.history[0].previousPassed, false);
    assert.equal(degTrophy.history[0].newPassed, true);

    // Legal debe estar en revocados con historial y referenceId
    assert.equal(state.revokedTrophies.length, 1);
    assert.equal(state.revokedTrophies[0].assessmentId, 'legal');
    assert.equal(state.revokedTrophies[0].lastRevocationReferenceId, 'ACTA-REV-2026-001');
    assert.equal(state.revokedTrophies[0].history[0].previousPassed, true);
    assert.equal(state.revokedTrophies[0].history[0].newPassed, false);

    // Shift quedó como intento no aprobado tras corrección a la baja
    assert.equal(state.nonPassingAttempts.length, 1);
    assert.equal(state.nonPassingAttempts[0].assessmentId, 'shift');
    assert.equal(state.nonPassingAttempts[0].effectiveScore, 68);
    assert.equal(state.nonPassingAttempts[0].history[0].referenceId, 'ACTA-CORR-2026-004');

    // La revocación no confiable fue rechazada explícitamente
    assert.equal(state.rejectedRecords.length, 1);
    assert.equal(state.rejectedRecords[0].recordType, 'adjustment');
    assert.equal(state.rejectedRecords[0].reason, 'client_flag_not_accepted');
  });

  it('calcula hitos de colección en 10 y 20 evaluaciones distintas aprobadas sin sumar trofeos adicionales', () => {
    const catalog = buildExtendedCatalog(22);

    const makePassAttemptForEntry = (entry: AssessmentCatalogEntry, suffix = '1'): VerifiedAssessmentAttemptInput => ({
      userId: 'user-milestones',
      assessmentId: entry.assessmentId,
      attemptId: `${entry.assessmentId}-${suffix}`,
      scale: entry.scale,
      score: entry.passingScore,
      evaluatedAt: '2026-12-15T10:00:00.000Z',
      evidence: makeServerEvidence(`ver-${entry.assessmentId}-${suffix}`),
    });

    // 9 evaluaciones distintas -> ninguno desbloqueado
    const at9 = evaluateTrophiesForUser('user-milestones', {
      catalog,
      attempts: catalog.slice(0, 9).map((e) => makePassAttemptForEntry(e)),
    });
    assert.equal(at9.activeTrophyCount, 9);
    assert.equal(at9.collectionMilestones[0].unlocked, false);
    assert.equal(at9.collectionMilestones[1].unlocked, false);

    // 10 evaluaciones distintas + 2 repeticiones de la primera -> sigue en 10, desbloquea hito 10
    const at10 = evaluateTrophiesForUser('user-milestones', {
      catalog,
      attempts: [
        ...catalog.slice(0, 10).map((e) => makePassAttemptForEntry(e, '1')),
        makePassAttemptForEntry(catalog[0], 'repeat-1'),
        makePassAttemptForEntry(catalog[0], 'repeat-2'),
      ],
    });
    assert.equal(at10.activeTrophyCount, 10);
    assert.equal(at10.distinctPassedAssessmentsCount, 10);
    assert.equal(at10.collectionMilestones[0].threshold, 10);
    assert.equal(at10.collectionMilestones[0].unlocked, true);
    assert.equal(at10.collectionMilestones[0].incrementsTrophyCount, false);
    assert.equal(at10.collectionMilestones[1].threshold, 20);
    assert.equal(at10.collectionMilestones[1].unlocked, false);
    assert.equal(at10.collectionMilestones[1].incrementsTrophyCount, false);

    // 20 evaluaciones distintas -> desbloquea ambos hitos y mantiene conteo exacto en 20
    const attempts20 = catalog.slice(0, 20).map((e) => makePassAttemptForEntry(e));
    const at20 = evaluateTrophiesForUser('user-milestones', {
      catalog,
      attempts: attempts20,
    });
    assert.equal(at20.activeTrophyCount, 20);
    assert.equal(at20.collectionMilestones[0].unlocked, true);
    assert.equal(at20.collectionMilestones[1].unlocked, true);
    assert.equal(at20.collectionMilestones[1].incrementsTrophyCount, false);

    // Revocar 1 de las 20 baja el conteo a 19 y bloquea nuevamente el hito de 20
    const afterRevocationTo19 = evaluateTrophiesForUser('user-milestones', {
      catalog,
      attempts: attempts20,
      adjustments: [
        {
          adjustmentId: 'adj-drop-20',
          userId: 'user-milestones',
          assessmentId: catalog[19].assessmentId,
          targetAttemptId: `${catalog[19].assessmentId}-1`,
          action: 'revocation',
          reason: 'Revocación de auditoría',
          referenceId: 'ACTA-REV-20-19',
          authorizedAt: '2026-12-15T15:00:00.000Z',
          authorizedBy: 'auditor',
          evidence: makeAdminAuditEvidence('aud-drop-20'),
        },
      ],
    });
    assert.equal(afterRevocationTo19.activeTrophyCount, 19);
    assert.equal(afterRevocationTo19.collectionMilestones[0].unlocked, true);
    assert.equal(afterRevocationTo19.collectionMilestones[1].unlocked, false);
  });

  it('es determinista e invariante al orden de entrada y registros duplicados', () => {
    const a1 = makeAttempt({ userId: 'u1', attemptId: 'att-1', assessmentId: 'shift', score: 78, evaluatedAt: '2026-12-15T09:00:00.000Z' });
    const a2 = makeAttempt({ userId: 'u1', attemptId: 'att-2', assessmentId: 'shift', score: 91, evaluatedAt: '2026-12-15T09:30:00.000Z' });
    const a3 = makeAttempt({ userId: 'u1', attemptId: 'att-3', assessmentId: 'caso-3-cadena-frio-almacen', score: 85, evaluatedAt: '2026-12-15T10:00:00.000Z' });
    const b1 = makeAttempt({
      userId: 'u2',
      attemptId: 'att-b1',
      assessmentId: 'student-degree-exam',
      scale: 'chilean_grade_1_to_7',
      score: 4.5,
      evaluatedAt: '2026-12-15T08:00:00.000Z',
    });

    const adj1: AuthorizedAssessmentAdjustmentInput = {
      adjustmentId: 'adj-1',
      userId: 'u1',
      assessmentId: 'shift',
      targetAttemptId: 'att-2',
      action: 'revocation',
      reason: 'Anulación',
      referenceId: 'REF-ORD-1',
      authorizedAt: '2026-12-15T11:00:00.000Z',
      authorizedBy: 'admin',
      evidence: makeAdminAuditEvidence('aud-ord-1'),
    };

    const baseline = evaluateTrophies({
      attempts: [a1, a2, a3, b1],
      adjustments: [adj1],
    });

    const reorderedAndDuplicated = evaluateTrophies({
      attempts: [b1, a3, a2, a1, a2, b1, a3],
      adjustments: [adj1, adj1],
    });

    assert.deepEqual(reorderedAndDuplicated, baseline);
    assert.equal(baseline.users['u1'].activeTrophyCount, 2);
    assert.equal(
      baseline.users['u1'].activeTrophies.find((t) => t.assessmentId === 'shift')?.supportingAttemptId,
      'att-1'
    );

    // Duplicado en conflicto con el mismo attemptId y distinto puntaje debe registrarse sin romper determinismo
    const conflictingAttempt = makeAttempt({
      userId: 'u1',
      attemptId: 'att-3',
      assessmentId: 'caso-3-cadena-frio-almacen',
      score: 40,
      evaluatedAt: '2026-12-15T10:00:00.000Z',
    });
    const conflictRun1 = evaluateTrophies({ attempts: [a3, conflictingAttempt] });
    const conflictRun2 = evaluateTrophies({ attempts: [conflictingAttempt, a3] });

    assert.deepEqual(conflictRun1, conflictRun2);
    assert.equal(conflictRun1.rejectedRecords.length, 1);
    assert.equal(conflictRun1.rejectedRecords[0].reason, 'conflicting_duplicate_attempt');
  });
});
