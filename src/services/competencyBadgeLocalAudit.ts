import type { BadgeItem } from '../types/pharmacy.ts';
import { getCompetencyBadgeCatalogEntry } from './competencyBadgeCatalog.ts';

export type LocalSignalSourceKind =
  | 'local_simulator_progress'
  | 'local_streak_counter'
  | 'local_study_timer'
  | 'local_flashcard_self_mark'
  | 'local_screen_visit_or_download'
  | 'local_feedback_submission'
  | 'local_global_score_or_lessons';

export interface LocalBadgeSignalAudit {
  readonly badgeId: string;
  readonly isOfficialCompetencyBadge: false;
  readonly signalSourceKind: LocalSignalSourceKind;
  readonly signalSummaryLabel: string;
  readonly whyNotOfficialCompetency: string;
}

export interface AuditedLocalBadgeItem extends BadgeItem {
  readonly localSignalAudit: LocalBadgeSignalAudit;
}

export interface LocalBadgeProgressInputs {
  readonly completedCases: readonly string[];
  readonly completedLessons: readonly string[];
  readonly averageScore: number;
  readonly studyMinutes: number;
  readonly completedStudentLessons: readonly string[];
  readonly studentExamScore: number;
  readonly simQuestionIndex: number;
  readonly simBestStreak: number;
  readonly simCurrentStreak: number;
  readonly simAnswersHistory: Record<string, { wasCorrect?: boolean; attemptCount?: number }>;
  readonly masteredCardsCount: number;
  readonly isFeedbackSent: boolean;
  readonly isRxValidatorUsed: boolean;
  readonly isFaqVisited: boolean;
  readonly hasHighJustification: boolean;
  readonly isPdfDownloaded: boolean;
  readonly hasIspCustomSheets: boolean;
  readonly latestAssessmentScore: number;
}

function classifyLocalSignal(badgeId: string): Omit<LocalBadgeSignalAudit, 'badgeId' | 'isOfficialCompetencyBadge'> {
  const entry = getCompetencyBadgeCatalogEntry(badgeId);
  const fallbackReason =
    entry?.pendingCriterionReason ??
    'Calculado únicamente desde progreso local del navegador sin verificación en servidor.';

  if (
    badgeId === 'badge-primeros-pasos' ||
    badgeId === 'badge-constancia-estudio' ||
    badgeId === 'badge-veterano-estudio' ||
    badgeId === 'badge-erudito-horas'
  ) {
    return {
      signalSourceKind: 'local_study_timer',
      signalSummaryLabel: 'Señal local · Tiempo en navegador',
      whyNotOfficialCompetency: fallbackReason,
    };
  }

  if (badgeId === 'badge-flashcards-master' || badgeId === 'badge-flashcards-experto') {
    return {
      signalSourceKind: 'local_flashcard_self_mark',
      signalSummaryLabel: 'Señal local · Tarjetas automarcadas',
      whyNotOfficialCompetency: fallbackReason,
    };
  }

  if (
    badgeId === 'badge-faq-consultor' ||
    badgeId === 'badge-explorador-vademecum' ||
    badgeId === 'badge-descarga-pdf' ||
    badgeId === 'badge-auditor-recetas'
  ) {
    return {
      signalSourceKind: 'local_screen_visit_or_download',
      signalSummaryLabel: 'Señal local · Uso/descarga en cliente',
      whyNotOfficialCompetency: fallbackReason,
    };
  }

  if (badgeId === 'badge-comunidad-activa') {
    return {
      signalSourceKind: 'local_feedback_submission',
      signalSummaryLabel: 'Señal local · Encuesta/sugerencia',
      whyNotOfficialCompetency: fallbackReason,
    };
  }

  if (badgeId === 'badge-racha-clinica' || badgeId === 'badge-racha-imparable') {
    return {
      signalSourceKind: 'local_streak_counter',
      signalSummaryLabel: 'Señal local · Racha en localStorage',
      whyNotOfficialCompetency: fallbackReason,
    };
  }

  if (
    badgeId === 'badge-estudiante-destacado' ||
    badgeId === 'badge-certificacion-oro' ||
    badgeId === 'badge-bpd-integral'
  ) {
    return {
      signalSourceKind: 'local_global_score_or_lessons',
      signalSummaryLabel: 'Señal local · Puntaje global o lecciones',
      whyNotOfficialCompetency: fallbackReason,
    };
  }

  return {
    signalSourceKind: 'local_simulator_progress',
    signalSummaryLabel: 'Señal local · Práctica en cliente',
    whyNotOfficialCompetency: fallbackReason,
  };
}

/**
 * Audita y calcula el progreso interno de aprendizaje en el navegador a partir de señales locales,
 * preservando la experiencia de estudio sin presentar nunca estos cálculos como insignias oficiales.
 */
export function evaluateLocalBadgeProgressSignals<
  T extends Omit<BadgeItem, 'isUnlocked' | 'unlockedAt' | 'progressPercent'>
>(
  badges: readonly T[],
  inputs: LocalBadgeProgressInputs
): (T & AuditedLocalBadgeItem)[] {
  const answeredQuestionsCount = Object.keys(inputs.simAnswersHistory || {}).length;
  const maxQuestionNumberReached = Math.max(
    inputs.simQuestionIndex + 1,
    ...Object.keys(inputs.simAnswersHistory || {}).map(Number),
    0
  );
  const firstAttemptCorrectCount = Object.values(inputs.simAnswersHistory || {}).filter(
    (a) => Boolean(a && a.wasCorrect && a.attemptCount === 1)
  ).length;

  return badges.map((b) => {
    let unlocked = false;
    let unlockedAt: string | undefined = undefined;
    let progressPercent = 0;

    if (b.id === 'badge-sim-nivel-1') {
      unlocked = maxQuestionNumberReached >= 10;
      progressPercent = Math.min(100, Math.round((Math.min(10, maxQuestionNumberReached) / 10) * 100));
      if (unlocked) unlockedAt = 'Nivel 1 Superado';
    } else if (b.id === 'badge-sim-nivel-2') {
      unlocked = maxQuestionNumberReached >= 20;
      progressPercent = Math.min(100, Math.max(0, Math.round(((Math.min(20, maxQuestionNumberReached) - 10) / 10) * 100)));
      if (unlocked) unlockedAt = 'Nivel 2 Superado';
    } else if (b.id === 'badge-sim-nivel-3') {
      unlocked = maxQuestionNumberReached >= 30;
      progressPercent = Math.min(100, Math.max(0, Math.round(((Math.min(30, maxQuestionNumberReached) - 20) / 10) * 100)));
      if (unlocked) unlockedAt = 'Nivel 3 Superado';
    } else if (b.id === 'badge-sim-nivel-4') {
      unlocked = maxQuestionNumberReached >= 40;
      progressPercent = Math.min(100, Math.max(0, Math.round(((Math.min(40, maxQuestionNumberReached) - 30) / 10) * 100)));
      if (unlocked) unlockedAt = 'Nivel 4 Superado';
    } else if (b.id === 'badge-sim-nivel-5') {
      unlocked = maxQuestionNumberReached >= 50;
      progressPercent = Math.min(100, Math.max(0, Math.round(((Math.min(50, maxQuestionNumberReached) - 40) / 10) * 100)));
      if (unlocked) unlockedAt = 'Maestría 50 Casos';
    } else if (b.id === 'badge-sim-post-50') {
      unlocked = maxQuestionNumberReached > 50;
      progressPercent = maxQuestionNumberReached > 50 ? 100 : Math.min(95, Math.round((maxQuestionNumberReached / 51) * 100));
      if (unlocked) unlockedAt = 'Gran Maestro';
    } else if (b.id === 'badge-racha-clinica') {
      const best = Math.max(inputs.simBestStreak || 0, inputs.simCurrentStreak || 0);
      unlocked = best >= 5;
      progressPercent = Math.min(100, Math.round((best / 5) * 100));
      if (unlocked) unlockedAt = `${best} seguidos`;
    } else if (b.id === 'badge-racha-imparable') {
      const best = Math.max(inputs.simBestStreak || 0, inputs.simCurrentStreak || 0);
      unlocked = best >= 10;
      progressPercent = Math.min(100, Math.round((best / 10) * 100));
      if (unlocked) unlockedAt = `${best} invictos`;
    } else if (b.id === 'badge-criterio-justificado') {
      unlocked = inputs.hasHighJustification || maxQuestionNumberReached >= 21;
      progressPercent = unlocked ? 100 : (maxQuestionNumberReached >= 10 ? 60 : 30);
      if (unlocked) unlockedAt = 'Fundamentado';
    } else if (b.id === 'badge-primer-intento-certero') {
      unlocked = firstAttemptCorrectCount >= 5;
      progressPercent = Math.min(100, Math.round((firstAttemptCorrectCount / 5) * 100));
      if (unlocked) unlockedAt = `${firstAttemptCorrectCount} directos`;
    } else if (b.id === 'badge-legislacion-chilena') {
      unlocked =
        inputs.completedCases.includes('caso-6-psicotropicos-ds405') ||
        inputs.completedLessons.includes('mod-6-legislacion-chilena') ||
        maxQuestionNumberReached >= 15;
      progressPercent = unlocked ? 100 : Math.min(90, maxQuestionNumberReached * 6);
      if (unlocked) unlockedAt = 'Completado';
    } else if (b.id === 'badge-receta-cheque') {
      unlocked =
        inputs.completedCases.includes('caso-6-psicotropicos-ds405') ||
        maxQuestionNumberReached >= 25 ||
        inputs.isRxValidatorUsed;
      progressPercent = unlocked ? 100 : (inputs.isRxValidatorUsed ? 80 : 40);
      if (unlocked) unlockedAt = 'D.S. 404/405';
    } else if (b.id === 'badge-auditor-recetas') {
      unlocked = inputs.isRxValidatorUsed || maxQuestionNumberReached >= 4;
      progressPercent = unlocked ? 100 : 35;
      if (unlocked) unlockedAt = 'Practicado';
    } else if (b.id === 'badge-validador-fea') {
      unlocked = maxQuestionNumberReached >= 34 || inputs.isRxValidatorUsed;
      progressPercent = unlocked ? 100 : Math.min(90, Math.round((maxQuestionNumberReached / 34) * 100));
      if (unlocked) unlockedAt = 'Ley 19.799';
    } else if (b.id === 'badge-defensor-anticanela') {
      unlocked =
        maxQuestionNumberReached >= 10 ||
        inputs.completedLessons.includes('mod-6-legislacion-chilena');
      progressPercent = unlocked ? 100 : Math.min(90, maxQuestionNumberReached * 10);
      if (unlocked) unlockedAt = 'Ley 20.724';
    } else if (b.id === 'badge-faq-consultor') {
      unlocked = inputs.isFaqVisited || maxQuestionNumberReached >= 8;
      progressPercent = unlocked ? 100 : 30;
      if (unlocked) unlockedAt = 'Consultado';
    } else if (b.id === 'badge-escudo-bioequivalente') {
      unlocked = maxQuestionNumberReached >= 5 || inputs.completedCases.length >= 1;
      progressPercent = unlocked ? 100 : 50;
      if (unlocked) unlockedAt = 'Practicado';
    } else if (b.id === 'badge-centinela-ram') {
      unlocked =
        inputs.completedCases.includes('caso-5-anticoagulante-fitoterapia') ||
        inputs.completedLessons.includes('mod-5-farmacovigilancia') ||
        maxQuestionNumberReached >= 16;
      progressPercent = unlocked ? 100 : 45;
      if (unlocked) unlockedAt = 'RED-RAM ISP';
    } else if (b.id === 'badge-ojo-lasa') {
      unlocked =
        inputs.completedCases.includes('caso-4-lasa-clorpropamida') ||
        inputs.completedLessons.includes('mod-2-bpd-seguridad') ||
        maxQuestionNumberReached >= 5;
      progressPercent = unlocked ? 100 : 40;
      if (unlocked) unlockedAt = 'Tall Man Safe';
    } else if (b.id === 'badge-frio-master') {
      unlocked =
        inputs.completedCases.includes('caso-3-cadena-frio-almacen') ||
        inputs.completedLessons.includes('mod-4-cadena-frio') ||
        maxQuestionNumberReached >= 3;
      progressPercent = unlocked ? 100 : 30;
      if (unlocked) unlockedAt = '2°C a 8°C NT147';
    } else if (b.id === 'badge-calculo-exacto') {
      unlocked =
        inputs.completedCases.includes('caso-2-pediatria-amoxicilina') ||
        inputs.completedLessons.includes('mod-3-calculo-dosificacion') ||
        maxQuestionNumberReached >= 17;
      progressPercent = unlocked ? 100 : 40;
      if (unlocked) unlockedAt = 'Dosimetría';
    } else if (b.id === 'badge-primer-caso') {
      unlocked = inputs.completedCases.length >= 1 || answeredQuestionsCount >= 1;
      progressPercent = unlocked ? 100 : 0;
      if (unlocked) unlockedAt = 'Iniciado';
    } else if (b.id === 'badge-polifarmacia-senior') {
      unlocked =
        maxQuestionNumberReached >= 21 ||
        inputs.completedCases.includes('caso-1-interaccion-hta');
      progressPercent = unlocked ? 100 : Math.min(90, Math.round((maxQuestionNumberReached / 21) * 100));
      if (unlocked) unlockedAt = 'Criterios STOPP';
    } else if (b.id === 'badge-bpd-integral') {
      unlocked = inputs.completedLessons.length >= 4 || maxQuestionNumberReached >= 12;
      progressPercent = unlocked
        ? 100
        : Math.min(90, Math.round(Math.max(inputs.completedLessons.length / 4, maxQuestionNumberReached / 12) * 100));
      if (unlocked) unlockedAt = 'BPD Completado';
    } else if (b.id === 'badge-primeros-pasos') {
      unlocked = inputs.studyMinutes >= 15;
      progressPercent = Math.min(100, Math.round((inputs.studyMinutes / 15) * 100));
      if (unlocked) unlockedAt = `${inputs.studyMinutes} min`;
    } else if (b.id === 'badge-constancia-estudio') {
      unlocked = inputs.studyMinutes >= 30;
      progressPercent = Math.min(100, Math.round((inputs.studyMinutes / 30) * 100));
      if (unlocked) unlockedAt = `${inputs.studyMinutes} min`;
    } else if (b.id === 'badge-veterano-estudio') {
      unlocked = inputs.studyMinutes >= 60;
      progressPercent = Math.min(100, Math.round((inputs.studyMinutes / 60) * 100));
      if (unlocked) unlockedAt = `${inputs.studyMinutes} min`;
    } else if (b.id === 'badge-erudito-horas') {
      unlocked = inputs.studyMinutes >= 120;
      progressPercent = Math.min(100, Math.round((inputs.studyMinutes / 120) * 100));
      if (unlocked) unlockedAt = `${inputs.studyMinutes} min`;
    } else if (b.id === 'badge-flashcards-master') {
      unlocked = inputs.masteredCardsCount >= 5;
      progressPercent = Math.min(100, Math.round((inputs.masteredCardsCount / 5) * 100));
      if (unlocked) unlockedAt = `${inputs.masteredCardsCount} tarjetas`;
    } else if (b.id === 'badge-flashcards-experto') {
      unlocked = inputs.masteredCardsCount >= 10;
      progressPercent = Math.min(100, Math.round((inputs.masteredCardsCount / 10) * 100));
      if (unlocked) unlockedAt = `${inputs.masteredCardsCount} tarjetas`;
    } else if (b.id === 'badge-explorador-vademecum') {
      unlocked = maxQuestionNumberReached >= 2 || inputs.hasIspCustomSheets;
      progressPercent = unlocked ? 100 : 50;
      if (unlocked) unlockedAt = 'Exploración';
    } else if (b.id === 'badge-descarga-pdf') {
      unlocked = inputs.isPdfDownloaded;
      progressPercent = inputs.isPdfDownloaded ? 100 : 25;
      if (unlocked) unlockedAt = 'PDF Descargado';
    } else if (b.id === 'badge-comunidad-activa') {
      unlocked = inputs.isFeedbackSent;
      progressPercent = inputs.isFeedbackSent ? 100 : 0;
      if (unlocked) unlockedAt = 'Colaborador';
    } else if (b.id === 'badge-estudiante-destacado') {
      unlocked = Boolean(
        (inputs.studentExamScore && inputs.studentExamScore >= 5.5) ||
        (inputs.completedStudentLessons && inputs.completedStudentLessons.length >= 2)
      );
      progressPercent = inputs.studentExamScore
        ? Math.min(100, Math.round((inputs.studentExamScore / 5.5) * 100))
        : inputs.completedStudentLessons.length > 0
        ? 60
        : 20;
      if (unlocked) {
        unlockedAt = inputs.studentExamScore
          ? `Nota ${inputs.studentExamScore.toFixed(1)}`
          : 'Distinción TENS';
      }
    } else if (b.id === 'badge-certificacion-oro') {
      unlocked =
        (inputs.averageScore >= 85 &&
          (inputs.completedCases.length >= 3 || answeredQuestionsCount >= 10)) ||
        inputs.latestAssessmentScore >= 85;
      progressPercent = Math.min(
        100,
        Math.round((Math.max(inputs.averageScore || 70, inputs.latestAssessmentScore) / 85) * 100)
      );
      if (unlocked) {
        unlockedAt =
          inputs.latestAssessmentScore >= 85
            ? `${inputs.latestAssessmentScore}% en Evaluación`
            : '≥ 85% Promedio';
      }
    }

    const audit = classifyLocalSignal(b.id);

    return {
      ...b,
      isUnlocked: unlocked,
      unlockedAt,
      progressPercent,
      localSignalAudit: {
        badgeId: b.id,
        isOfficialCompetencyBadge: false,
        ...audit,
      },
    };
  });
}
