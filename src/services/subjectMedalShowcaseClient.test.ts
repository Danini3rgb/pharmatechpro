import test from 'node:test';
import assert from 'node:assert/strict';
import { SUBJECT_MEDAL_INTEGRATION_GUARD } from './subjectMedalRules.ts';
import {
  buildSubjectMedalCelebrationKey,
  fetchSubjectMedalShowcaseState,
  normalizeSubjectMedalSnapshot,
  resolveSingleSubjectMedalCelebration,
  type SubjectMedalShowcaseViewModel,
  type TrustedNewSubjectMedalConfirmationEvent,
} from './subjectMedalShowcaseClient.ts';

function makeReadyViewModel(userId = 'uid-u1'): SubjectMedalShowcaseViewModel {
  return normalizeSubjectMedalSnapshot({
    userId,
    status: {
      autoGrantEnabledInProduction: false,
      trustedSubjectApprovalSourceAvailable: false,
      authConfigured: true,
      storageEnabled: true,
      approvalSourceEnabled: false,
      adminRouteEnabled: false,
      integrationGuard: SUBJECT_MEDAL_INTEGRATION_GUARD,
      disabledReasons: [],
    },
    snapshot: {
      summary: {
        userId,
        activeSubjectMedalCount: 1,
        approvedSubjectIds: ['FAR-101'],
        incrementsEvaluationTrophyCount: false,
        affectsTrophyMilestones: false,
        updatedAt: '2026-12-15T12:00:00.000Z',
      },
      medals: [
        {
          medalId: `medal_${userId}_FAR-101`,
          userId,
          subjectId: 'FAR-101',
          courseLessonId: 'st-lesson-1-ladme',
          subjectCode: 'FAR-101',
          subjectTitle: 'Farmacocinética Básica: Procesos LADME y Efecto de Primer Paso',
          status: 'approved',
          supportingApprovalReferenceId: 'ACTA-FAR-1',
          supportingVerificationId: 'subj_ver_123',
          evaluatedAt: '2026-12-15T10:00:00.000Z',
          effectiveScore: 88,
          passingScore: 70,
          lastReferenceId: 'ACTA-FAR-1',
          lastRevocationReferenceId: null,
          history: [],
          updatedAt: '2026-12-15T12:00:00.000Z',
        },
      ],
    },
  });
}

function makeConfirmationEvent(
  overrides: Partial<TrustedNewSubjectMedalConfirmationEvent> = {}
): TrustedNewSubjectMedalConfirmationEvent {
  return {
    sourceType: 'server_verified_subject_approval',
    eventId: 'ev_subj_ver_123',
    userId: 'uid-u1',
    subjectId: 'FAR-101',
    approvalReferenceId: 'ACTA-FAR-1',
    verificationId: 'subj_ver_123',
    confirmedAt: '2026-12-15T10:00:00.000Z',
    isNewMedalGrant: true,
    ...overrides,
  };
}

test('aisla perfiles demo e invitados sin consultar /api/subject-medals/me', async () => {
  const requestedUrls: string[] = [];
  const fakeFetch: typeof fetch = async (input) => {
    requestedUrls.push(String(input));
    return new Response(
      JSON.stringify({
        autoGrantEnabledInProduction: false,
        trustedSubjectApprovalSourceAvailable: false,
        authConfigured: true,
        storageEnabled: true,
        approvalSourceEnabled: false,
        adminRouteEnabled: false,
        integrationGuard: SUBJECT_MEDAL_INTEGRATION_GUARD,
        disabledReasons: [],
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  };

  const demoState = await fetchSubjectMedalShowcaseState({
    isGoogleSession: false,
    isDemoSession: true,
    fetchImpl: fakeFetch,
  });

  assert.equal(demoState.kind, 'demo_isolated');
  assert.equal(demoState.activeSubjectMedalCount, 0);
  assert.deepEqual(requestedUrls, ['/api/subject-medals/status']);
});

test('maneja estado deshabilitado del servidor y errores con reintento limpio', async () => {
  const disabledFetch: typeof fetch = async () =>
    new Response(
      JSON.stringify({
        autoGrantEnabledInProduction: false,
        trustedSubjectApprovalSourceAvailable: false,
        authConfigured: true,
        storageEnabled: false,
        approvalSourceEnabled: false,
        adminRouteEnabled: false,
        integrationGuard: SUBJECT_MEDAL_INTEGRATION_GUARD,
        disabledReasons: ['Almacenamiento de servidor no configurado.'],
      }),
      { status: 200 }
    );

  const disabledState = await fetchSubjectMedalShowcaseState({
    isGoogleSession: true,
    getIdToken: async () => 'tok-u1',
    fetchImpl: disabledFetch,
  });
  assert.equal(disabledState.kind, 'server_disabled');
  assert.equal(disabledState.activeSubjectMedalCount, 0);

  const failingFetch: typeof fetch = async () => new Response('fail', { status: 500 });
  const errorState = await fetchSubjectMedalShowcaseState({
    isGoogleSession: true,
    getIdToken: async () => 'tok-u1',
    fetchImpl: failingFetch,
  });
  assert.equal(errorState.kind, 'error');
  assert.ok(errorState.errorMessage);
});

test('no celebra en carga inicial, recarga, reintento ni datos locales; respeta animación reducida', () => {
  const viewModel = makeReadyViewModel('uid-u1');
  const key = buildSubjectMedalCelebrationKey('uid-u1', 'FAR-101');

  assert.equal(
    resolveSingleSubjectMedalCelebration({
      viewModel,
      confirmationEvent: null,
      consumedCelebrationKeys: new Set(),
      isUserReducedMotion: false,
      systemPrefersReducedMotion: false,
    }),
    null
  );

  assert.equal(
    resolveSingleSubjectMedalCelebration({
      viewModel,
      confirmationEvent: makeConfirmationEvent({ isInitialLoad: true }),
      consumedCelebrationKeys: new Set(),
      isUserReducedMotion: false,
      systemPrefersReducedMotion: false,
    }),
    null
  );

  assert.equal(
    resolveSingleSubjectMedalCelebration({
      viewModel,
      confirmationEvent: makeConfirmationEvent({ isRetryOrUpgrade: true }),
      consumedCelebrationKeys: new Set(),
      isUserReducedMotion: false,
      systemPrefersReducedMotion: false,
    }),
    null
  );

  assert.equal(
    resolveSingleSubjectMedalCelebration({
      viewModel,
      confirmationEvent: makeConfirmationEvent({ clientVerifiedOnly: true }),
      consumedCelebrationKeys: new Set(),
      isUserReducedMotion: false,
      systemPrefersReducedMotion: false,
    }),
    null
  );

  assert.equal(
    resolveSingleSubjectMedalCelebration({
      viewModel,
      confirmationEvent: makeConfirmationEvent(),
      consumedCelebrationKeys: new Set([key]),
      isUserReducedMotion: false,
      systemPrefersReducedMotion: false,
    }),
    null
  );

  const reducedCelebration = resolveSingleSubjectMedalCelebration({
    viewModel,
    confirmationEvent: makeConfirmationEvent(),
    consumedCelebrationKeys: new Set(),
    isUserReducedMotion: true,
    systemPrefersReducedMotion: false,
  });
  assert.ok(reducedCelebration);
  assert.equal(reducedCelebration.shouldAnimate, false);

  const animatedCelebration = resolveSingleSubjectMedalCelebration({
    viewModel,
    confirmationEvent: makeConfirmationEvent(),
    consumedCelebrationKeys: new Set(),
    isUserReducedMotion: false,
    systemPrefersReducedMotion: false,
  });
  assert.ok(animatedCelebration);
  assert.equal(animatedCelebration.shouldAnimate, true);
});
