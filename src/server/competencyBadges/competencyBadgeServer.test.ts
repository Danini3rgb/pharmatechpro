import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import {
  CompetencyBadgeServerService,
  createDefaultProductionCompetencyBadgeService,
} from './competencyBadgeService.ts';
import { createCompetencyBadgeRouter } from './competencyBadgeRouter.ts';
import { InMemoryCompetencyBadgeStore } from './competencyBadgeStore.ts';
import { InjectedServerCompetencyEvidenceSource } from './competencyEvidenceAdapter.ts';
import { PHARMATECH_COMPETENCY_BADGE_CATALOG } from '../../services/competencyBadgeCatalog.ts';
import {
  TokenVerificationError,
  type AuthenticatedTrophyPrincipal,
  type FirebaseTokenVerifier,
} from '../trophies/firebaseAuthVerifier.ts';

class StubTokenVerifier implements FirebaseTokenVerifier {
  private readonly tokens: ReadonlyMap<string, AuthenticatedTrophyPrincipal>;

  constructor(entries: Record<string, AuthenticatedTrophyPrincipal>) {
    this.tokens = new Map(Object.entries(entries));
  }

  isConfigured(): boolean {
    return true;
  }

  async verifyBearerToken(authorizationHeader: string | undefined): Promise<AuthenticatedTrophyPrincipal> {
    if (!authorizationHeader?.startsWith('Bearer ')) {
      throw new TokenVerificationError('MISSING_BEARER_TOKEN', 401, 'Falta token');
    }
    const token = authorizationHeader.slice('Bearer '.length).trim();
    const principal = this.tokens.get(token);
    if (!principal) {
      throw new TokenVerificationError('INVALID_OR_EXPIRED_TOKEN', 401, 'Token inválido');
    }
    return principal;
  }
}

async function startTestServer(service: CompetencyBadgeServerService) {
  const app = express();
  app.use(express.json());
  app.use('/api/competency-badges', createCompetencyBadgeRouter(service));
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = (server.address() as AddressInfo).port;
  return {
    baseUrl: `http://127.0.0.1:${port}`,
    close: () => new Promise<void>((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
}

describe('CompetencyBadgeServerService y Router seguro', () => {
  it('mantiene la entrega automática desactivada en la configuración por defecto de producción', async () => {
    const prodService = createDefaultProductionCompetencyBadgeService({});
    const status = prodService.getStatus();
    assert.equal(status.autoGrantEnabledInProduction, false);
    assert.equal(status.trustedCompetencySourceAvailable, false);
    assert.equal(status.evidenceSourceEnabled, false);
    assert.equal(status.adminRouteEnabled, false);
    assert.equal(status.provenance.gamDoc07PresentInRepo, false);

    const tokenVerifier = new StubTokenVerifier({
      'tok-user-1': { uid: 'uid-user-1', email: 'e@pharmatech.cl', emailVerified: true, isVerifiedAdmin: false },
    });
    const gatedService = new CompetencyBadgeServerService({
      tokenVerifier,
      store: new InMemoryCompetencyBadgeStore(),
      evidenceSource: new InjectedServerCompetencyEvidenceSource({
        catalog: PHARMATECH_COMPETENCY_BADGE_CATALOG,
        records: [],
      }),
      config: { autoGrantEnabled: false, adminRouteEnabled: false },
    });

    const srv = await startTestServer(gatedService);
    try {
      const res = await fetch(`${srv.baseUrl}/api/competency-badges/evidences`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer tok-user-1',
        },
        body: JSON.stringify({ badgeId: 'badge-sim-nivel-1', evidenceId: 'ev-1' }),
      });
      assert.equal(res.status, 503);
      const body = (await res.json()) as { error: string };
      assert.equal(body.error, 'AUTO_GRANT_DISABLED');
    } finally {
      await srv.close();
    }
  });

  it('exige autenticación Bearer y rechaza campos de confianza enviados por el cliente', async () => {
    const service = new CompetencyBadgeServerService({
      tokenVerifier: new StubTokenVerifier({
        'tok-u1': { uid: 'uid-1', email: 'u1@pharmatech.cl', emailVerified: true, isVerifiedAdmin: false },
      }),
      store: new InMemoryCompetencyBadgeStore(),
      evidenceSource: new InjectedServerCompetencyEvidenceSource({
        catalog: PHARMATECH_COMPETENCY_BADGE_CATALOG,
        records: [],
      }),
      config: { autoGrantEnabled: true, adminRouteEnabled: true },
    });

    const srv = await startTestServer(service);
    try {
      const unauth = await fetch(`${srv.baseUrl}/api/competency-badges/me`);
      assert.equal(unauth.status, 401);

      const clientSpoof = await fetch(`${srv.baseUrl}/api/competency-badges/evidences`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer tok-u1',
        },
        body: JSON.stringify({
          badgeId: 'badge-sim-nivel-1',
          evidenceId: 'ev-1',
          status: 'verified',
          score: 100,
          clientVerifiedOnly: true,
        }),
      });
      assert.equal(clientSpoof.status, 400);
      const spoofBody = (await clientSpoof.json()) as { error: string };
      assert.equal(spoofBody.error, 'FORBIDDEN_CLIENT_TRUST_FIELDS');
    } finally {
      await srv.close();
    }
  });

  it('registra evidencia verificada en pruebas, mantiene idempotencia, aísla usuarios y permite revocación solo a admin verificado', async () => {
    const service = new CompetencyBadgeServerService({
      tokenVerifier: new StubTokenVerifier({
        'tok-u1': { uid: 'uid-1', email: 'u1@pharmatech.cl', emailVerified: true, isVerifiedAdmin: false },
        'tok-u2': { uid: 'uid-2', email: 'u2@pharmatech.cl', emailVerified: true, isVerifiedAdmin: false },
        'tok-adm': { uid: 'uid-adm', email: 'dgonzalezcampos03@gmail.com', emailVerified: true, isVerifiedAdmin: true },
      }),
      store: new InMemoryCompetencyBadgeStore(),
      evidenceSource: new InjectedServerCompetencyEvidenceSource({
        catalog: PHARMATECH_COMPETENCY_BADGE_CATALOG,
        records: [
          {
            userId: 'uid-1',
            badgeId: 'badge-sim-nivel-1',
            evidenceId: 'ev-u1-1',
            conditionVersion: 'v1.0',
            competencyDomain: 'dispensacion_segura_y_5_correctos',
            evidenceKind: 'progressive_competency_assessment',
            sourceRef: 'sim_2_0_block_1#act-101',
            evaluatedAt: '2026-12-17T10:00:00.000Z',
            status: 'verified',
            passed: true,
            score: 88,
            passingScore: 80,
          },
          {
            userId: 'uid-1',
            badgeId: 'badge-sim-nivel-1',
            evidenceId: 'ev-u1-2',
            conditionVersion: 'v1.0',
            competencyDomain: 'dispensacion_segura_y_5_correctos',
            evidenceKind: 'progressive_competency_assessment',
            sourceRef: 'sim_2_0_block_1#act-102',
            evaluatedAt: '2026-12-17T10:30:00.000Z',
            status: 'verified',
            passed: true,
            score: 96,
            passingScore: 80,
          },
        ],
      }),
      config: {
        autoGrantEnabled: true,
        adminRouteEnabled: true,
        nowFn: () => '2026-12-17T11:00:00.000Z',
      },
    });

    const srv = await startTestServer(service);
    try {
      // 1. Primer otorgamiento válido -> 201 + evento nuevo confiable
      const first = await fetch(`${srv.baseUrl}/api/competency-badges/evidences`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer tok-u1' },
        body: JSON.stringify({ badgeId: 'badge-sim-nivel-1', evidenceId: 'ev-u1-1' }),
      });
      assert.equal(first.status, 201);
      const firstBody = (await first.json()) as {
        idempotentReplay: boolean;
        newlyGrantedBadgeEvent: { isNewBadgeGrant: boolean } | null;
        competencyBadgeState: { activeCompetencyBadgeCount: number };
      };
      assert.equal(firstBody.idempotentReplay, false);
      assert.equal(firstBody.newlyGrantedBadgeEvent?.isNewBadgeGrant, true);
      assert.equal(firstBody.competencyBadgeState.activeCompetencyBadgeCount, 1);

      // 2. Repetición idempotente -> 200 sin evento de nueva insignia
      const replay = await fetch(`${srv.baseUrl}/api/competency-badges/evidences`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer tok-u1' },
        body: JSON.stringify({ badgeId: 'badge-sim-nivel-1', evidenceId: 'ev-u1-1' }),
      });
      assert.equal(replay.status, 200);
      const replayBody = (await replay.json()) as {
        idempotentReplay: boolean;
        newlyGrantedBadgeEvent: unknown;
      };
      assert.equal(replayBody.idempotentReplay, true);
      assert.equal(replayBody.newlyGrantedBadgeEvent, null);

      // 3. Mejora sobre la misma insignia -> sigue habiendo máximo 1 insignia y no dispara nueva celebración
      const improvement = await fetch(`${srv.baseUrl}/api/competency-badges/evidences`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer tok-u1' },
        body: JSON.stringify({ badgeId: 'badge-sim-nivel-1', evidenceId: 'ev-u1-2' }),
      });
      assert.equal(improvement.status, 201);
      const impBody = (await improvement.json()) as {
        newlyGrantedBadgeEvent: unknown;
        competencyBadgeState: { activeCompetencyBadgeCount: number };
      };
      assert.equal(impBody.newlyGrantedBadgeEvent, null);
      assert.equal(impBody.competencyBadgeState.activeCompetencyBadgeCount, 1);

      // 4. Otro usuario no ve insignias de uid-1
      const otherMe = await fetch(`${srv.baseUrl}/api/competency-badges/me`, {
        headers: { Authorization: 'Bearer tok-u2' },
      });
      assert.equal(otherMe.status, 200);
      const otherBody = (await otherMe.json()) as { userId: string; competencyBadgeSummary: unknown };
      assert.equal(otherBody.userId, 'uid-2');
      assert.equal(otherBody.competencyBadgeSummary, null);

      // 5. Usuario común no puede revocar (403)
      const nonAdminRevoke = await fetch(`${srv.baseUrl}/api/competency-badges/adjustments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer tok-u1' },
        body: JSON.stringify({
          adjustmentId: 'adj-1',
          userId: 'uid-1',
          badgeId: 'badge-sim-nivel-1',
          targetEvidenceId: 'ev-u1-2',
          action: 'revocation',
          reason: 'Intento sin permisos',
          referenceId: 'REF-UNAUTHORIZED',
        }),
      });
      assert.equal(nonAdminRevoke.status, 403);

      // 6. Administrador verificado revoca ev-u1-2 -> respalda con ev-u1-1 restante; al revocar ev-u1-1 pasa a revocada (0 activas)
      const adminRevokeLatest = await fetch(`${srv.baseUrl}/api/competency-badges/adjustments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer tok-adm' },
        body: JSON.stringify({
          adjustmentId: 'adj-1',
          userId: 'uid-1',
          badgeId: 'badge-sim-nivel-1',
          targetEvidenceId: 'ev-u1-2',
          action: 'revocation',
          reason: 'Revocación parcial de evidencia de prueba',
          referenceId: 'REF-AUD-2026-1',
        }),
      });
      assert.equal(adminRevokeLatest.status, 201);
      const partialBody = (await adminRevokeLatest.json()) as {
        competencyBadgeState: { activeCompetencyBadgeCount: number; activeBadges: Array<{ supportingEvidenceId: string }> };
      };
      assert.equal(partialBody.competencyBadgeState.activeCompetencyBadgeCount, 1);
      assert.equal(partialBody.competencyBadgeState.activeBadges[0].supportingEvidenceId, 'ev-u1-1');

      const adminRevokeAll = await fetch(`${srv.baseUrl}/api/competency-badges/adjustments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer tok-adm' },
        body: JSON.stringify({
          adjustmentId: 'adj-2',
          userId: 'uid-1',
          badgeId: 'badge-sim-nivel-1',
          targetEvidenceId: 'ev-u1-1',
          action: 'revocation',
          reason: 'Revocación completa de auditoría de prueba',
          referenceId: 'REF-AUD-2026',
        }),
      });
      assert.equal(adminRevokeAll.status, 201);

      const u1Me = await fetch(`${srv.baseUrl}/api/competency-badges/me`, {
        headers: { Authorization: 'Bearer tok-u1' },
      });
      assert.equal(u1Me.status, 200);
      const u1Body = (await u1Me.json()) as {
        competencyBadgeSummary: {
          summary: { activeCompetencyBadgeCount: number };
          badges: Array<{ status: string; lastRevocationReferenceId: string | null }>;
        };
      };
      assert.equal(u1Body.competencyBadgeSummary.summary.activeCompetencyBadgeCount, 0);
      assert.equal(u1Body.competencyBadgeSummary.badges[0].status, 'revoked');
      assert.equal(u1Body.competencyBadgeSummary.badges[0].lastRevocationReferenceId, 'REF-AUD-2026');
    } finally {
      await srv.close();
    }
  });
});
