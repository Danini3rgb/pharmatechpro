import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import path from 'path';
import http from 'http';
import express from 'express';
import type { AssessmentCatalogEntry } from '../../types/trophies.ts';
import { PHARMATECH_ASSESSMENT_CATALOG } from '../../services/trophyCatalog.ts';
import { getFirebaseAdminConfigStatus } from './firebaseAdminApp.ts';
import {
  FirebaseAdminTokenVerifier,
  TokenVerificationError,
} from './firebaseAuthVerifier.ts';
import type {
  AuthenticatedTrophyPrincipal,
  FirebaseTokenVerifier,
} from './firebaseAuthVerifier.ts';
import {
  DisabledProductionGrader,
  ServerKeySetGrader,
} from './serverGradingAdapter.ts';
import type { ServerAnswerKeyDefinition } from './serverGradingAdapter.ts';
import {
  createProductionTrophyStore,
  InMemoryTrophyStore,
} from './trophyStore.ts';
import {
  createDefaultProductionTrophyService,
  TrophyServerService,
} from './trophyService.ts';
import { createTrophyRouter } from './trophyRouter.ts';

class TestTokenVerifier implements FirebaseTokenVerifier {
  private readonly principalsByToken: Readonly<Record<string, AuthenticatedTrophyPrincipal | 'expired'>>;

  constructor(principalsByToken: Readonly<Record<string, AuthenticatedTrophyPrincipal | 'expired'>>) {
    this.principalsByToken = principalsByToken;
  }

  isConfigured(): boolean {
    return true;
  }

  async verifyBearerToken(authorizationHeader: string | undefined): Promise<AuthenticatedTrophyPrincipal> {
    if (!authorizationHeader || !authorizationHeader.startsWith('Bearer ')) {
      throw new TokenVerificationError('MISSING_BEARER_TOKEN', 401, 'Falta token Bearer.');
    }
    const token = authorizationHeader.slice('Bearer '.length).trim();
    const match = this.principalsByToken[token];
    if (!match || match === 'expired') {
      throw new TokenVerificationError('INVALID_OR_EXPIRED_TOKEN', 401, 'Token inválido o vencido.');
    }
    return match;
  }
}

function buildTestHarness(options?: {
  catalog?: readonly AssessmentCatalogEntry[];
  keySets?: readonly ServerAnswerKeyDefinition[];
  autoGrantEnabled?: boolean;
  adminRouteEnabled?: boolean;
}) {
  const catalog = options?.catalog ?? PHARMATECH_ASSESSMENT_CATALOG;
  const defaultKeySets: readonly ServerAnswerKeyDefinition[] = options?.keySets ?? [
    {
      assessmentId: 'shift',
      catalogVersion: 'test-v1',
      answerKeyByQuestionId: { q1: 1, q2: 2, q3: 0, q4: 3 },
      optionCountByQuestionId: { q1: 4, q2: 4, q3: 4, q4: 4 },
    },
    {
      assessmentId: 'cert',
      catalogVersion: 'test-v1',
      answerKeyByQuestionId: { q1: 0, q2: 1, q3: 2, q4: 3 },
    },
    {
      assessmentId: 'student-degree-exam',
      catalogVersion: 'test-v1',
      answerKeyByQuestionId: {
        d1: 0, d2: 1, d3: 2, d4: 3, d5: 0,
        d6: 1, d7: 2, d8: 3, d9: 0, d10: 1,
      },
    },
  ];

  const tokenVerifier = new TestTokenVerifier({
    'token-alice': {
      uid: 'user-alice',
      email: 'alice@example.com',
      emailVerified: true,
      isVerifiedAdmin: false,
    },
    'token-bob': {
      uid: 'user-bob',
      email: 'bob@example.com',
      emailVerified: true,
      isVerifiedAdmin: false,
    },
    'token-admin-unverified': {
      uid: 'user-admin-spoof',
      email: 'dgonzalezcampos03@gmail.com',
      emailVerified: false,
      isVerifiedAdmin: false,
    },
    'token-admin-verified': {
      uid: 'user-admin-real',
      email: 'dgonzalezcampos03@gmail.com',
      emailVerified: true,
      isVerifiedAdmin: true,
    },
    'token-expired': 'expired',
  });

  const store = new InMemoryTrophyStore({
    nowFn: () => '2026-12-15T12:00:00.000Z',
  });

  const grader = new ServerKeySetGrader({
    catalog,
    keySets: defaultKeySets,
    nowFn: () => '2026-12-15T12:00:00.000Z',
  });

  const service = new TrophyServerService({
    tokenVerifier,
    store,
    grader,
    config: {
      autoGrantEnabled: options?.autoGrantEnabled ?? true,
      adminRouteEnabled: options?.adminRouteEnabled ?? true,
      catalog,
      nowFn: () => '2026-12-15T12:05:00.000Z',
    },
  });

  return { service, store, grader, tokenVerifier };
}

async function withHttpServer<T>(
  service: TrophyServerService,
  fn: (baseUrl: string) => Promise<T>
): Promise<T> {
  const app = express();
  app.use(express.json());
  app.use('/api/trophies', createTrophyRouter(service));

  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  if (!address || typeof address === 'string') {
    server.close();
    throw new Error('No se pudo obtener puerto efímero de prueba.');
  }
  const baseUrl = `http://127.0.0.1:${address.port}`;
  try {
    return await fn(baseUrl);
  } finally {
    await new Promise<void>((resolve, reject) => server.close((err) => (err ? reject(err) : resolve())));
  }
}

describe('Trofeos: Capa segura en servidor y fronteras de seguridad', () => {
  it('mantiene deshabilitada por defecto la concesión automática, el almacenamiento IAM y el calificador de bancos públicos', async () => {
    const prodService = createDefaultProductionTrophyService({});
    const status = prodService.getStatus();

    assert.equal(status.autoGrantEnabledInProduction, false);
    assert.equal(status.dec01VisualCategoriesDefined, false);
    assert.equal(status.storageEnabled, false);
    assert.equal(status.gradingEnabled, false);
    assert.equal(status.adminRouteEnabled, false);

    // Aunque falte confirmación IAM o esté con valores de plantilla, storage queda deshabilitado
    const missingIam = getFirebaseAdminConfigStatus({
      FIREBASE_PROJECT_ID: 'ringed-yeti-c6tvw',
      TROPHY_SERVER_STORAGE_ENABLED: 'true',
      TROPHY_FIREBASE_IAM_CONFIRMED: 'false',
    });
    assert.equal(missingIam.storageEnabled, false);

    const remixPlaceholder = getFirebaseAdminConfigStatus({
      FIREBASE_PROJECT_ID: 'remixed-project-id',
      TROPHY_SERVER_STORAGE_ENABLED: 'true',
      TROPHY_FIREBASE_IAM_CONFIRMED: 'true',
    });
    assert.equal(remixPlaceholder.configured, false);
    assert.equal(remixPlaceholder.storageEnabled, false);

    const disabledStore = createProductionTrophyStore({});
    assert.equal(disabledStore.isEnabled(), false);

    const disabledGrader = new DisabledProductionGrader();
    assert.equal(disabledGrader.isEnabled(), false);
  });

  it('rechaza tokens ausentes, inválidos o vencidos y no expone el token en errores', async () => {
    const { service } = buildTestHarness();

    await withHttpServer(service, async (baseUrl) => {
      const noHeader = await fetch(`${baseUrl}/api/trophies/attempts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assessmentId: 'shift', attemptId: 'a1', catalogVersion: 'test-v1', answers: {} }),
      });
      assert.equal(noHeader.status, 401);

      const secretToken = 'secret.jwt.token-expired-xyz';
      const badToken = await fetch(`${baseUrl}/api/trophies/attempts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${secretToken}`,
        },
        body: JSON.stringify({ assessmentId: 'shift', attemptId: 'a1', catalogVersion: 'test-v1', answers: {} }),
      });
      assert.equal(badToken.status, 401);
      const badText = await badToken.text();
      assert.equal(badText.includes(secretToken), false);

      // Verificador Admin SDK sin configuración falla cerrado
      const unconfiguredAdminVerifier = new FirebaseAdminTokenVerifier({ auth: null });
      assert.equal(unconfiguredAdminVerifier.isConfigured(), false);
      await assert.rejects(
        () => unconfiguredAdminVerifier.verifyBearerToken(`Bearer ${secretToken}`),
        (err: unknown) => err instanceof TokenVerificationError && err.code === 'AUTH_NOT_CONFIGURED' && err.httpStatus === 503
      );
    });
  });

  it('rechaza suplantación de userId y cualquier nota, categoría o evidencia enviada por el cliente', async () => {
    const { service } = buildTestHarness();

    const forbiddenPayloads = [
      { userId: 'user-bob', assessmentId: 'shift', attemptId: 'att-1', catalogVersion: 'test-v1', answers: {} },
      { score: 100, assessmentId: 'shift', attemptId: 'att-2', catalogVersion: 'test-v1', answers: {} },
      { grade: 7.0, assessmentId: 'student-degree-exam', attemptId: 'att-3', catalogVersion: 'test-v1', answers: {} },
      { visualCategory: 'oro', assessmentId: 'shift', attemptId: 'att-4', catalogVersion: 'test-v1', answers: {} },
      { sourceType: 'server_graded_attempt', assessmentId: 'shift', attemptId: 'att-5', catalogVersion: 'test-v1', answers: {} },
      { issuer: 'self-signed', assessmentId: 'shift', attemptId: 'att-6', catalogVersion: 'test-v1', answers: {} },
      { verified: true, assessmentId: 'shift', attemptId: 'att-7', catalogVersion: 'test-v1', answers: {} },
    ];

    for (const payload of forbiddenPayloads) {
      const res = await service.submitAttempt({
        authorizationHeader: 'Bearer token-alice',
        rawBody: payload,
      });
      assert.equal(res.status, 400);
      assert.equal((res.body as { error: string }).error, 'FORBIDDEN_CLIENT_TRUST_FIELDS');
    }

    // Producción desactivada también rechaza intentos tras autenticar y validar payload limpio
    const prodWithMockAuth = new TrophyServerService({
      tokenVerifier: new TestTokenVerifier({
        'token-alice': { uid: 'user-alice', email: 'alice@example.com', emailVerified: true, isVerifiedAdmin: false },
      }),
      store: createProductionTrophyStore({}),
      grader: new DisabledProductionGrader(),
      config: { autoGrantEnabled: false, adminRouteEnabled: false },
    });

    const prodRes = await prodWithMockAuth.submitAttempt({
      authorizationHeader: 'Bearer token-alice',
      rawBody: { assessmentId: 'shift', attemptId: 'att-prod', catalogVersion: 'test-v1', answers: { q1: 1 } },
    });
    assert.equal(prodRes.status, 503);
    assert.equal((prodRes.body as { error: string }).error, 'AUTO_GRANT_DISABLED');
  });

  it('rechaza evaluaciones desconocidas o versiones no soportadas y aplica umbrales reales en porcentaje y nota 1.0..7.0', async () => {
    const { service } = buildTestHarness();

    const unknownRes = await service.submitAttempt({
      authorizationHeader: 'Bearer token-alice',
      rawBody: { assessmentId: 'mod-1', attemptId: 'att-1', catalogVersion: 'test-v1', answers: {} },
    });
    assert.equal(unknownRes.status, 400);
    assert.equal((unknownRes.body as { error: string }).error, 'UNKNOWN_ASSESSMENT_ID');

    const badVersionRes = await service.submitAttempt({
      authorizationHeader: 'Bearer token-alice',
      rawBody: { assessmentId: 'shift', attemptId: 'att-1', catalogVersion: 'unknown-ver', answers: {} },
    });
    assert.equal(badVersionRes.status, 400);
    assert.equal((badVersionRes.body as { error: string }).error, 'UNSUPPORTED_ASSESSMENT_VERSION');

    // Opción fuera de rango (99 cuando maxOpts=4) -> 400 INVALID_ANSWERS_PAYLOAD
    const outOfRangeOption = await service.submitAttempt({
      authorizationHeader: 'Bearer token-alice',
      rawBody: {
        assessmentId: 'shift',
        attemptId: 'att-bad-opt',
        catalogVersion: 'test-v1',
        answers: { q1: 1, q2: 2, q3: 99, q4: 99 },
      },
    });
    assert.equal(outOfRangeOption.status, 400);

    // 2 de 4 = 50% (< 75%) -> no aprueba
    const failShift = await service.submitAttempt({
      authorizationHeader: 'Bearer token-alice',
      rawBody: {
        assessmentId: 'shift',
        attemptId: 'att-fail',
        catalogVersion: 'test-v1',
        answers: { q1: 1, q2: 2, q3: 1, q4: 0 },
      },
    });
    assert.equal(failShift.status, 201);
    assert.equal((failShift.body as { grading: { passed: boolean; score: number } }).grading.score, 50);
    assert.equal((failShift.body as { grading: { passed: boolean } }).grading.passed, false);
    assert.equal((failShift.body as { trophyState: { activeTrophyCount: number } }).trophyState.activeTrophyCount, 0);

    // 3 de 4 = 75% (>= 75%) -> aprueba shift
    const passShift = await service.submitAttempt({
      authorizationHeader: 'Bearer token-alice',
      rawBody: {
        assessmentId: 'shift',
        attemptId: 'att-pass',
        catalogVersion: 'test-v1',
        answers: { q1: 1, q2: 2, q3: 0, q4: 0 },
      },
    });
    assert.equal(passShift.status, 201);
    assert.equal((passShift.body as { grading: { score: number; passed: boolean } }).grading.score, 75);
    assert.equal((passShift.body as { grading: { passed: boolean } }).grading.passed, true);
    assert.equal((passShift.body as { trophyState: { activeTrophyCount: number } }).trophyState.activeTrophyCount, 1);

    // Examen de grado: 6/10 -> nota 4.0 (>= 4.0) aprueba; 5/10 -> 3.5 reprueba
    const failDegree = await service.submitAttempt({
      authorizationHeader: 'Bearer token-bob',
      rawBody: {
        assessmentId: 'student-degree-exam',
        attemptId: 'deg-fail',
        catalogVersion: 'test-v1',
        answers: { d1: 0, d2: 1, d3: 2, d4: 3, d5: 0 },
      },
    });
    assert.equal((failDegree.body as { grading: { score: number; passed: boolean } }).grading.score, 3.5);
    assert.equal((failDegree.body as { grading: { passed: boolean } }).grading.passed, false);

    const passDegree = await service.submitAttempt({
      authorizationHeader: 'Bearer token-bob',
      rawBody: {
        assessmentId: 'student-degree-exam',
        attemptId: 'deg-pass',
        catalogVersion: 'test-v1',
        answers: { d1: 0, d2: 1, d3: 2, d4: 3, d5: 0, d6: 1 },
      },
    });
    assert.equal((passDegree.body as { grading: { score: number; passed: boolean } }).grading.score, 4.0);
    assert.equal((passDegree.body as { grading: { passed: boolean } }).grading.passed, true);
    assert.equal((passDegree.body as { trophyState: { activeTrophyCount: number } }).trophyState.activeTrophyCount, 1);
  });

  it('maneja repetición idempotente, conflicto del mismo attemptId, concurrencia por usuario y aislamiento entre usuarios', async () => {
    const { service } = buildTestHarness();

    await withHttpServer(service, async (baseUrl) => {
      const sameAttemptPayload = {
        assessmentId: 'shift',
        attemptId: 'att-concurrent',
        catalogVersion: 'test-v1',
        answers: { q1: 1, q2: 2, q3: 0, q4: 3 },
      };

      // Dos solicitudes concurrentes con el mismo (userId, assessmentId, attemptId)
      const [r1, r2] = await Promise.all([
        fetch(`${baseUrl}/api/trophies/attempts`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer token-alice' },
          body: JSON.stringify(sameAttemptPayload),
        }),
        fetch(`${baseUrl}/api/trophies/attempts`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer token-alice' },
          body: JSON.stringify(sameAttemptPayload),
        }),
      ]);

      const statuses = [r1.status, r2.status].sort((a, b) => a - b);
      assert.deepEqual(statuses, [200, 201]);

      // Mismo attemptId con respuestas distintas -> conflicto 409
      const conflictRes = await fetch(`${baseUrl}/api/trophies/attempts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer token-alice' },
        body: JSON.stringify({
          ...sameAttemptPayload,
          answers: { q1: 0, q2: 0, q3: 0, q4: 0 },
        }),
      });
      assert.equal(conflictRes.status, 409);

      // Dos evaluaciones distintas en paralelo para Alice + aislamiento de Bob
      const [certRes, bobMeRes] = await Promise.all([
        fetch(`${baseUrl}/api/trophies/attempts`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer token-alice' },
          body: JSON.stringify({
            assessmentId: 'cert',
            attemptId: 'cert-1',
            catalogVersion: 'test-v1',
            answers: { q1: 0, q2: 1, q3: 2, q4: 3 },
          }),
        }),
        fetch(`${baseUrl}/api/trophies/me`, {
          headers: { Authorization: 'Bearer token-bob' },
        }),
      ]);

      assert.equal(certRes.status, 201);
      const certBody = (await certRes.json()) as { trophyState: { activeTrophyCount: number } };
      assert.equal(certBody.trophyState.activeTrophyCount, 2);

      assert.equal(bobMeRes.status, 200);
      const bobBody = (await bobMeRes.json()) as { userId: string; trophySummary: unknown };
      assert.equal(bobBody.userId, 'user-bob');
      assert.equal(bobBody.trophySummary, null);
    });
  });

  it('exige autorización verificada en servidor para revocar y rechaza roles enviados por el cliente', async () => {
    const { service } = buildTestHarness();

    await service.submitAttempt({
      authorizationHeader: 'Bearer token-alice',
      rawBody: {
        assessmentId: 'shift',
        attemptId: 'att-to-revoke',
        catalogVersion: 'test-v1',
        answers: { q1: 1, q2: 2, q3: 0, q4: 3 },
      },
    });

    // Cliente común intentando suplantar rol en el body -> 400
    const spoofBodyRes = await service.applyAdjustment({
      authorizationHeader: 'Bearer token-alice',
      rawBody: {
        role: 'admin',
        adjustmentId: 'adj-1',
        userId: 'user-alice',
        assessmentId: 'shift',
        targetAttemptId: 'att-to-revoke',
        action: 'revocation',
        reason: 'Intento no autorizado',
        referenceId: 'FAKE-1',
      },
    });
    assert.equal(spoofBodyRes.status, 400);

    // Usuario no admin -> 403
    const nonAdminRes = await service.applyAdjustment({
      authorizationHeader: 'Bearer token-alice',
      rawBody: {
        adjustmentId: 'adj-1',
        userId: 'user-alice',
        assessmentId: 'shift',
        targetAttemptId: 'att-to-revoke',
        action: 'revocation',
        reason: 'Intento no autorizado',
        referenceId: 'FAKE-2',
      },
    });
    assert.equal(nonAdminRes.status, 403);

    // Admin con email no verificado -> 403
    const unverifiedEmailAdmin = await service.applyAdjustment({
      authorizationHeader: 'Bearer token-admin-unverified',
      rawBody: {
        adjustmentId: 'adj-1',
        userId: 'user-alice',
        assessmentId: 'shift',
        targetAttemptId: 'att-to-revoke',
        action: 'revocation',
        reason: 'Email no verificado',
        referenceId: 'FAKE-3',
      },
    });
    assert.equal(unverifiedEmailAdmin.status, 403);

    // Admin verificado en servidor -> 201 y reduce el conteo de 1 a 0
    const authorizedRevocation = await service.applyAdjustment({
      authorizationHeader: 'Bearer token-admin-verified',
      rawBody: {
        adjustmentId: 'adj-valid-1',
        userId: 'user-alice',
        assessmentId: 'shift',
        targetAttemptId: 'att-to-revoke',
        action: 'revocation',
        reason: 'Auditoría académica confirmada',
        referenceId: 'ACTA-2026-099',
      },
    });
    assert.equal(authorizedRevocation.status, 201);
    const revBody = authorizedRevocation.body as {
      trophyState: {
        activeTrophyCount: number;
        revokedTrophies: Array<{ lastRevocationReferenceId: string }>;
      };
    };
    assert.equal(revBody.trophyState.activeTrophyCount, 0);
    assert.equal(revBody.trophyState.revokedTrophies[0].lastRevocationReferenceId, 'ACTA-2026-099');
  });

  it('deriva los hitos de 10 y 20 evaluaciones únicas sin incrementar el conteo de trofeos en almacenamiento', async () => {
    const extendedCatalog: AssessmentCatalogEntry[] = [];
    const keySets: ServerAnswerKeyDefinition[] = [];
    for (let i = 1; i <= 20; i++) {
      const id = `srv-eval-${i}`;
      extendedCatalog.push({
        assessmentId: id,
        title: `Evaluación ${i}`,
        kind: 'assessment_module',
        sourceModule: 'AssessmentsHub',
        scale: 'percentage',
        minScore: 0,
        maxScore: 100,
        passingScore: 75,
      });
      keySets.push({
        assessmentId: id,
        catalogVersion: 'v1',
        answerKeyByQuestionId: { q1: 0, q2: 1 },
      });
    }

    const { service } = buildTestHarness({ catalog: extendedCatalog, keySets });

    for (let i = 1; i <= 10; i++) {
      await service.submitAttempt({
        authorizationHeader: 'Bearer token-alice',
        rawBody: {
          assessmentId: `srv-eval-${i}`,
          attemptId: `att-${i}`,
          catalogVersion: 'v1',
          answers: { q1: 0, q2: 1 },
        },
      });
    }

    const at10 = await service.getMyTrophies({ authorizationHeader: 'Bearer token-alice' });
    const summary10 = (at10.body as { trophySummary: { summary: { activeTrophyCount: number; collectionMilestones: Array<{ threshold: number; unlocked: boolean; incrementsTrophyCount: boolean }> } } }).trophySummary.summary;
    assert.equal(summary10.activeTrophyCount, 10);
    assert.equal(summary10.collectionMilestones[0].unlocked, true);
    assert.equal(summary10.collectionMilestones[0].incrementsTrophyCount, false);
    assert.equal(summary10.collectionMilestones[1].unlocked, false);

    for (let i = 11; i <= 20; i++) {
      await service.submitAttempt({
        authorizationHeader: 'Bearer token-alice',
        rawBody: {
          assessmentId: `srv-eval-${i}`,
          attemptId: `att-${i}`,
          catalogVersion: 'v1',
          answers: { q1: 0, q2: 1 },
        },
      });
    }

    const at20 = await service.getMyTrophies({ authorizationHeader: 'Bearer token-alice' });
    const summary20 = (at20.body as { trophySummary: { summary: { activeTrophyCount: number; collectionMilestones: Array<{ unlocked: boolean }> } } }).trophySummary.summary;
    assert.equal(summary20.activeTrophyCount, 20);
    assert.equal(summary20.collectionMilestones[0].unlocked, true);
    assert.equal(summary20.collectionMilestones[1].unlocked, true);

    // Revocar la evaluación 20 regresa a 19 y bloquea nuevamente el hito de 20
    const rev = await service.applyAdjustment({
      authorizationHeader: 'Bearer token-admin-verified',
      rawBody: {
        adjustmentId: 'adj-drop-20',
        userId: 'user-alice',
        assessmentId: 'srv-eval-20',
        targetAttemptId: 'att-20',
        action: 'revocation',
        reason: 'Revisión de auditoría',
        referenceId: 'ACTA-20-TO-19',
      },
    });
    const revState = (rev.body as { trophyState: { activeTrophyCount: number; collectionMilestones: Array<{ unlocked: boolean }> } }).trophyState;
    assert.equal(revState.activeTrophyCount, 19);
    assert.equal(revState.collectionMilestones[0].unlocked, true);
    assert.equal(revState.collectionMilestones[1].unlocked, false);
  });

  it('verifica en firestore.rules el bloqueo total de escrituras cliente sobre trofeos y el aislamiento del código cliente', () => {
    const rulesContent = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');

    // Red de denegación global y verificación estricta de email para admin de trofeos
    assert.match(rulesContent, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;\s*\}/);
    assert.match(rulesContent, /function isVerifiedTrophyAdmin\(\)[\s\S]*email_verified == true/);

    // Las 4 rutas de trofeos existen, prohíben escritura cliente y restringen lecturas al propietario o admin verificado
    for (const pattern of [
      /match \/verifiedAssessmentAttempts\/\{attemptDocId\}[\s\S]*allow write: if false;/,
      /match \/userTrophies\/\{userId\}[\s\S]*allow write: if false;/,
      /match \/trophies\/\{assessmentId\}[\s\S]*allow write: if false;/,
      /match \/trophyAdjustments\/\{adjustmentDocId\}[\s\S]*allow write: if false;/,
    ]) {
      assert.match(rulesContent, pattern);
    }

    // Colecciones existentes conservadas
    for (const existingMatch of [
      'match /users/{userId}',
      'match /evaluations/{evaluationId}',
      'match /aiConsultations/{consultationId}',
      'match /subscriptions/{subId}',
      'match /paymentReceipts/{receiptId}',
    ]) {
      assert.equal(rulesContent.includes(existingMatch), true, `Falta colección existente: ${existingMatch}`);
    }

    // Verificar que ningún módulo cliente importa src/server/trophies ni firebase-admin
    const clientSync = fs.readFileSync(path.resolve(process.cwd(), 'src/services/firebaseSync.ts'), 'utf8');
    const appTsx = fs.readFileSync(path.resolve(process.cwd(), 'src/App.tsx'), 'utf8');
    assert.equal(clientSync.includes('firebase-admin'), false);
    assert.equal(clientSync.includes('server/trophies'), false);
    assert.equal(appTsx.includes('server/trophies'), false);
  });
});
