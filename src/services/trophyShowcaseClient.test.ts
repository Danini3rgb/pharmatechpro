import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ACADEMIC_REINFORCEMENT_MESSAGE,
  buildAcademicReinforcementModel,
  buildDefaultCollectionMilestones,
  detectNewlyConfirmedTrophyIds,
  fetchTrophyShowcaseState,
  readConsumedCelebrationKeys,
  readReducedMotionPreference,
  recordConsumedCelebrationKey,
  resolveSingleTrophyCelebration,
  shouldAnimateConfirmedTrophy,
  TROPHY_CELEBRATED_STORAGE_KEY,
  TROPHY_MOTION_PREF_KEY,
  writeReducedMotionPreference,
  type ShowcaseTrophyItem,
  type TrophyShowcaseViewModel,
  type TrustedNewTrophyConfirmationEvent,
} from './trophyShowcaseClient.ts';
import type { TrophyServicePublicStatus } from '../server/trophies/trophyService.ts';
import type { StoredUserTrophyRecordDoc, StoredUserTrophySnapshot } from '../server/trophies/trophyStore.ts';
import { TROPHY_INTEGRATION_GUARD } from './trophyRules.ts';

function makeStatus(overrides: Partial<TrophyServicePublicStatus> = {}): TrophyServicePublicStatus {
  return {
    autoGrantEnabledInProduction: false,
    dec01VisualCategoriesDefined: false,
    authConfigured: true,
    storageEnabled: true,
    gradingEnabled: false,
    adminRouteEnabled: false,
    integrationGuard: TROPHY_INTEGRATION_GUARD,
    disabledReasons: [],
    ...overrides,
  };
}

function makeStoredTrophy(index: number, overrides: Partial<StoredUserTrophyRecordDoc> = {}): StoredUserTrophyRecordDoc {
  return {
    userId: 'uid-real-1',
    assessmentId: `assessment-${index}`,
    assessmentTitle: `Evaluación ${index}`,
    kind: 'assessment_module',
    status: 'active',
    supportingAttemptId: `att-${index}`,
    supportingVerificationId: `srv_ver_${index}`,
    scale: 'percentage',
    effectiveScore: 90,
    passingScore: 75,
    evaluatedAt: '2026-12-15T10:00:00.000Z',
    visualCategory: null,
    visualCategoryStatus: 'unassigned_pending_dec_01',
    lastRevocationReferenceId: null,
    history: [],
    updatedAt: '2026-12-15T10:00:00.000Z',
    ...overrides,
  };
}

function createMockFetch(
  handlers: Record<string, (init?: RequestInit) => { status: number; body: unknown } | Promise<{ status: number; body: unknown }>>
): { fetchImpl: typeof fetch; calls: Array<{ url: string; headers: HeadersInit | undefined }> } {
  const calls: Array<{ url: string; headers: HeadersInit | undefined }> = [];
  const fetchImpl = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    calls.push({ url, headers: init?.headers });
    const handler = handlers[url];
    if (!handler) {
      throw new Error(`Unexpected URL: ${url}`);
    }
    const res = await handler(init);
    return {
      ok: res.status >= 200 && res.status < 300,
      status: res.status,
      json: async () => res.body,
    } as Response;
  }) as typeof fetch;

  return { fetchImpl, calls };
}

describe('trophyShowcaseClient — Vitrina autentica y estado seguro', () => {
  it('mantiene aislada la sesión demo y visitante sin consultar /api/trophies/me ni enviar UID', async () => {
    const mockDemo = createMockFetch({
      '/api/trophies/status': () => ({ status: 200, body: makeStatus() }),
    });

    const demoState = await fetchTrophyShowcaseState({
      isGoogleSession: false,
      isDemoSession: true,
      fetchImpl: mockDemo.fetchImpl,
    });

    assert.equal(demoState.kind, 'demo_isolated');
    assert.equal(demoState.activeTrophyCount, 0);
    assert.deepEqual(demoState.activeTrophies, []);
    assert.equal(mockDemo.calls.length, 1);
    assert.equal(mockDemo.calls[0].url, '/api/trophies/status');

    const anonState = await fetchTrophyShowcaseState({
      isGoogleSession: false,
      isDemoSession: false,
      fetchImpl: mockDemo.fetchImpl,
    });
    assert.equal(anonState.kind, 'unauthenticated');
    assert.equal(anonState.activeTrophyCount, 0);
  });

  it('informa disponibilidad cuando el almacenamiento en servidor está deshabilitado', async () => {
    const mock = createMockFetch({
      '/api/trophies/status': () => ({
        status: 200,
        body: makeStatus({
          storageEnabled: false,
          disabledReasons: ['Almacenamiento Firestore Admin deshabilitado en producción.'],
        }),
      }),
    });

    const state = await fetchTrophyShowcaseState({
      isGoogleSession: true,
      getIdToken: async () => 'token-valid',
      fetchImpl: mock.fetchImpl,
    });

    assert.equal(state.kind, 'server_disabled');
    assert.equal(state.activeTrophyCount, 0);
    assert.equal(state.dec01Pending, true);
    assert.equal(mock.calls.length, 1);
  });

  it('permite manejar error de red o servidor y recuperarse al reintentar', async () => {
    let attempt = 0;
    const mock = createMockFetch({
      '/api/trophies/status': () => ({ status: 200, body: makeStatus() }),
      '/api/trophies/me': () => {
        attempt += 1;
        if (attempt === 1) {
          return { status: 500, body: { message: 'Falla transitoria' } };
        }
        return { status: 200, body: { userId: 'uid-real-1', trophySummary: null } };
      },
    });

    const first = await fetchTrophyShowcaseState({
      isGoogleSession: true,
      getIdToken: async () => 'token-valid',
      fetchImpl: mock.fetchImpl,
    });
    assert.equal(first.kind, 'error');
    assert.match(first.errorMessage ?? '', /Falla transitoria/);

    const retry = await fetchTrophyShowcaseState({
      isGoogleSession: true,
      getIdToken: async () => 'token-valid',
      fetchImpl: mock.fetchImpl,
    });
    assert.equal(retry.kind, 'ready');
    assert.equal(retry.activeTrophyCount, 0);
  });

  it('envía Bearer ID token sin UID, deduplica evaluaciones, conserva DEC-01 null y separa hitos 10/20', async () => {
    const trophies = Array.from({ length: 10 }, (_, idx) => makeStoredTrophy(idx + 1));
    // Registro duplicado defensivo del mismo assessmentId: no debe inflar conteo
    trophies.push(makeStoredTrophy(1, { supportingAttemptId: 'att-1-repeat' }));

    const snapshot: StoredUserTrophySnapshot = {
      summary: {
        userId: 'uid-real-1',
        activeTrophyCount: 10,
        distinctPassedAssessmentsCount: 10,
        collectionMilestones: [
          {
            id: 'milestone_10_distinct_assessments',
            label: '10',
            threshold: 10,
            currentDistinctPassedCount: 10,
            unlocked: true,
            incrementsTrophyCount: false,
          },
          {
            id: 'milestone_20_distinct_assessments',
            label: '20',
            threshold: 20,
            currentDistinctPassedCount: 10,
            unlocked: false,
            incrementsTrophyCount: false,
          },
        ],
        visualCategoryStatus: 'unassigned_pending_dec_01',
        updatedAt: '2026-12-15T10:00:00.000Z',
      },
      trophies,
    };

    const mock = createMockFetch({
      '/api/trophies/status': () => ({ status: 200, body: makeStatus() }),
      '/api/trophies/me': () => ({
        status: 200,
        body: { userId: 'uid-real-1', trophySummary: snapshot },
      }),
    });

    const result = await fetchTrophyShowcaseState({
      isGoogleSession: true,
      getIdToken: async () => 'firebase-id-token-xyz',
      fetchImpl: mock.fetchImpl,
    });

    assert.equal(result.kind, 'ready');
    assert.equal(result.activeTrophyCount, 10);
    assert.equal(result.distinctPassedAssessmentsCount, 10);
    assert.equal(result.activeTrophies.length, 10);
    assert.equal(result.dec01Pending, true);
    assert.ok(result.activeTrophies.every((t) => t.visualCategory === null));
    assert.equal(result.milestones[0].unlocked, true);
    assert.equal(result.milestones[0].incrementsTrophyCount, false);
    assert.equal(result.milestones[1].unlocked, false);
    assert.equal(result.milestones[1].incrementsTrophyCount, false);

    const meCall = mock.calls.find((c) => c.url === '/api/trophies/me');
    assert.ok(meCall);
    assert.equal((meCall.headers as Record<string, string>).Authorization, 'Bearer firebase-id-token-xyz');
  });
});

describe('trophyShowcaseClient — Animación única y preferencia de movimiento reducido', () => {
  const sampleTrophy: ShowcaseTrophyItem = {
    assessmentId: 'shift',
    assessmentTitle: 'Check Rápido de Turno & BPD',
    evaluatedAt: '2026-12-15T10:00:00.000Z',
    supportingAttemptId: 'att-shift-1',
    supportingVerificationId: 'srv_ver_shift_1',
    scale: 'percentage',
    effectiveScore: 85,
    passingScore: 75,
    visualCategory: null,
    visualCategoryStatus: 'unassigned_pending_dec_01',
  };

  function makeReadyViewModel(trophies: readonly ShowcaseTrophyItem[] = [sampleTrophy]): TrophyShowcaseViewModel {
    return {
      kind: 'ready',
      status: makeStatus(),
      userId: 'uid-real-1',
      activeTrophyCount: trophies.length,
      distinctPassedAssessmentsCount: trophies.length,
      activeTrophies: trophies,
      revokedTrophies: [],
      milestones: buildDefaultCollectionMilestones(trophies.length),
      dec01Pending: true,
      errorMessage: null,
      infoNotice: null,
    };
  }

  function makeTrustedEvent(
    overrides: Partial<TrustedNewTrophyConfirmationEvent> = {}
  ): TrustedNewTrophyConfirmationEvent {
    return {
      sourceType: 'server_graded_attempt',
      eventId: 'evt-unlock-1',
      userId: 'uid-real-1',
      assessmentId: 'shift',
      attemptId: 'att-shift-1',
      verificationId: 'srv_ver_shift_1',
      confirmedAt: '2026-12-15T10:00:01.000Z',
      isNewTrophyGrant: true,
      ...overrides,
    };
  }

  it('dispara la celebración una sola vez ante evento confiable y bloquea recargas posteriores', () => {
    const store = new Map<string, string>();
    const fakeStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
    };

    const viewModel = makeReadyViewModel();
    const initialConsumed = readConsumedCelebrationKeys(fakeStorage);
    assert.equal(initialConsumed.size, 0);

    const first = resolveSingleTrophyCelebration({
      viewModel,
      confirmationEvent: makeTrustedEvent(),
      consumedCelebrationKeys: initialConsumed,
      isUserReducedMotion: false,
      systemPrefersReducedMotion: false,
    });

    assert.ok(first);
    assert.equal(first.shouldAnimate, true);
    assert.equal(first.trophy.assessmentId, 'shift');

    // Guardar como consumido (como ocurre al mostrarse o cerrarse sin esperar el fin)
    const afterConsumed = recordConsumedCelebrationKey(first.celebrationKey, fakeStorage);
    assert.ok(store.get(TROPHY_CELEBRATED_STORAGE_KEY)?.includes('uid-real-1::shift'));

    // Recarga o segundo evento por el mismo par (usuario, evaluación): nunca vuelve a disparar
    const afterReload = resolveSingleTrophyCelebration({
      viewModel,
      confirmationEvent: makeTrustedEvent({ eventId: 'evt-unlock-2' }),
      consumedCelebrationKeys: afterConsumed,
      isUserReducedMotion: false,
      systemPrefersReducedMotion: false,
    });
    assert.equal(afterReload, null);

    // Cierre inmediato mientras el evento está activo en memoria: desaparece al instante
    const dismissed = resolveSingleTrophyCelebration({
      viewModel,
      confirmationEvent: makeTrustedEvent(),
      consumedCelebrationKeys: initialConsumed,
      dismissedEventIds: new Set(['evt-unlock-1']),
      isUserReducedMotion: false,
      systemPrefersReducedMotion: false,
    });
    assert.equal(dismissed, null);
  });

  it('no dispara en carga inicial, duplicados, repeticiones, mejoras ni sin fuente confiable', () => {
    const viewModel = makeReadyViewModel();
    const emptyConsumed = new Set<string>();

    // Sin evento confiable (como ocurre hoy en carga/recarga real de GET /api/trophies/me)
    assert.equal(
      resolveSingleTrophyCelebration({
        viewModel,
        confirmationEvent: null,
        consumedCelebrationKeys: emptyConsumed,
        isUserReducedMotion: false,
        systemPrefersReducedMotion: false,
      }),
      null
    );

    // Carga inicial explícita
    assert.equal(
      resolveSingleTrophyCelebration({
        viewModel,
        confirmationEvent: makeTrustedEvent({ isInitialLoad: true }),
        consumedCelebrationKeys: emptyConsumed,
        isUserReducedMotion: false,
        systemPrefersReducedMotion: false,
      }),
      null
    );

    // Repetición de evaluación o mejora de nota sobre el mismo trofeo
    assert.equal(
      resolveSingleTrophyCelebration({
        viewModel,
        confirmationEvent: makeTrustedEvent({ isRepeatedAssessment: true }),
        consumedCelebrationKeys: emptyConsumed,
        isUserReducedMotion: false,
        systemPrefersReducedMotion: false,
      }),
      null
    );
    assert.equal(
      resolveSingleTrophyCelebration({
        viewModel,
        confirmationEvent: makeTrustedEvent({ isScoreUpgrade: true }),
        consumedCelebrationKeys: emptyConsumed,
        isUserReducedMotion: false,
        systemPrefersReducedMotion: false,
      }),
      null
    );

    // Bandera afirmada solo por cliente o evidencia no coincidente
    assert.equal(
      resolveSingleTrophyCelebration({
        viewModel,
        confirmationEvent: makeTrustedEvent({ clientVerifiedOnly: true }),
        consumedCelebrationKeys: emptyConsumed,
        isUserReducedMotion: false,
        systemPrefersReducedMotion: false,
      }),
      null
    );
    assert.equal(
      resolveSingleTrophyCelebration({
        viewModel,
        confirmationEvent: makeTrustedEvent({ verificationId: 'srv_ver_other' }),
        consumedCelebrationKeys: emptyConsumed,
        isUserReducedMotion: false,
        systemPrefersReducedMotion: false,
      }),
      null
    );
    assert.equal(
      resolveSingleTrophyCelebration({
        viewModel,
        confirmationEvent: makeTrustedEvent({ userId: 'uid-other' }),
        consumedCelebrationKeys: emptyConsumed,
        isUserReducedMotion: false,
        systemPrefersReducedMotion: false,
      }),
      null
    );
  });

  it('respeta prefers-reduced-motion e interruptor desactivado mostrando texto e ilustración sin movimiento', () => {
    const viewModel = makeReadyViewModel();
    const emptyConsumed = new Set<string>();

    const withSystemReduced = resolveSingleTrophyCelebration({
      viewModel,
      confirmationEvent: makeTrustedEvent(),
      consumedCelebrationKeys: emptyConsumed,
      isUserReducedMotion: false,
      systemPrefersReducedMotion: true,
    });
    assert.ok(withSystemReduced);
    assert.equal(withSystemReduced.shouldAnimate, false);

    const withToggleDisabled = resolveSingleTrophyCelebration({
      viewModel,
      confirmationEvent: makeTrustedEvent(),
      consumedCelebrationKeys: emptyConsumed,
      isUserReducedMotion: true,
      systemPrefersReducedMotion: false,
    });
    assert.ok(withToggleDisabled);
    assert.equal(withToggleDisabled.shouldAnimate, false);

    // Compatibilidad de helpers previos de detección
    assert.deepEqual(detectNewlyConfirmedTrophyIds([], [sampleTrophy], true), []);
    const t2: ShowcaseTrophyItem = { ...sampleTrophy, assessmentId: 'cert', assessmentTitle: 'Simulacro Integral' };
    assert.deepEqual(detectNewlyConfirmedTrophyIds([sampleTrophy], [sampleTrophy, t2], false), ['cert']);
    assert.equal(
      shouldAnimateConfirmedTrophy({
        isUserReducedMotion: true,
        systemPrefersReducedMotion: false,
        newlyConfirmedAssessmentIds: ['cert'],
      }),
      false
    );
  });

  it('persiste y lee la preferencia de movimiento reducido del usuario', () => {
    const store = new Map<string, string>();
    const fakeStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
    };

    assert.equal(readReducedMotionPreference(fakeStorage), false);
    writeReducedMotionPreference(true, fakeStorage);
    assert.equal(store.get(TROPHY_MOTION_PREF_KEY), 'true');
    assert.equal(readReducedMotionPreference(fakeStorage), true);
  });
});

describe('trophyShowcaseClient — Panel de refuerzo académico', () => {
  it('muestra refuerzo con mensaje exacto solo tras evaluación terminada y reprobada en los 3 módulos', () => {
    const hubFail = buildAcademicReinforcementModel({
      sourceModule: 'AssessmentsHub',
      assessmentTitle: 'Check Rápido',
      isFinished: true,
      score: 74,
    });
    assert.equal(hubFail.shouldShow, true);
    assert.equal(hubFail.message, ACADEMIC_REINFORCEMENT_MESSAGE);
    assert.equal(hubFail.grantsTrophy, false);
    assert.equal(hubFail.savesFailureRecognition, false);

    const hubPass = buildAcademicReinforcementModel({
      sourceModule: 'AssessmentsHub',
      assessmentTitle: 'Check Rápido',
      isFinished: true,
      score: 75,
    });
    assert.equal(hubPass.shouldShow, false);

    const hubInProgress = buildAcademicReinforcementModel({
      sourceModule: 'AssessmentsHub',
      assessmentTitle: 'Check Rápido',
      isFinished: false,
      score: 20,
    });
    assert.equal(hubInProgress.shouldShow, false);

    const degreeFail = buildAcademicReinforcementModel({
      sourceModule: 'StudentAcademy',
      assessmentTitle: 'Simulacro de Examen de Grado',
      isFinished: true,
      score: 3.9,
    });
    assert.equal(degreeFail.shouldShow, true);
    assert.equal(degreeFail.message, ACADEMIC_REINFORCEMENT_MESSAGE);

    const degreePass = buildAcademicReinforcementModel({
      sourceModule: 'StudentAcademy',
      assessmentTitle: 'Simulacro de Examen de Grado',
      isFinished: true,
      score: 4.0,
    });
    assert.equal(degreePass.shouldShow, false);

    const caseFail = buildAcademicReinforcementModel({
      sourceModule: 'CasesSimulator',
      assessmentTitle: 'Caso 1',
      isFinished: true,
      score: 69,
    });
    assert.equal(caseFail.shouldShow, true);

    const casePass = buildAcademicReinforcementModel({
      sourceModule: 'CasesSimulator',
      assessmentTitle: 'Caso 1',
      isFinished: true,
      score: 70,
    });
    assert.equal(casePass.shouldShow, false);
  });
});
