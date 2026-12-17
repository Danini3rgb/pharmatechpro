import crypto from 'crypto';
import type {
  CompetencyBadgeCatalogEntry,
  CompetencyEvidenceKind,
} from '../../types/competencyBadges.ts';
import { COMPETENCY_BADGE_INTEGRATION_GUARD } from '../../services/competencyBadgeRules.ts';

export type CompetencyEvidenceSourceErrorCode =
  | 'COMPETENCY_SOURCE_DISABLED'
  | 'UNKNOWN_BADGE'
  | 'EVIDENCE_RECORD_NOT_FOUND'
  | 'INVALID_EVIDENCE_INPUT';

export class CompetencyEvidenceSourceError extends Error {
  readonly code: CompetencyEvidenceSourceErrorCode;
  readonly httpStatus: number;

  constructor(
    code: CompetencyEvidenceSourceErrorCode,
    httpStatus: number,
    message: string
  ) {
    super(message);
    this.name = 'CompetencyEvidenceSourceError';
    this.code = code;
    this.httpStatus = httpStatus;
  }
}

export interface ServerCompetencyEvidenceRequest {
  readonly userId: string;
  readonly badgeId: string;
  readonly evidenceId: string;
  readonly conditionVersion?: string;
}

export interface ServerCompetencyEvidenceOutcome {
  readonly badgeId: string;
  readonly evidenceId: string;
  readonly conditionVersion: string;
  readonly competencyDomain: string;
  readonly evidenceKind: CompetencyEvidenceKind | string;
  readonly sourceRef: string;
  readonly evaluatedAt: string;
  readonly status: 'verified' | 'rejected';
  readonly passed: boolean;
  readonly score?: number;
  readonly passingScore?: number;
  readonly serverEvidenceHash: string;
}

export interface CompetencyEvidenceSource {
  isEnabled(): boolean;
  getDisabledReason(): string | null;
  verifyCompetencyEvidence(
    request: ServerCompetencyEvidenceRequest
  ): Promise<ServerCompetencyEvidenceOutcome>;
}

/**
 * Adaptador por defecto en producción: mantiene deshabilitada la concesión oficial
 * mientras no exista una fuente verificable de evidencias de competencia en servidor.
 */
export class DisabledProductionCompetencyEvidenceSource
  implements CompetencyEvidenceSource
{
  isEnabled(): boolean {
    return false;
  }

  getDisabledReason(): string | null {
    return COMPETENCY_BADGE_INTEGRATION_GUARD.reason;
  }

  async verifyCompetencyEvidence(): Promise<ServerCompetencyEvidenceOutcome> {
    throw new CompetencyEvidenceSourceError(
      'COMPETENCY_SOURCE_DISABLED',
      503,
      COMPETENCY_BADGE_INTEGRATION_GUARD.reason
    );
  }
}

export interface InjectedServerCompetencyEvidenceRecord {
  readonly userId: string;
  readonly badgeId: string;
  readonly evidenceId: string;
  readonly conditionVersion: string;
  readonly competencyDomain: string;
  readonly evidenceKind: CompetencyEvidenceKind | string;
  readonly sourceRef: string;
  readonly evaluatedAt: string;
  readonly status: 'verified' | 'rejected';
  readonly passed: boolean;
  readonly score?: number;
  readonly passingScore?: number;
}

/**
 * Doble aislado para pruebas de servidor con evidencias competenciales simuladas.
 * Nunca lee localStorage ni documentos modificables por el usuario.
 */
export class InjectedServerCompetencyEvidenceSource
  implements CompetencyEvidenceSource
{
  private readonly catalogMap: ReadonlyMap<string, CompetencyBadgeCatalogEntry>;
  private readonly recordsByKey: ReadonlyMap<string, InjectedServerCompetencyEvidenceRecord>;

  constructor(options: {
    readonly catalog: readonly CompetencyBadgeCatalogEntry[];
    readonly records: readonly InjectedServerCompetencyEvidenceRecord[];
  }) {
    this.catalogMap = new Map(options.catalog.map((c) => [c.badgeId, c]));
    this.recordsByKey = new Map(
      options.records.map((r) => [`${r.userId}\0${r.badgeId}\0${r.evidenceId}`, r])
    );
  }

  isEnabled(): boolean {
    return true;
  }

  getDisabledReason(): string | null {
    return null;
  }

  async verifyCompetencyEvidence(
    request: ServerCompetencyEvidenceRequest
  ): Promise<ServerCompetencyEvidenceOutcome> {
    const catalogEntry = this.catalogMap.get(request.badgeId);
    if (!catalogEntry) {
      throw new CompetencyEvidenceSourceError(
        'UNKNOWN_BADGE',
        400,
        `La insignia '${request.badgeId}' no existe en el catálogo base registrado.`
      );
    }

    if (
      request.conditionVersion &&
      request.conditionVersion !== catalogEntry.conditionVersion
    ) {
      throw new CompetencyEvidenceSourceError(
        'INVALID_EVIDENCE_INPUT',
        400,
        `La versión de condición '${request.conditionVersion}' no coincide con '${catalogEntry.conditionVersion}'.`
      );
    }

    const key = `${request.userId}\0${request.badgeId}\0${request.evidenceId}`;
    const record = this.recordsByKey.get(key);
    if (!record) {
      throw new CompetencyEvidenceSourceError(
        'EVIDENCE_RECORD_NOT_FOUND',
        404,
        `No existe registro oficial verificable '${request.evidenceId}' para '${request.badgeId}'.`
      );
    }

    const serverEvidenceHash = crypto
      .createHash('sha256')
      .update(
        JSON.stringify({
          userId: record.userId,
          badgeId: record.badgeId,
          evidenceId: record.evidenceId,
          conditionVersion: record.conditionVersion,
          competencyDomain: record.competencyDomain,
          evidenceKind: record.evidenceKind,
          sourceRef: record.sourceRef,
          evaluatedAt: record.evaluatedAt,
          status: record.status,
          passed: record.passed,
          score: record.score ?? null,
        })
      )
      .digest('hex');

    return {
      badgeId: record.badgeId,
      evidenceId: record.evidenceId,
      conditionVersion: record.conditionVersion,
      competencyDomain: record.competencyDomain,
      evidenceKind: record.evidenceKind,
      sourceRef: record.sourceRef,
      evaluatedAt: record.evaluatedAt,
      status: record.status,
      passed: record.passed,
      ...(record.score !== undefined ? { score: record.score } : {}),
      ...(record.passingScore !== undefined ? { passingScore: record.passingScore } : {}),
      serverEvidenceHash,
    };
  }
}
