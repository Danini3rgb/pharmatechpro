import crypto from 'crypto';
import type { AssessmentCatalogEntry, AssessmentScale } from '../../types/trophies.ts';
import { buildAssessmentCatalogMap, PHARMATECH_ASSESSMENT_CATALOG } from '../../services/trophyCatalog.ts';

export interface ServerGradingRequest {
  readonly assessmentId: string;
  readonly catalogVersion: string;
  readonly answers: Readonly<Record<string, unknown>>;
}

export interface ServerGradingOutcome {
  readonly assessmentId: string;
  readonly catalogVersion: string;
  readonly scale: AssessmentScale;
  readonly score: number;
  readonly passingScore: number;
  readonly passed: boolean;
  readonly correctCount: number;
  readonly totalQuestions: number;
  readonly serverAttemptHash: string;
  readonly gradedAt: string;
}

export type ServerGradingErrorCode =
  | 'GRADING_SOURCE_DISABLED'
  | 'UNKNOWN_ASSESSMENT_ID'
  | 'UNSUPPORTED_ASSESSMENT_VERSION'
  | 'INVALID_ANSWERS_PAYLOAD';

export class ServerGradingError extends Error {
  readonly code: ServerGradingErrorCode;
  readonly httpStatus: number;

  constructor(code: ServerGradingErrorCode, httpStatus: number, message: string) {
    super(message);
    this.name = 'ServerGradingError';
    this.code = code;
    this.httpStatus = httpStatus;
  }
}

export interface ServerAssessmentGrader {
  isEnabled(): boolean;
  getDisabledReason(): string | null;
  gradeAttempt(request: ServerGradingRequest): Promise<ServerGradingOutcome>;
}

/**
 * Estado por defecto en producción:
 * Las evaluaciones actuales (`assessmentsData.ts`, `studentAcademyData.ts`, `clinicalCasesData.ts`)
 * residen en módulos importados por el cliente, por lo que sus preguntas y respuestas ya son públicas.
 * Para no inventar un banco privado ni otorgar trofeos confiables sobre claves visibles en el navegador,
 * el adaptador de calificación oficial permanece deshabilitado hasta disponer de una fuente controlada por servidor.
 */
export class DisabledProductionGrader implements ServerAssessmentGrader {
  private readonly reason =
    'La calificación oficial en servidor está deshabilitada: los bancos actuales del proyecto son públicos en el cliente y aún no existe una fuente privada verificable en servidor.';

  isEnabled(): boolean {
    return false;
  }

  getDisabledReason(): string {
    return this.reason;
  }

  async gradeAttempt(): Promise<ServerGradingOutcome> {
    throw new ServerGradingError('GRADING_SOURCE_DISABLED', 503, this.reason);
  }
}

export interface ServerAnswerKeyDefinition {
  readonly assessmentId: string;
  readonly catalogVersion: string;
  /**
   * Mapa preguntaId -> índice entero correcto (u opción válida).
   * Este objeto debe provenir exclusivamente de una fuente del servidor (nunca del cliente).
   */
  readonly answerKeyByQuestionId: Readonly<Record<string, number>>;
  readonly optionCountByQuestionId?: Readonly<Record<string, number>>;
}

/**
 * Calcula nota chilena (1.0 a 7.0 con 60% de exigencia) equivalente al criterio vigente en `StudentAcademy.tsx`.
 */
export function computeChileanGradeScale60(correctCount: number, totalQuestions: number): number {
  const safeTotal = Math.max(1, totalQuestions);
  const minPassCount = Math.round(safeTotal * 0.6);
  if (correctCount < minPassCount) {
    const grade = 1.0 + 3.0 * (correctCount / Math.max(1, minPassCount));
    return Number(grade.toFixed(1));
  }
  const grade = 4.0 + 3.0 * ((correctCount - minPassCount) / Math.max(1, safeTotal - minPassCount));
  return Number(grade.toFixed(1));
}

export interface ServerKeySetGraderOptions {
  readonly keySets: readonly ServerAnswerKeyDefinition[];
  readonly catalog?: readonly AssessmentCatalogEntry[];
  readonly nowFn?: () => string;
}

/**
 * Calificador controlado por servidor basado en un catálogo y claves privadas inyectadas en servidor.
 * Pensado para pruebas con dobles inyectados y futura fuente privada en servidor.
 */
export class ServerKeySetGrader implements ServerAssessmentGrader {
  private readonly catalogMap: ReadonlyMap<string, AssessmentCatalogEntry>;
  private readonly keySetsByIdAndVersion = new Map<string, ServerAnswerKeyDefinition>();
  private readonly nowFn: () => string;

  constructor(options: ServerKeySetGraderOptions) {
    this.catalogMap = buildAssessmentCatalogMap(options.catalog ?? PHARMATECH_ASSESSMENT_CATALOG);
    this.nowFn = options.nowFn ?? (() => new Date().toISOString());

    for (const ks of options.keySets) {
      if (ks.assessmentId && ks.catalogVersion) {
        this.keySetsByIdAndVersion.set(`${ks.assessmentId}\0${ks.catalogVersion}`, ks);
      }
    }
  }

  isEnabled(): boolean {
    return this.keySetsByIdAndVersion.size > 0;
  }

  getDisabledReason(): string | null {
    return this.isEnabled() ? null : 'No hay conjuntos de claves verificables cargados en servidor.';
  }

  async gradeAttempt(request: ServerGradingRequest): Promise<ServerGradingOutcome> {
    const assessmentId = typeof request.assessmentId === 'string' ? request.assessmentId.trim() : '';
    const catalogVersion = typeof request.catalogVersion === 'string' ? request.catalogVersion.trim() : '';

    const catalogEntry = this.catalogMap.get(assessmentId);
    if (!catalogEntry) {
      throw new ServerGradingError(
        'UNKNOWN_ASSESSMENT_ID',
        400,
        `La evaluación '${assessmentId}' no pertenece al catálogo académico oficial.`
      );
    }

    const keySet = this.keySetsByIdAndVersion.get(`${assessmentId}\0${catalogVersion}`);
    if (!keySet) {
      throw new ServerGradingError(
        'UNSUPPORTED_ASSESSMENT_VERSION',
        400,
        `No existe clave de servidor habilitada para '${assessmentId}' versión '${catalogVersion}'.`
      );
    }

    if (!request.answers || typeof request.answers !== 'object' || Array.isArray(request.answers)) {
      throw new ServerGradingError(
        'INVALID_ANSWERS_PAYLOAD',
        400,
        'Las respuestas deben enviarse como un mapa { questionId: optionIndex }.'
      );
    }

    const questionIds = Object.keys(keySet.answerKeyByQuestionId).sort();
    if (questionIds.length === 0) {
      throw new ServerGradingError(
        'GRADING_SOURCE_DISABLED',
        503,
        'La evaluación no tiene preguntas configuradas en el servidor.'
      );
    }

    const canonicalAnswers: Record<string, number> = {};
    let correctCount = 0;

    for (const qId of questionIds) {
      const submitted = request.answers[qId];
      if (submitted !== undefined) {
        if (typeof submitted !== 'number' || !Number.isInteger(submitted) || submitted < 0) {
          throw new ServerGradingError(
            'INVALID_ANSWERS_PAYLOAD',
            400,
            `Respuesta inválida para la pregunta '${qId}'.`
          );
        }
        const maxOpts = keySet.optionCountByQuestionId?.[qId];
        if (maxOpts !== undefined && submitted >= maxOpts) {
          throw new ServerGradingError(
            'INVALID_ANSWERS_PAYLOAD',
            400,
            `Opción fuera de rango para la pregunta '${qId}'.`
          );
        }
        canonicalAnswers[qId] = submitted;
        if (submitted === keySet.answerKeyByQuestionId[qId]) {
          correctCount += 1;
        }
      }
    }

    // Rechazar preguntas desconocidas enviadas por el cliente
    for (const submittedKey of Object.keys(request.answers)) {
      if (!(submittedKey in keySet.answerKeyByQuestionId)) {
        throw new ServerGradingError(
          'INVALID_ANSWERS_PAYLOAD',
          400,
          `Identificador de pregunta no reconocido: '${submittedKey}'.`
        );
      }
    }

    const score =
      catalogEntry.scale === 'chilean_grade_1_to_7'
        ? computeChileanGradeScale60(correctCount, questionIds.length)
        : Math.round((correctCount / questionIds.length) * 100);

    const passed = score >= catalogEntry.passingScore;
    const serverAttemptHash = crypto
      .createHash('sha256')
      .update(`${assessmentId}|${catalogVersion}|${JSON.stringify(canonicalAnswers)}`)
      .digest('hex');

    return {
      assessmentId,
      catalogVersion,
      scale: catalogEntry.scale,
      score,
      passingScore: catalogEntry.passingScore,
      passed,
      correctCount,
      totalQuestions: questionIds.length,
      serverAttemptHash,
      gradedAt: this.nowFn(),
    };
  }
}
