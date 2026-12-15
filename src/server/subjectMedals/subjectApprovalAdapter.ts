import crypto from 'crypto';
import type { SubjectCatalogEntry } from '../../types/subjectMedals.ts';
import { SUBJECT_MEDAL_INTEGRATION_GUARD } from '../../services/subjectMedalRules.ts';

export type SubjectApprovalSourceErrorCode =
  | 'SUBJECT_APPROVAL_SOURCE_DISABLED'
  | 'UNKNOWN_SUBJECT'
  | 'APPROVAL_RECORD_NOT_FOUND'
  | 'INVALID_APPROVAL_INPUT';

export class SubjectApprovalSourceError extends Error {
  readonly code: SubjectApprovalSourceErrorCode;
  readonly httpStatus: number;

  constructor(code: SubjectApprovalSourceErrorCode, httpStatus: number, message: string) {
    super(message);
    this.name = 'SubjectApprovalSourceError';
    this.code = code;
    this.httpStatus = httpStatus;
  }
}

export interface ServerSubjectApprovalRequest {
  readonly userId: string;
  readonly subjectId: string;
  readonly approvalReferenceId: string;
  readonly courseId?: string;
}

export interface ServerSubjectApprovalOutcome {
  readonly subjectId: string;
  readonly courseId: string;
  readonly approvalReferenceId: string;
  readonly evaluatedAt: string;
  readonly status: 'approved' | 'rejected';
  readonly passed: boolean;
  readonly score?: number;
  readonly passingScore?: number;
  readonly serverApprovalHash: string;
}

export interface SubjectApprovalSource {
  isEnabled(): boolean;
  getDisabledReason(): string | null;
  verifySubjectApproval(request: ServerSubjectApprovalRequest): Promise<ServerSubjectApprovalOutcome>;
}

/**
 * Adaptador por defecto en producción: mantiene deshabilitada la acreditación
 * automática mientras no exista una fuente oficial en servidor por asignatura.
 */
export class DisabledProductionSubjectApprovalSource implements SubjectApprovalSource {
  isEnabled(): boolean {
    return false;
  }

  getDisabledReason(): string | null {
    return SUBJECT_MEDAL_INTEGRATION_GUARD.reason;
  }

  async verifySubjectApproval(): Promise<ServerSubjectApprovalOutcome> {
    throw new SubjectApprovalSourceError(
      'SUBJECT_APPROVAL_SOURCE_DISABLED',
      503,
      SUBJECT_MEDAL_INTEGRATION_GUARD.reason
    );
  }
}

export interface InjectedServerSubjectApprovalRecord {
  readonly userId: string;
  readonly subjectId: string;
  readonly approvalReferenceId: string;
  readonly courseId?: string;
  readonly evaluatedAt: string;
  readonly status: 'approved' | 'rejected';
  readonly passed: boolean;
  readonly score?: number;
  readonly passingScore?: number;
}

/**
 * Doble inyectable para pruebas de servidor con actas/aprobaciones oficiales simuladas.
 * Nunca utiliza almacenamiento ni progreso del cliente.
 */
export class InjectedServerSubjectApprovalSource implements SubjectApprovalSource {
  private readonly catalogMap: ReadonlyMap<string, SubjectCatalogEntry>;
  private readonly recordsByKey: ReadonlyMap<string, InjectedServerSubjectApprovalRecord>;

  constructor(options: {
    readonly catalog: readonly SubjectCatalogEntry[];
    readonly records: readonly InjectedServerSubjectApprovalRecord[];
  }) {
    this.catalogMap = new Map(options.catalog.map((c) => [c.subjectId, c]));
    this.recordsByKey = new Map(
      options.records.map((r) => [`${r.userId}\0${r.subjectId}\0${r.approvalReferenceId}`, r])
    );
  }

  isEnabled(): boolean {
    return true;
  }

  getDisabledReason(): string | null {
    return null;
  }

  async verifySubjectApproval(
    request: ServerSubjectApprovalRequest
  ): Promise<ServerSubjectApprovalOutcome> {
    const catalogEntry = this.catalogMap.get(request.subjectId);
    if (!catalogEntry) {
      throw new SubjectApprovalSourceError(
        'UNKNOWN_SUBJECT',
        400,
        `La asignatura '${request.subjectId}' no existe en el catálogo.`
      );
    }

    if (request.courseId && request.courseId !== catalogEntry.courseLessonId) {
      throw new SubjectApprovalSourceError(
        'INVALID_APPROVAL_INPUT',
        400,
        `El curso '${request.courseId}' no corresponde a la asignatura '${request.subjectId}'.`
      );
    }

    const key = `${request.userId}\0${request.subjectId}\0${request.approvalReferenceId}`;
    const record = this.recordsByKey.get(key);
    if (!record) {
      throw new SubjectApprovalSourceError(
        'APPROVAL_RECORD_NOT_FOUND',
        404,
        `No existe registro oficial verificable '${request.approvalReferenceId}' para '${request.subjectId}'.`
      );
    }

    const serverApprovalHash = crypto
      .createHash('sha256')
      .update(
        JSON.stringify({
          userId: record.userId,
          subjectId: record.subjectId,
          approvalReferenceId: record.approvalReferenceId,
          evaluatedAt: record.evaluatedAt,
          status: record.status,
          passed: record.passed,
          score: record.score ?? null,
        })
      )
      .digest('hex');

    return {
      subjectId: catalogEntry.subjectId,
      courseId: catalogEntry.courseLessonId,
      approvalReferenceId: record.approvalReferenceId,
      evaluatedAt: record.evaluatedAt,
      status: record.status,
      passed: record.passed,
      ...(record.score !== undefined ? { score: record.score } : {}),
      ...(record.passingScore !== undefined ? { passingScore: record.passingScore } : {}),
      serverApprovalHash,
    };
  }
}
