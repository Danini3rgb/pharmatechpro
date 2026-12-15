import test from 'node:test';
import assert from 'node:assert/strict';
import { STUDENT_LESSONS } from '../data/studentAcademyData.ts';
import { PHARMATECH_SUBJECT_CATALOG } from './subjectMedalCatalog.ts';
import {
  SUBJECT_MEDAL_INTEGRATION_GUARD,
  evaluateSubjectMedalsForUser,
} from './subjectMedalRules.ts';
import { evaluateTrophiesForUser } from './trophyRules.ts';
import type {
  AuthorizedSubjectAdjustmentInput,
  SubjectCatalogEntry,
  VerifiedSubjectApprovalInput,
} from '../types/subjectMedals.ts';

function makeServerApproval(
  overrides: Partial<VerifiedSubjectApprovalInput> = {}
): VerifiedSubjectApprovalInput {
  return {
    approvalReferenceId: 'APROB-FAR-101-01',
    userId: 'user-tens-1',
    subjectId: 'FAR-101',
    courseId: 'st-lesson-1-ladme',
    evaluatedAt: '2026-12-15T10:00:00.000Z',
    status: 'approved',
    passed: true,
    score: 88,
    passingScore: 70,
    evidence: {
      sourceType: 'server_verified_subject_approval',
      verificationId: 'srv_subj_ver_001',
      verifiedAt: '2026-12-15T10:00:05.000Z',
      issuer: 'pharmatech-subject-medal-server',
    },
    ...overrides,
  };
}

function makeAdminAdjustment(
  overrides: Partial<AuthorizedSubjectAdjustmentInput> = {}
): AuthorizedSubjectAdjustmentInput {
  return {
    adjustmentId: 'adj-subj-1',
    userId: 'user-tens-1',
    subjectId: 'FAR-101',
    targetApprovalReferenceId: 'APROB-FAR-101-01',
    action: 'revocation',
    reason: 'Acta anulada por revisión académica.',
    referenceId: 'ACTA-REV-2026-19',
    authorizedAt: '2026-12-15T12:00:00.000Z',
    authorizedBy: 'admin@pharmatech.cl',
    evidence: {
      sourceType: 'trusted_admin_audit',
      verificationId: 'adm_subj_ver_001',
      verifiedAt: '2026-12-15T12:00:00.000Z',
      issuer: 'pharmatech-subject-medal-admin-server',
    },
    ...overrides,
  };
}

test('catálogo de asignaturas coincide exactamente con STUDENT_LESSONS e incluye las 8 asignaturas reales', () => {
  const expectedCodes = ['FAR-101', 'FTE-202', 'GES-303', 'POS-204', 'LEG-405', 'SEG-305', 'APS-406', 'TOX-308'];
  assert.equal(PHARMATECH_SUBJECT_CATALOG.length, 8);
  assert.deepEqual(
    PHARMATECH_SUBJECT_CATALOG.map((s) => s.code),
    expectedCodes
  );

  for (const catalogEntry of PHARMATECH_SUBJECT_CATALOG) {
    const lesson = STUDENT_LESSONS.find((l) => l.code === catalogEntry.code);
    assert.ok(lesson, `Debe existir asignatura ${catalogEntry.code} en STUDENT_LESSONS`);
    assert.equal(catalogEntry.courseLessonId, lesson.id);
    assert.equal(catalogEntry.title, lesson.title);
  }
});

test('emisión automática real permanece desactivada con guardia documentada', () => {
  assert.equal(SUBJECT_MEDAL_INTEGRATION_GUARD.autoGrantEnabledInProduction, false);
  assert.equal(SUBJECT_MEDAL_INTEGRATION_GUARD.trustedSubjectApprovalSourceAvailable, false);
  assert.ok(SUBJECT_MEDAL_INTEGRATION_GUARD.excludedClientSources.includes('completedStudentLessons'));
  assert.ok(SUBJECT_MEDAL_INTEGRATION_GUARD.excludedClientSources.includes('studentExamScore_global_simulator'));
});

test('catálogo extensible admite nuevas asignaturas sin romper validaciones', () => {
  const extendedCatalog: SubjectCatalogEntry[] = [
    ...PHARMATECH_SUBJECT_CATALOG,
    {
      subjectId: 'ATN-501',
      courseLessonId: 'st-lesson-9-atencion',
      code: 'ATN-501',
      title: 'Atención Farmacéutica Hospitalaria Avanzada',
    },
  ];

  const result = evaluateSubjectMedalsForUser('user-tens-1', {
    catalog: extendedCatalog,
    approvals: [
      makeServerApproval({
        approvalReferenceId: 'APROB-ATN-501',
        subjectId: 'ATN-501',
        courseId: 'st-lesson-9-atencion',
      }),
    ],
  });

  assert.equal(result.activeSubjectMedalCount, 1);
  assert.equal(result.activeMedals[0].subjectCode, 'ATN-501');
  assert.equal(result.activeMedals[0].subjectTitle, 'Atención Farmacéutica Hospitalaria Avanzada');
});

test('rechaza aprobaciones sin evidencia, de origen local/cliente, asignatura desconocida o curso incongruente', () => {
  const result = evaluateSubjectMedalsForUser('user-tens-1', {
    approvals: [
      makeServerApproval({
        approvalReferenceId: 'APROB-CLIENT-ONLY',
        evidence: {
          sourceType: 'completed_lessons_array',
          verificationId: 'local-1',
          verifiedAt: '2026-12-15T10:00:00.000Z',
          issuer: 'browser',
          clientVerifiedOnly: true,
        },
      }),
      makeServerApproval({
        approvalReferenceId: 'APROB-NO-EVIDENCE',
        evidence: null,
      }),
      makeServerApproval({
        approvalReferenceId: 'APROB-UNKNOWN-SUBJ',
        subjectId: 'INV-999',
        courseId: undefined,
      }),
      makeServerApproval({
        approvalReferenceId: 'APROB-MISMATCH-COURSE',
        subjectId: 'FAR-101',
        courseId: 'st-lesson-2-farmacotecnia',
      }),
      makeServerApproval({
        approvalReferenceId: 'APROB-BAD-DATE',
        evaluatedAt: 'fecha-invalida',
      }),
      makeServerApproval({
        approvalReferenceId: '   ',
      }),
    ],
  });

  assert.equal(result.activeSubjectMedalCount, 0);
  assert.equal(result.rejectedRecords.length, 6);
  assert.deepEqual(
    result.rejectedRecords.map((r) => r.reasonCode),
    [
      'UNTRUSTED_OR_CLIENT_ONLY_EVIDENCE',
      'UNTRUSTED_OR_CLIENT_ONLY_EVIDENCE',
      'UNKNOWN_SUBJECT',
      'SUBJECT_COURSE_MISMATCH',
      'INVALID_EVALUATION_DATE',
      'MISSING_APPROVAL_REFERENCE',
    ]
  );
});

test('rechaza aprobaciones no aprobadas, puntaje insuficiente y registros de otro usuario', () => {
  const result = evaluateSubjectMedalsForUser('user-tens-1', {
    approvals: [
      makeServerApproval({
        approvalReferenceId: 'APROB-REPROBADA',
        status: 'rejected',
        passed: false,
        score: 52,
        passingScore: 70,
      }),
      makeServerApproval({
        approvalReferenceId: 'APROB-BAJO-UMBRAL',
        status: 'approved',
        passed: true,
        score: 65,
        passingScore: 70,
      }),
      makeServerApproval({
        approvalReferenceId: 'APROB-OTRO-USER',
        userId: 'user-tens-2',
      }),
    ],
  });

  assert.equal(result.activeSubjectMedalCount, 0);
  assert.equal(result.rejectedRecords.filter((r) => r.reasonCode === 'USER_ID_MISMATCH').length, 1);
});

test('deduplica duplicados y consolida reintentos o mejoras sin emitir segunda medalla', () => {
  const first = makeServerApproval({
    approvalReferenceId: 'APROB-LEG-1',
    subjectId: 'LEG-405',
    courseId: 'st-lesson-5-legislacion',
    evaluatedAt: '2026-12-14T10:00:00.000Z',
    score: 76,
    passingScore: 70,
  });
  const retryUpgrade = makeServerApproval({
    approvalReferenceId: 'APROB-LEG-2',
    subjectId: 'LEG-405',
    courseId: 'st-lesson-5-legislacion',
    evaluatedAt: '2026-12-15T11:00:00.000Z',
    score: 94,
    passingScore: 70,
    evidence: {
      sourceType: 'server_verified_subject_approval',
      verificationId: 'srv_subj_ver_002',
      verifiedAt: '2026-12-15T11:00:05.000Z',
      issuer: 'pharmatech-subject-medal-server',
    },
  });

  const result = evaluateSubjectMedalsForUser('user-tens-1', {
    approvals: [retryUpgrade, first, first],
  });

  assert.equal(result.activeSubjectMedalCount, 1);
  assert.equal(result.activeMedals[0].subjectId, 'LEG-405');
  assert.equal(result.activeMedals[0].supportingApprovalReferenceId, 'APROB-LEG-2');
  assert.equal(result.activeMedals[0].effectiveScore, 94);
  assert.equal(result.activeMedals[0].history.length, 2);
  assert.deepEqual(
    result.activeMedals[0].history.map((h) => h.action),
    ['granted', 'upgraded_retry']
  );
});

test('correcciones y revocaciones conservan referencia e historial completo', () => {
  const approval = makeServerApproval({
    approvalReferenceId: 'APROB-TOX-1',
    subjectId: 'TOX-308',
    courseId: 'st-lesson-8-toxicologia',
    score: 82,
    passingScore: 70,
  });

  const correction = makeAdminAdjustment({
    adjustmentId: 'adj-corr-1',
    subjectId: 'TOX-308',
    targetApprovalReferenceId: 'APROB-TOX-1',
    action: 'correction',
    referenceId: 'ACTA-CORR-2026-03',
    reason: 'Recalificación de rúbrica por comité.',
    authorizedAt: '2026-12-15T11:00:00.000Z',
    correctedScore: 91,
    correctedStatus: 'approved',
    correctedPassed: true,
  });

  const afterCorrection = evaluateSubjectMedalsForUser('user-tens-1', {
    approvals: [approval],
    adjustments: [correction],
  });

  assert.equal(afterCorrection.activeSubjectMedalCount, 1);
  assert.equal(afterCorrection.activeMedals[0].effectiveScore, 91);
  assert.equal(afterCorrection.activeMedals[0].lastReferenceId, 'ACTA-CORR-2026-03');
  assert.deepEqual(
    afterCorrection.activeMedals[0].history.map((h) => h.action),
    ['granted', 'correction']
  );

  const revocation = makeAdminAdjustment({
    adjustmentId: 'adj-rev-1',
    subjectId: 'TOX-308',
    targetApprovalReferenceId: 'APROB-TOX-1',
    action: 'revocation',
    referenceId: 'ACTA-REV-2026-99',
    reason: 'Anulación definitiva por auditoría.',
    authorizedAt: '2026-12-15T13:00:00.000Z',
  });

  const afterRevocation = evaluateSubjectMedalsForUser('user-tens-1', {
    approvals: [approval],
    adjustments: [correction, revocation],
  });

  assert.equal(afterRevocation.activeSubjectMedalCount, 0);
  assert.equal(afterRevocation.revokedMedals.length, 1);
  assert.equal(afterRevocation.revokedMedals[0].lastRevocationReferenceId, 'ACTA-REV-2026-99');
  assert.deepEqual(
    afterRevocation.revokedMedals[0].history.map((h) => h.referenceId),
    ['ACTA-CORR-2026-03', 'ACTA-REV-2026-99']
  );
});

test('conteos de medallas de asignaturas no incrementan ni alteran trofeos por evaluaciones ni hitos 10/20', () => {
  const allSubjectApprovals = PHARMATECH_SUBJECT_CATALOG.map((subj, idx) =>
    makeServerApproval({
      approvalReferenceId: `APROB-${subj.code}-${idx + 1}`,
      subjectId: subj.subjectId,
      courseId: subj.courseLessonId,
    })
  );

  const medalState = evaluateSubjectMedalsForUser('user-tens-1', {
    approvals: allSubjectApprovals,
  });
  const trophyState = evaluateTrophiesForUser('user-tens-1', {
    attempts: [],
  });

  assert.equal(medalState.activeSubjectMedalCount, 8);
  assert.equal(medalState.incrementsEvaluationTrophyCount, false);
  assert.equal(medalState.affectsTrophyMilestones, false);
  assert.equal(trophyState.activeTrophyCount, 0);
  assert.equal(trophyState.distinctPassedAssessmentsCount, 0);
  assert.equal(trophyState.collectionMilestones[0].unlocked, false);
  assert.equal(trophyState.collectionMilestones[1].unlocked, false);
});
