import test from 'node:test';
import assert from 'node:assert/strict';
import { PHARMATECH_SUBJECT_CATALOG } from '../../services/subjectMedalCatalog.ts';
import {
  TokenVerificationError,
  type AuthenticatedTrophyPrincipal,
  type FirebaseTokenVerifier,
} from '../trophies/firebaseAuthVerifier.ts';
import { InjectedServerSubjectApprovalSource } from './subjectApprovalAdapter.ts';
import {
  DisabledSubjectMedalStore,
  InMemorySubjectMedalStore,
} from './subjectMedalStore.ts';
import {
  SubjectMedalServerService,
  createDefaultProductionSubjectMedalService,
} from './subjectMedalService.ts';

class StubTokenVerifier implements FirebaseTokenVerifier {
  private readonly tokens: ReadonlyMap<string, AuthenticatedTrophyPrincipal>;

  constructor(tokens: Record<string, AuthenticatedTrophyPrincipal>) {
    this.tokens = new Map(Object.entries(tokens));
  }

  isConfigured(): boolean {
    return true;
  }

  async verifyBearerToken(
    authorizationHeader: string | undefined
  ): Promise<AuthenticatedTrophyPrincipal> {
    if (!authorizationHeader?.startsWith('Bearer ')) {
      throw new TokenVerificationError('MISSING_BEARER_TOKEN', 401, 'Falta token.');
    }
    const token = authorizationHeader.slice('Bearer '.length).trim();
    const principal = this.tokens.get(token);
    if (!principal) {
      throw new TokenVerificationError('INVALID_OR_EXPIRED_TOKEN', 401, 'Token inválido.');
    }
    return principal;
  }
}

function createHarness() {
  const tokenVerifier = new StubTokenVerifier({
    'tok-u1': {
      uid: 'uid-u1',
      email: 'u1@pharmatech.cl',
      emailVerified: true,
      isVerifiedAdmin: false,
    },
    'tok-u2': {
      uid: 'uid-u2',
      email: 'u2@pharmatech.cl',
      emailVerified: true,
      isVerifiedAdmin: false,
    },
    'tok-admin': {
      uid: 'uid-admin',
      email: 'dgonzalezcampos03@gmail.com',
      emailVerified: true,
      isVerifiedAdmin: true,
    },
  });

  const store = new InMemorySubjectMedalStore({
    nowFn: () => '2026-12-15T12:00:00.000Z',
  });

  const approvalSource = new InjectedServerSubjectApprovalSource({
    catalog: PHARMATECH_SUBJECT_CATALOG,
    records: [
      {
        userId: 'uid-u1',
        subjectId: 'FAR-101',
        approvalReferenceId: 'ACTA-FAR-1',
        evaluatedAt: '2026-12-15T10:00:00.000Z',
        status: 'approved',
        passed: true,
        score: 82,
        passingScore: 70,
      },
      {
        userId: 'uid-u1',
        subjectId: 'FAR-101',
        approvalReferenceId: 'ACTA-FAR-2',
        evaluatedAt: '2026-12-15T11:00:00.000Z',
        status: 'approved',
        passed: true,
        score: 95,
        passingScore: 70,
      },
      {
        userId: 'uid-u1',
        subjectId: 'APS-406',
        approvalReferenceId: 'ACTA-APS-REPROBADA',
        evaluatedAt: '2026-12-15T11:15:00.000Z',
        status: 'rejected',
        passed: false,
        score: 55,
        passingScore: 70,
      },
      {
        userId: 'uid-u2',
        subjectId: 'LEG-405',
        approvalReferenceId: 'ACTA-LEG-U2',
        evaluatedAt: '2026-12-15T11:30:00.000Z',
        status: 'approved',
        passed: true,
        score: 90,
        passingScore: 70,
      },
    ],
  });

  const service = new SubjectMedalServerService({
    tokenVerifier,
    store,
    approvalSource,
    config: {
      autoGrantEnabled: true,
      adminRouteEnabled: true,
      catalog: PHARMATECH_SUBJECT_CATALOG,
      nowFn: () => '2026-12-15T12:00:00.000Z',
    },
  });

  return { service, store, tokenVerifier, approvalSource };
}

test('producción mantiene emisión automática desactivada y almacenamiento seguro por defecto', async () => {
  const prodService = createDefaultProductionSubjectMedalService({});
  const status = prodService.getStatus();

  assert.equal(status.autoGrantEnabledInProduction, false);
  assert.equal(status.trustedSubjectApprovalSourceAvailable, false);
  assert.equal(status.approvalSourceEnabled, false);
  assert.equal(status.adminRouteEnabled, false);
  assert.ok(status.disabledReasons.length >= 1);

  const disabledStoreService = new SubjectMedalServerService({
    tokenVerifier: new StubTokenVerifier({
      'tok-u1': {
        uid: 'uid-u1',
        email: 'u1@pharmatech.cl',
        emailVerified: true,
        isVerifiedAdmin: false,
      },
    }),
    store: new DisabledSubjectMedalStore('Almacenamiento desactivado en entorno sin IAM.'),
    approvalSource: new InjectedServerSubjectApprovalSource({
      catalog: PHARMATECH_SUBJECT_CATALOG,
      records: [],
    }),
    config: { autoGrantEnabled: false, adminRouteEnabled: false },
  });

  const postRes = await disabledStoreService.submitSubjectApproval({
    authorizationHeader: 'Bearer tok-u1',
    rawBody: { subjectId: 'FAR-101', approvalReferenceId: 'ACTA-1' },
  });
  assert.equal(postRes.status, 503);
  assert.equal((postRes.body as { error: string }).error, 'AUTO_GRANT_DISABLED');

  const getRes = await disabledStoreService.getMySubjectMedals({
    authorizationHeader: 'Bearer tok-u1',
  });
  assert.equal(getRes.status, 503);
  assert.equal((getRes.body as { error: string }).error, 'STORAGE_NOT_CONFIGURED');
});

test('rechaza peticiones sin token o con campos forjados desde el cliente', async () => {
  const { service } = createHarness();

  const unauthGet = await service.getMySubjectMedals({ authorizationHeader: undefined });
  assert.equal(unauthGet.status, 401);

  const forgedPayload = await service.submitSubjectApproval({
    authorizationHeader: 'Bearer tok-u1',
    rawBody: {
      subjectId: 'FAR-101',
      approvalReferenceId: 'ACTA-FAR-1',
      userId: 'uid-u2',
      status: 'approved',
      completedStudentLessons: ['st-lesson-1-ladme'],
      studentExamScore: 6.5,
      evidence: { sourceType: 'local_storage' },
    },
  });
  assert.equal(forgedPayload.status, 400);
  assert.equal((forgedPayload.body as { error: string }).error, 'FORBIDDEN_CLIENT_TRUST_FIELDS');
});

test('solo emite evento de nueva medalla la primera vez; reintentos e idempotencia no duplican medalla', async () => {
  const { service } = createHarness();

  const first = await service.submitSubjectApproval({
    authorizationHeader: 'Bearer tok-u1',
    rawBody: { subjectId: 'FAR-101', approvalReferenceId: 'ACTA-FAR-1' },
  });
  assert.equal(first.status, 201);
  const firstBody = first.body as {
    newlyGrantedMedalEvent: { isNewMedalGrant: boolean; subjectId: string } | null;
    subjectMedalState: { activeSubjectMedalCount: number };
  };
  assert.equal(firstBody.subjectMedalState.activeSubjectMedalCount, 1);
  assert.equal(firstBody.newlyGrantedMedalEvent?.isNewMedalGrant, true);
  assert.equal(firstBody.newlyGrantedMedalEvent?.subjectId, 'FAR-101');

  const retryUpgrade = await service.submitSubjectApproval({
    authorizationHeader: 'Bearer tok-u1',
    rawBody: { subjectId: 'FAR-101', approvalReferenceId: 'ACTA-FAR-2' },
  });
  assert.equal(retryUpgrade.status, 201);
  const retryBody = retryUpgrade.body as {
    newlyGrantedMedalEvent: unknown;
    subjectMedalState: {
      activeSubjectMedalCount: number;
      activeMedals: Array<{ effectiveScore: number | null; supportingApprovalReferenceId: string }>;
    };
  };
  assert.equal(retryBody.subjectMedalState.activeSubjectMedalCount, 1);
  assert.equal(retryBody.subjectMedalState.activeMedals[0].effectiveScore, 95);
  assert.equal(retryBody.subjectMedalState.activeMedals[0].supportingApprovalReferenceId, 'ACTA-FAR-2');
  assert.equal(retryBody.newlyGrantedMedalEvent, null);

  const replay = await service.submitSubjectApproval({
    authorizationHeader: 'Bearer tok-u1',
    rawBody: { subjectId: 'FAR-101', approvalReferenceId: 'ACTA-FAR-2' },
  });
  assert.equal(replay.status, 200);
  assert.equal((replay.body as { idempotentReplay: boolean; newlyGrantedMedalEvent: unknown }).idempotentReplay, true);
  assert.equal((replay.body as { newlyGrantedMedalEvent: unknown }).newlyGrantedMedalEvent, null);
});

test('aislamiento estricto por usuario y autorización administrativa para revocaciones', async () => {
  const { service } = createHarness();

  await service.submitSubjectApproval({
    authorizationHeader: 'Bearer tok-u1',
    rawBody: { subjectId: 'FAR-101', approvalReferenceId: 'ACTA-FAR-1' },
  });
  await service.submitSubjectApproval({
    authorizationHeader: 'Bearer tok-u2',
    rawBody: { subjectId: 'LEG-405', approvalReferenceId: 'ACTA-LEG-U2' },
  });

  const meU1 = await service.getMySubjectMedals({ authorizationHeader: 'Bearer tok-u1' });
  assert.equal(meU1.status, 200);
  const u1Medals = (meU1.body as {
    userId: string;
    subjectMedalSummary: { medals: Array<{ subjectId: string; userId: string }> };
  }).subjectMedalSummary.medals;
  assert.equal(u1Medals.length, 1);
  assert.equal(u1Medals[0].userId, 'uid-u1');
  assert.equal(u1Medals[0].subjectId, 'FAR-101');

  const nonAdminRevoke = await service.applySubjectAdjustment({
    authorizationHeader: 'Bearer tok-u1',
    rawBody: {
      adjustmentId: 'adj-unauth',
      userId: 'uid-u2',
      subjectId: 'LEG-405',
      targetApprovalReferenceId: 'ACTA-LEG-U2',
      action: 'revocation',
      reason: 'Intento no autorizado',
      referenceId: 'REF-FAKE',
    },
  });
  assert.equal(nonAdminRevoke.status, 403);

  const adminRevoke = await service.applySubjectAdjustment({
    authorizationHeader: 'Bearer tok-admin',
    rawBody: {
      adjustmentId: 'adj-valid-1',
      userId: 'uid-u2',
      subjectId: 'LEG-405',
      targetApprovalReferenceId: 'ACTA-LEG-U2',
      action: 'revocation',
      reason: 'Anulación oficial de acta',
      referenceId: 'ACTA-ADM-2026-50',
    },
  });
  assert.equal(adminRevoke.status, 201);
  const revokedState = (adminRevoke.body as {
    subjectMedalState: {
      activeSubjectMedalCount: number;
      revokedMedals: Array<{ lastRevocationReferenceId: string }>;
    };
  }).subjectMedalState;
  assert.equal(revokedState.activeSubjectMedalCount, 0);
  assert.equal(revokedState.revokedMedals.length, 1);
  assert.equal(revokedState.revokedMedals[0].lastRevocationReferenceId, 'ACTA-ADM-2026-50');
});
