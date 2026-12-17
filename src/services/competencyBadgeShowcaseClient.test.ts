import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  fetchCompetencyBadgeShowcaseState,
  normalizeCompetencyBadgeSnapshot,
  resolveSingleCompetencyBadgeCelebration,
  type CompetencyBadgeShowcaseViewModel,
  type TrustedNewCompetencyBadgeConfirmationEvent,
} from './competencyBadgeShowcaseClient.ts';
import { COMPETENCY_BADGE_CATALOG_PROVENANCE } from './competencyBadgeCatalog.ts';
import { COMPETENCY_BADGE_INTEGRATION_GUARD } from './competencyBadgeRules.ts';

function buildReadyViewModel(
  overrides: Partial<CompetencyBadgeShowcaseViewModel> = {}
): CompetencyBadgeShowcaseViewModel {
  return normalizeCompetencyBadgeSnapshot({
    userId: 'uid-1',
    status: {
      autoGrantEnabledInProduction: false,
      trustedCompetencySourceAvailable: true,
      authConfigured: true,
      storageEnabled: true,
      evidenceSourceEnabled: true,
      adminRouteEnabled: false,
      provenance: COMPETENCY_BADGE_CATALOG_PROVENANCE,
      integrationGuard: COMPETENCY_BADGE_INTEGRATION_GUARD,
      disabledReasons: [],
    },
    snapshot: {
      summary: {
        userId: 'uid-1',
        activeCompetencyBadgeCount: 1,
        awardedBadgeIds: ['badge-sim-nivel-1'],
        incrementsEvaluationTrophyCount: false,
        affectsTrophyMilestones: false,
        altersGrades: false,
        grantsProfessionalAttribution: false,
        updatedAt: '2026-12-17T10:00:00.000Z',
      },
      badges: [
        {
          recordId: 'uid-1__badge-sim-nivel-1',
          userId: 'uid-1',
          badgeId: 'badge-sim-nivel-1',
          title: 'Centinela Básico de Farmacia',
          competencyDomain: 'dispensacion_segura_y_5_correctos',
          conditionId: 'cond-sim-nivel-1',
          conditionVersion: 'v1.0',
          status: 'active',
          supportingEvidenceId: 'ev-1',
          supportingSourceRef: 'sim_2_0_block_1#act-1',
          supportingVerificationId: 'cbad_ver_1',
          evidenceKind: 'progressive_competency_assessment',
          evaluatedAt: '2026-12-17T10:00:00.000Z',
          effectiveScore: 92,
          passingScore: 80,
          lastReferenceId: 'ev-1',
          lastRevocationReferenceId: null,
          history: [],
          updatedAt: '2026-12-17T10:00:00.000Z',
        },
      ],
    },
    ...overrides,
  });
}

describe('Cliente de vitrina y celebración de Insignias de Competencias', () => {
  it('aísla perfiles demo y sesiones ausentes sin llamar a /api/competency-badges/me', async () => {
    const calledUrls: string[] = [];
    const mockFetch: typeof fetch = async (input) => {
      calledUrls.push(String(input));
      return new Response(
        JSON.stringify({
          autoGrantEnabledInProduction: false,
          trustedCompetencySourceAvailable: false,
          authConfigured: true,
          storageEnabled: true,
          evidenceSourceEnabled: false,
          adminRouteEnabled: false,
          provenance: COMPETENCY_BADGE_CATALOG_PROVENANCE,
          integrationGuard: COMPETENCY_BADGE_INTEGRATION_GUARD,
          disabledReasons: [],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    };

    const demoVm = await fetchCompetencyBadgeShowcaseState({
      isGoogleSession: false,
      isDemoSession: true,
      fetchImpl: mockFetch,
    });
    assert.equal(demoVm.kind, 'demo_isolated');
    assert.equal(calledUrls.includes('/api/competency-badges/me'), false);

    const anonVm = await fetchCompetencyBadgeShowcaseState({
      isGoogleSession: false,
      isDemoSession: false,
      fetchImpl: mockFetch,
    });
    assert.equal(anonVm.kind, 'unauthenticated');
    assert.equal(calledUrls.includes('/api/competency-badges/me'), false);
  });

  it('maneja estado deshabilitado en servidor y errores de red con información segura', async () => {
    const disabledFetch: typeof fetch = async () =>
      new Response(
        JSON.stringify({
          autoGrantEnabledInProduction: false,
          trustedCompetencySourceAvailable: false,
          authConfigured: true,
          storageEnabled: false,
          evidenceSourceEnabled: false,
          adminRouteEnabled: false,
          provenance: COMPETENCY_BADGE_CATALOG_PROVENANCE,
          integrationGuard: COMPETENCY_BADGE_INTEGRATION_GUARD,
          disabledReasons: ['Almacenamiento deshabilitado en entorno local'],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );

    const disabledVm = await fetchCompetencyBadgeShowcaseState({
      isGoogleSession: true,
      getIdToken: async () => 'tok-1',
      fetchImpl: disabledFetch,
    });
    assert.equal(disabledVm.kind, 'server_disabled');

    const errorFetch: typeof fetch = async () => {
      throw new Error('Network failure');
    };
    const errorVm = await fetchCompetencyBadgeShowcaseState({
      isGoogleSession: true,
      getIdToken: async () => 'tok-1',
      fetchImpl: errorFetch,
    });
    assert.equal(errorVm.kind, 'error');
    assert.ok(errorVm.errorMessage);
  });

  it('celebra únicamente una vez ante confirmación confiable nueva del servidor y respeta reducción de movimiento', () => {
    const viewModel = buildReadyViewModel();
    const validEvent: TrustedNewCompetencyBadgeConfirmationEvent = {
      sourceType: 'server_verified_competency_evidence',
      eventId: 'ev-ui-1',
      userId: 'uid-1',
      badgeId: 'badge-sim-nivel-1',
      conditionVersion: 'v1.0',
      evidenceId: 'ev-1',
      sourceRef: 'sim_2_0_block_1#act-1',
      verificationId: 'cbad_ver_1',
      confirmedAt: '2026-12-17T10:00:00.000Z',
      isNewBadgeGrant: true,
    };

    const resolved = resolveSingleCompetencyBadgeCelebration({
      viewModel,
      confirmationEvent: validEvent,
      consumedCelebrationKeys: new Set(),
      isUserReducedMotion: false,
      systemPrefersReducedMotion: false,
    });
    assert.ok(resolved);
    assert.equal(resolved.shouldAnimate, true);
    assert.equal(resolved.badge.badgeId, 'badge-sim-nivel-1');

    // Respeta preferencia de usuario y prefers-reduced-motion
    const staticResolved = resolveSingleCompetencyBadgeCelebration({
      viewModel,
      confirmationEvent: validEvent,
      consumedCelebrationKeys: new Set(),
      isUserReducedMotion: true,
      systemPrefersReducedMotion: false,
    });
    assert.ok(staticResolved);
    assert.equal(staticResolved.shouldAnimate, false);

    // Bloquea recargas (clave consumida), carga inicial, duplicados/mejoras y eventos locales
    assert.equal(
      resolveSingleCompetencyBadgeCelebration({
        viewModel,
        confirmationEvent: validEvent,
        consumedCelebrationKeys: new Set([resolved.celebrationKey]),
        isUserReducedMotion: false,
        systemPrefersReducedMotion: false,
      }),
      null
    );

    assert.equal(
      resolveSingleCompetencyBadgeCelebration({
        viewModel,
        confirmationEvent: { ...validEvent, isInitialLoad: true },
        consumedCelebrationKeys: new Set(),
        isUserReducedMotion: false,
        systemPrefersReducedMotion: false,
      }),
      null
    );

    assert.equal(
      resolveSingleCompetencyBadgeCelebration({
        viewModel,
        confirmationEvent: { ...validEvent, isDuplicateOrImprovement: true },
        consumedCelebrationKeys: new Set(),
        isUserReducedMotion: false,
        systemPrefersReducedMotion: false,
      }),
      null
    );

    assert.equal(
      resolveSingleCompetencyBadgeCelebration({
        viewModel,
        confirmationEvent: { ...validEvent, clientVerifiedOnly: true },
        consumedCelebrationKeys: new Set(),
        isUserReducedMotion: false,
        systemPrefersReducedMotion: false,
      }),
      null
    );
  });
});
