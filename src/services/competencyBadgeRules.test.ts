import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

import {
  COMPETENCY_BADGE_CATALOG_PROVENANCE,
  PHARMATECH_COMPETENCY_BADGE_CATALOG,
  getCompetencyBadgeCatalogEntry,
  isGamDoc07OrReserveBadgeId,
} from './competencyBadgeCatalog.ts';
import {
  COMPETENCY_BADGE_INTEGRATION_GUARD,
  evaluateCompetencyBadgesForUser,
} from './competencyBadgeRules.ts';
import { evaluateLocalBadgeProgressSignals } from './competencyBadgeLocalAudit.ts';
import { evaluateTrophies } from './trophyRules.ts';
import { evaluateSubjectMedalsForUser } from './subjectMedalRules.ts';
import type { VerifiedCompetencyEvidenceInput } from '../types/competencyBadges.ts';
import type { BadgeItem } from '../types/pharmacy.ts';

function loadAllBadgesFromDataFile(): Array<
  Omit<BadgeItem, 'isUnlocked' | 'unlockedAt' | 'progressPercent'>
> {
  const filePath = path.resolve(process.cwd(), 'src', 'data', 'badgesData.ts');
  const raw = fs.readFileSync(filePath, 'utf8');
  const jsFriendly = raw
    .replace(/import\s+(\w+)\s+from\s+['"][^'"]+\.jpg['"];?/g, 'const $1 = "asset-placeholder";')
    .replace(/import\s+\{[^}]+\}\s+from\s+['"][^'"]+['"];?/g, '')
    .replace(/export\s+const\s+ALL_BADGES[^=]*=/, 'const ALL_BADGES =');
  return vm.runInNewContext(`${jsFriendly}\nALL_BADGES;`) as Array<
    Omit<BadgeItem, 'isUnlocked' | 'unlockedAt' | 'progressPercent'>
  >;
}

function buildValidEvidence(
  overrides: Partial<VerifiedCompetencyEvidenceInput> = {}
): VerifiedCompetencyEvidenceInput {
  return {
    evidenceId: 'ev-comp-1',
    userId: 'uid-estudiante-1',
    badgeId: 'badge-sim-nivel-1',
    conditionVersion: 'v1.0',
    competencyDomain: 'dispensacion_segura_y_5_correctos',
    evidenceKind: 'progressive_competency_assessment',
    sourceRef: 'sim_2_0_block_1_rubric#act-001',
    evaluatedAt: '2026-12-17T10:00:00.000Z',
    status: 'verified',
    passed: true,
    score: 90,
    passingScore: 80,
    evidence: {
      sourceType: 'server_verified_competency_evidence',
      verificationId: 'cbad_ver_001',
      verifiedAt: '2026-12-17T10:00:01.000Z',
      issuer: 'pharmatech-competency-badge-server',
    },
    ...overrides,
  };
}

describe('Catálogo y procedencia de Insignias de Competencias', () => {
  it('conserva exactamente las 35 definiciones originales de ALL_BADGES sin alterar atributos ni aprobar documentalmente', () => {
    const rawBadges = loadAllBadgesFromDataFile();
    assert.equal(rawBadges.length, 35);
    assert.equal(PHARMATECH_COMPETENCY_BADGE_CATALOG.length, 35);

    for (const raw of rawBadges) {
      const entry = getCompetencyBadgeCatalogEntry(String(raw.id));
      assert.ok(entry, `Debe existir ${String(raw.id)} en el catálogo técnico`);
      assert.equal(entry.title, raw.title);
      assert.equal(entry.description, raw.description);
      assert.equal(entry.category, raw.category);
      assert.equal(entry.requirement, raw.requirement);
      assert.equal(entry.iconName, raw.iconName);
      assert.equal(entry.rarity, raw.rarity);
      assert.equal(entry.difficultyMilestone, raw.difficultyMilestone);
      assert.equal(entry.legalFramework, raw.legalFramework);
      assert.equal(entry.learningTip, raw.learningTip);
      assert.equal(entry.hasImageAsset, Boolean(raw.imageUrl));
      assert.equal(entry.provenanceStatus, 'technical_base_pending_historical_validation');
      assert.equal(entry.documentaryApprovalStatus, 'not_documentarily_approved');
    }
  });

  it('registra explícitamente ausencia e inactivación de las 48 fichas de GAM-DOC-07 y reservas futuras', () => {
    assert.equal(COMPETENCY_BADGE_CATALOG_PROVENANCE.totalExistingTechnicalBaseCount, 35);
    assert.equal(COMPETENCY_BADGE_CATALOG_PROVENANCE.documentaryApprovalClaimed, false);
    assert.equal(COMPETENCY_BADGE_CATALOG_PROVENANCE.gamDoc07PresentInRepo, false);
    assert.equal(COMPETENCY_BADGE_CATALOG_PROVENANCE.gamDoc07ProposedCount, 48);
    assert.equal(COMPETENCY_BADGE_CATALOG_PROVENANCE.gamDoc07ActivationState, 'absent_not_activated');
    assert.equal(COMPETENCY_BADGE_CATALOG_PROVENANCE.futureReservesActivated, false);
    assert.equal(COMPETENCY_BADGE_CATALOG_PROVENANCE.customRanksOrRaritiesAssigned, false);

    assert.equal(isGamDoc07OrReserveBadgeId('gam-doc-07-01'), true);
    assert.equal(isGamDoc07OrReserveBadgeId('reserve-future-badge'), true);
    assert.equal(isGamDoc07OrReserveBadgeId('badge-sim-nivel-1'), false);
  });

  it('mantiene desactivada la entrega automática oficial en producción', () => {
    assert.equal(COMPETENCY_BADGE_INTEGRATION_GUARD.autoGrantEnabledInProduction, false);
    assert.equal(COMPETENCY_BADGE_INTEGRATION_GUARD.trustedCompetencySourceAvailable, false);
  });
});

describe('Reglas de evaluación, aislamiento y auditoría de competencias', () => {
  it('otorga exactamente 1 insignia vigente por (userId, badgeId) ante evidencia competencial verificada', () => {
    const state = evaluateCompetencyBadgesForUser('uid-estudiante-1', {
      evidences: [buildValidEvidence()],
    });

    assert.equal(state.activeCompetencyBadgeCount, 1);
    assert.deepEqual(state.awardedBadgeIds, ['badge-sim-nivel-1']);
    assert.equal(state.activeBadges[0].conditionVersion, 'v1.0');
    assert.equal(state.activeBadges[0].competencyDomain, 'dispensacion_segura_y_5_correctos');
    assert.equal(state.activeBadges[0].supportingSourceRef, 'sim_2_0_block_1_rubric#act-001');
    assert.equal(state.activeBadges[0].status, 'active');
    assert.equal(state.rejectedRecords.length, 0);
  });

  it('rechaza señales no competenciales o de cliente (visitas, apertura de fichas, minutos, flashcards, localStorage, puntaje global o aprobación por asignatura)', () => {
    const weakEvidenceKinds = [
      'screen_visit',
      'sheet_open',
      'local_counter',
      'global_score_only',
      'subject_approval_only',
      'local_storage',
      'self_reported_flashcards',
      'feedback_form',
    ];

    const inputs = weakEvidenceKinds.map((kind, idx) =>
      buildValidEvidence({
        evidenceId: `ev-weak-${idx}`,
        evidenceKind: kind,
      })
    );

    const clientFlagged = buildValidEvidence({
      evidenceId: 'ev-client-flagged',
      evidence: {
        sourceType: 'local_storage',
        verificationId: 'local-1',
        verifiedAt: '2026-12-17T10:00:00.000Z',
        issuer: 'browser',
        clientVerifiedOnly: true,
      },
    });

    const missingSourceRef = buildValidEvidence({
      evidenceId: 'ev-no-ref',
      sourceRef: '',
    });

    const state = evaluateCompetencyBadgesForUser('uid-estudiante-1', {
      evidences: [...inputs, clientFlagged, missingSourceRef],
    });

    assert.equal(state.activeCompetencyBadgeCount, 0);
    assert.equal(state.rejectedRecords.length, weakEvidenceKinds.length + 2);
  });

  it('mantiene bloqueadas definiciones con criterio objetivo pendiente y rechaza fichas GAM-DOC-07 o reservas', () => {
    const state = evaluateCompetencyBadgesForUser('uid-estudiante-1', {
      evidences: [
        buildValidEvidence({
          evidenceId: 'ev-pending-1',
          badgeId: 'badge-primeros-pasos',
          competencyDomain: 'criterio_pendiente_tiempo_estudio',
          evidenceKind: 'progressive_competency_assessment',
        }),
        buildValidEvidence({
          evidenceId: 'ev-pending-2',
          badgeId: 'badge-estudiante-destacado',
          competencyDomain: 'criterio_pendiente_excelencia_academica',
          evidenceKind: 'progressive_competency_assessment',
        }),
        buildValidEvidence({
          evidenceId: 'ev-gam-07',
          badgeId: 'gam-doc-07-ficha-12',
        }),
        buildValidEvidence({
          evidenceId: 'ev-reserve-1',
          badgeId: 'reserve-competency-99',
        }),
      ],
    });

    assert.equal(state.activeCompetencyBadgeCount, 0);
    assert.equal(state.rejectedRecords.length, 4);
    assert.equal(state.rejectedRecords[0].reasonCode, 'CONDITION_PENDING_OBJECTIVE_CRITERION');
    assert.equal(state.rejectedRecords[1].reasonCode, 'CONDITION_PENDING_OBJECTIVE_CRITERION');
    assert.equal(state.rejectedRecords[2].reasonCode, 'UNAPPROVED_GAM_DOC_07_OR_RESERVE');
    assert.equal(state.rejectedRecords[3].reasonCode, 'UNAPPROVED_GAM_DOC_07_OR_RESERVE');
  });

  it('consolida repeticiones y mejoras sin crear insignias duplicadas ni mezclar usuarios', () => {
    const state = evaluateCompetencyBadgesForUser('uid-estudiante-1', {
      evidences: [
        buildValidEvidence({
          evidenceId: 'ev-1',
          score: 82,
          evaluatedAt: '2026-12-17T08:00:00.000Z',
        }),
        buildValidEvidence({
          evidenceId: 'ev-2',
          score: 96,
          sourceRef: 'sim_2_0_block_1_rubric#act-002',
          evaluatedAt: '2026-12-17T09:00:00.000Z',
        }),
        buildValidEvidence({
          evidenceId: 'ev-other-user',
          userId: 'uid-estudiante-2',
        }),
      ],
    });

    assert.equal(state.activeCompetencyBadgeCount, 1);
    assert.equal(state.activeBadges[0].supportingEvidenceId, 'ev-2');
    assert.equal(state.activeBadges[0].effectiveScore, 96);
    assert.equal(state.activeBadges[0].history.length, 2);
    assert.equal(state.rejectedRecords.some((r) => r.reasonCode === 'USER_ID_MISMATCH'), true);
  });

  it('soporta corrección y revocación autorizada conservando referenceId e historial completo', () => {
    const correctionAdj = {
      adjustmentId: 'adj-corr-1',
      userId: 'uid-estudiante-1',
      badgeId: 'badge-sim-nivel-1',
      targetEvidenceId: 'ev-comp-1',
      action: 'correction' as const,
      reason: 'Recalificación de rúbrica por comité docente',
      referenceId: 'ACTA-COMP-2026-10',
      authorizedAt: '2026-12-17T11:00:00.000Z',
      authorizedBy: 'admin@pharmatech.cl',
      evidence: {
        sourceType: 'trusted_admin_audit' as const,
        verificationId: 'cadm-1',
        verifiedAt: '2026-12-17T11:00:00.000Z',
        issuer: 'admin',
      },
      correctedScore: 95,
      correctedStatus: 'verified' as const,
      correctedPassed: true,
    };

    const afterCorrection = evaluateCompetencyBadgesForUser('uid-estudiante-1', {
      evidences: [buildValidEvidence()],
      adjustments: [correctionAdj],
    });
    assert.equal(afterCorrection.activeCompetencyBadgeCount, 1);
    assert.equal(afterCorrection.activeBadges[0].effectiveScore, 95);
    assert.equal(afterCorrection.activeBadges[0].history.length, 2);
    assert.equal(afterCorrection.activeBadges[0].history[1].referenceId, 'ACTA-COMP-2026-10');

    const state = evaluateCompetencyBadgesForUser('uid-estudiante-1', {
      evidences: [buildValidEvidence()],
      adjustments: [
        correctionAdj,
        {
          adjustmentId: 'adj-rev-1',
          userId: 'uid-estudiante-1',
          badgeId: 'badge-sim-nivel-1',
          targetEvidenceId: 'ev-comp-1',
          action: 'revocation',
          reason: 'Anulación de acta de práctica por inconsistencia administrativa',
          referenceId: 'REV-COMP-2026-99',
          authorizedAt: '2026-12-17T12:00:00.000Z',
          authorizedBy: 'admin@pharmatech.cl',
          evidence: {
            sourceType: 'trusted_admin_audit',
            verificationId: 'cadm-2',
            verifiedAt: '2026-12-17T12:00:00.000Z',
            issuer: 'admin',
          },
        },
      ],
    });

    assert.equal(state.activeCompetencyBadgeCount, 0);
    assert.equal(state.revokedBadges.length, 1);
    assert.equal(state.revokedBadges[0].lastRevocationReferenceId, 'REV-COMP-2026-99');
    assert.equal(state.revokedBadges[0].history.length, 2);
    assert.equal(state.revokedBadges[0].history[0].referenceId, 'ACTA-COMP-2026-10');
    assert.equal(state.revokedBadges[0].history[1].referenceId, 'REV-COMP-2026-99');
  });

  it('audita señales locales en UserProfile sin marcarlas jamás como insignias oficiales ni afectar trofeos o medallas', () => {
    const rawBadges = loadAllBadgesFromDataFile();
    const audited = evaluateLocalBadgeProgressSignals(rawBadges, {
      completedCases: ['caso-6-psicotropicos-ds405'],
      completedLessons: ['mod-6-legislacion-chilena'],
      averageScore: 92,
      studyMinutes: 130,
      completedStudentLessons: ['st-lesson-1-ladme', 'st-lesson-2-farmacotecnia'],
      studentExamScore: 6.2,
      simQuestionIndex: 51,
      simBestStreak: 12,
      simCurrentStreak: 6,
      simAnswersHistory: { '1': { wasCorrect: true, attemptCount: 1 } },
      masteredCardsCount: 12,
      isFeedbackSent: true,
      isRxValidatorUsed: true,
      isFaqVisited: true,
      hasHighJustification: true,
      isPdfDownloaded: true,
      hasIspCustomSheets: true,
      latestAssessmentScore: 95,
    });

    assert.equal(audited.length, 35);
    assert.ok(audited.every((b) => b.localSignalAudit.isOfficialCompetencyBadge === false));

    const badgeState = evaluateCompetencyBadgesForUser('uid-estudiante-1', {
      evidences: [buildValidEvidence()],
    });
    const trophyResult = evaluateTrophies({ attempts: [] });
    const medalState = evaluateSubjectMedalsForUser('uid-estudiante-1', { approvals: [] });

    assert.equal(badgeState.incrementsEvaluationTrophyCount, false);
    assert.equal(badgeState.affectsTrophyMilestones, false);
    assert.equal(badgeState.altersGrades, false);
    assert.equal(badgeState.grantsProfessionalAttribution, false);
    assert.equal(trophyResult.users['uid-estudiante-1']?.activeTrophyCount ?? 0, 0);
    assert.equal(medalState.activeSubjectMedalCount, 0);
  });
});
