import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Lock,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Trophy,
  UserCheck,
} from 'lucide-react';
import trophyEvaluationSvg from '../../assets/trophies/trophy-evaluation.svg';
import type { GoogleUser } from '../../types/auth.ts';
import {
  buildDefaultCollectionMilestones,
  fetchTrophyShowcaseState,
  formatShowcaseTrophyDate,
  readConsumedCelebrationKeys,
  readReducedMotionPreference,
  recordConsumedCelebrationKey,
  resolveSingleTrophyCelebration,
  writeReducedMotionPreference,
  type ShowcaseTrophyItem,
  type TrophyShowcaseViewModel,
  type TrustedNewTrophyConfirmationEvent,
} from '../../services/trophyShowcaseClient.ts';
import { TrophyUnlockCelebration } from './TrophyUnlockCelebration.tsx';

export interface TrophyShowcaseSectionProps {
  readonly user: GoogleUser | null;
  readonly isGoogleSession: boolean;
  readonly getFirebaseIdToken: () => Promise<string | null>;
  readonly onOpenLoginModal: () => void;
  /**
   * Punto de conexión preparado para recibir un evento confiable de concesión nueva
   * (`sourceType: 'server_graded_attempt'`) cuando el servidor habilite la emisión.
   * En producción actual permanece null/ausente para mantener la vitrina estática.
   */
  readonly trustedConfirmationEvent?: TrustedNewTrophyConfirmationEvent | null;
}

const INITIAL_LOADING_MODEL: TrophyShowcaseViewModel = {
  kind: 'loading',
  status: null,
  userId: null,
  activeTrophyCount: 0,
  distinctPassedAssessmentsCount: 0,
  activeTrophies: [],
  revokedTrophies: [],
  milestones: buildDefaultCollectionMilestones(0),
  dec01Pending: true,
  errorMessage: null,
  infoNotice: null,
};

function formatTrophyScore(item: ShowcaseTrophyItem): string {
  if (item.scale === 'chilean_grade_1_to_7') {
    return `Nota ${item.effectiveScore.toFixed(1)} (mín. ${item.passingScore.toFixed(1)})`;
  }
  return `${Math.round(item.effectiveScore)}% (mín. ${Math.round(item.passingScore)}%)`;
}

export const TrophyShowcaseSection: React.FC<TrophyShowcaseSectionProps> = ({
  user,
  isGoogleSession,
  getFirebaseIdToken,
  onOpenLoginModal,
  trustedConfirmationEvent = null,
}) => {
  const [viewModel, setViewModel] = useState<TrophyShowcaseViewModel>(INITIAL_LOADING_MODEL);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [userReducedMotion, setUserReducedMotion] = useState<boolean>(() =>
    readReducedMotionPreference()
  );
  const [systemPrefersReducedMotion, setSystemPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const [consumedCelebrationKeys, setConsumedCelebrationKeys] = useState<ReadonlySet<string>>(() =>
    readConsumedCelebrationKeys()
  );
  const [dismissedEventIds, setDismissedEventIds] = useState<ReadonlySet<string>>(() => new Set());
  const [activeCelebrationEventId, setActiveCelebrationEventId] = useState<string | null>(null);

  const isFirstFetchRef = useRef<boolean>(true);
  const previousUserKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setSystemPrefersReducedMotion(event.matches);
    };
    setSystemPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const loadShowcase = useCallback(async () => {
    const currentUserKey = isGoogleSession && user?.id ? user.id : user?.provider === 'demo' ? 'demo' : 'anon';
    if (previousUserKeyRef.current !== currentUserKey) {
      isFirstFetchRef.current = true;
      previousUserKeyRef.current = currentUserKey;
    }

    setIsRefreshing(true);
    if (isFirstFetchRef.current) {
      setViewModel((prev) => ({ ...prev, kind: 'loading', errorMessage: null }));
    }

    const result = await fetchTrophyShowcaseState({
      isGoogleSession,
      isDemoSession: user?.provider === 'demo' || user?.isDemo === true,
      getIdToken: getFirebaseIdToken,
    });

    isFirstFetchRef.current = false;
    setViewModel(result);
    setIsRefreshing(false);
  }, [getFirebaseIdToken, isGoogleSession, user?.id, user?.isDemo, user?.provider]);

  useEffect(() => {
    void loadShowcase();
  }, [loadShowcase]);

  const resolvedCelebration = useMemo(() => {
    // Si ya se está mostrando este mismo evento en memoria, evitar que el guardado
    // de su clave como consumida lo oculte antes de que el usuario lo cierre o continúe.
    const keysForCheck =
      trustedConfirmationEvent && activeCelebrationEventId === trustedConfirmationEvent.eventId
        ? new Set(
            [...consumedCelebrationKeys].filter(
              (k) => k !== `${trustedConfirmationEvent.userId}::${trustedConfirmationEvent.assessmentId}`
            )
          )
        : consumedCelebrationKeys;

    return resolveSingleTrophyCelebration({
      viewModel,
      confirmationEvent: trustedConfirmationEvent,
      consumedCelebrationKeys: keysForCheck,
      dismissedEventIds,
      isUserReducedMotion: userReducedMotion,
      systemPrefersReducedMotion,
    });
  }, [
    activeCelebrationEventId,
    consumedCelebrationKeys,
    dismissedEventIds,
    systemPrefersReducedMotion,
    trustedConfirmationEvent,
    userReducedMotion,
    viewModel,
  ]);

  // Al confirmarse y mostrarse la celebración por primera vez, marcarla consumida en almacenamiento
  // para impedir repeticiones en recargas futuras, manteniendo visible el aviso hasta cierre manual.
  useEffect(() => {
    if (!resolvedCelebration) return;
    if (activeCelebrationEventId !== resolvedCelebration.eventId) {
      setActiveCelebrationEventId(resolvedCelebration.eventId);
      const updated = recordConsumedCelebrationKey(resolvedCelebration.celebrationKey);
      setConsumedCelebrationKeys(updated);
    }
  }, [activeCelebrationEventId, resolvedCelebration]);

  const handleDismissCelebration = useCallback((eventId: string, celebrationKey: string) => {
    setDismissedEventIds((prev) => {
      const next = new Set(prev);
      next.add(eventId);
      return next;
    });
    const updated = recordConsumedCelebrationKey(celebrationKey);
    setConsumedCelebrationKeys(updated);
    setActiveCelebrationEventId(null);
  }, []);

  const handleToggleReducedMotion = () => {
    const next = !userReducedMotion;
    setUserReducedMotion(next);
    writeReducedMotionPreference(next);
  };

  const effectiveReducedMotion = userReducedMotion || systemPrefersReducedMotion;

  return (
    <section
      aria-labelledby="trophy-showcase-heading"
      data-reduced-motion={effectiveReducedMotion ? 'true' : 'false'}
      className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6"
    >
      {/* Header + Motion Preference Toggle */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-slate-100">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-600 shrink-0" />
            <h3
              id="trophy-showcase-heading"
              className="text-base sm:text-lg font-bold text-slate-900 font-display"
            >
              Vitrina de Trofeos por Evaluaciones
            </h3>
          </div>
          <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
            Reconocimientos oficiales por cada evaluación distinta aprobada y validada en servidor. Los resultados locales de práctica o medallas de estudio no generan ni modifican trofeos oficiales.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            role="switch"
            aria-checked={userReducedMotion}
            onClick={handleToggleReducedMotion}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700 transition-colors cursor-pointer"
          >
            <span>{userReducedMotion ? 'Animación desactivada' : 'Animación sutil activa'}</span>
            <span
              aria-hidden="true"
              className={`w-7 h-4 rounded-full p-0.5 transition-colors flex items-center ${
                userReducedMotion ? 'bg-slate-400 justify-start' : 'bg-teal-600 justify-end'
              }`}
            >
              <span className="w-3 h-3 rounded-full bg-white shadow-2xs" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => void loadShowcase()}
            disabled={isRefreshing}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Actualizar</span>
          </button>
        </div>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
            Trofeos vigentes
          </span>
          <div className="text-2xl font-bold font-mono text-slate-900 tabular-nums mt-1">
            {viewModel.activeTrophyCount}
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            1 trofeo único por evaluación aprobada
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
            Evaluaciones distintas
          </span>
          <div className="text-2xl font-bold font-mono text-teal-800 tabular-nums mt-1">
            {viewModel.distinctPassedAssessmentsCount}
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Base para hitos de colección (10 y 20)
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
            Categorías visuales DEC-01
          </span>
          <div className="text-sm font-bold text-slate-800 mt-1.5">
            {viewModel.dec01Pending ? 'Sin asignar (pendiente DEC-01)' : 'Definidas'}
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {viewModel.dec01Pending
              ? 'Requiere definición oficial GAM-DOC-06 DEC-01'
              : 'Clasificación visual oficial activa'}
          </p>
        </div>
      </div>

      {/* State 1: Loading */}
      {viewModel.kind === 'loading' && (
        <div
          role="status"
          aria-live="polite"
          className="p-6 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3 text-xs text-slate-600"
        >
          <RefreshCw className="w-4 h-4 text-teal-600 animate-spin shrink-0" />
          <span>Consultando vitrina oficial desde el servidor...</span>
        </div>
      )}

      {/* State 2: Demo Profile Isolation */}
      {viewModel.kind === 'demo_isolated' && (
        <div className="p-5 rounded-xl bg-amber-50/70 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <p className="font-bold text-amber-950">
                Perfil de demostración local aislado de trofeos oficiales
              </p>
              <p className="text-amber-900 leading-relaxed">
                {viewModel.infoNotice} Para consultar o acumular trofeos oficiales, accede con una cuenta personal verificada de Google.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenLoginModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shrink-0 cursor-pointer"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Iniciar con Google</span>
          </button>
        </div>
      )}

      {/* State 3: Unauthenticated */}
      {viewModel.kind === 'unauthenticated' && (
        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <p className="font-bold text-slate-900">
                Sesión verificada requerida para consultar tu vitrina personal
              </p>
              <p className="text-slate-600 leading-relaxed">
                {viewModel.infoNotice ??
                  'Inicia sesión con tu cuenta de Google para consultar únicamente tus registros oficiales en servidor.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenLoginModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shrink-0 cursor-pointer"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Iniciar con Google</span>
          </button>
        </div>
      )}

      {/* State 4: Error with Retry */}
      {viewModel.kind === 'error' && (
        <div
          role="alert"
          className="p-5 rounded-xl bg-rose-50/70 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <p className="font-bold text-rose-950">No se pudo cargar la vitrina oficial</p>
              <p className="text-rose-900 leading-relaxed">
                {viewModel.errorMessage}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void loadShowcase()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold shrink-0 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reintentar</span>
          </button>
        </div>
      )}

      {/* State 5: Server Disabled / Safeguard Active */}
      {viewModel.kind === 'server_disabled' && (
        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <p className="font-bold text-slate-900">
                Vitrina oficial en modo de disponibilidad informativa
              </p>
              <p className="text-slate-600 leading-relaxed">
                {viewModel.infoNotice}
              </p>
              {viewModel.status && (
                <p className="text-[11px] text-slate-500 font-mono">
                  Emisión automática: desactivada · Calificación en servidor: {viewModel.status.gradingEnabled ? 'activa' : 'pendiente'} · Almacenamiento: {viewModel.status.storageEnabled ? 'activo' : 'deshabilitado'}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Celebración única y accesible ante confirmación confiable de trofeo nuevo */}
      {resolvedCelebration && (
        <TrophyUnlockCelebration
          celebration={resolvedCelebration}
          onDismiss={handleDismissCelebration}
        />
      )}

      {/* Showcase Collection Area (Empty or Populated) */}
      {viewModel.kind !== 'loading' && viewModel.kind !== 'error' && (
        <div className="space-y-5">
          {viewModel.activeTrophies.length === 0 ? (
            <div className="p-6 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              <img
                src={trophyEvaluationSvg}
                alt="Trofeo de evaluación aún por obtener"
                referrerPolicy="no-referrer"
                className="w-24 h-24 shrink-0 opacity-45 grayscale"
              />
              <div className="space-y-1.5">
                <h4 className="text-sm font-bold text-slate-800 font-display">
                  Aún no hay trofeos oficiales registrados en esta cuenta
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed max-w-xl">
                  Cada evaluación distinta aprobada y verificada en el servidor otorga un único trofeo vigente. Tus simulacros locales y medallas de aprendizaje siguen disponibles por separado en el medallero inferior.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {viewModel.activeTrophies.map((trophy) => (
                <article
                  key={trophy.assessmentId}
                  tabIndex={0}
                  className="group p-4 rounded-xl border border-slate-200 bg-white flex items-start gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                >
                  <img
                    src={trophyEvaluationSvg}
                    alt={`Trofeo de ${trophy.assessmentTitle}`}
                    referrerPolicy="no-referrer"
                    className="trophy-showcase-card-art w-16 h-16 shrink-0"
                  />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-900 font-display leading-snug">
                        {trophy.assessmentTitle}
                      </h4>
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                        aria-label="Trofeo vigente"
                      />
                    </div>

                    <div className="text-xs text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono tabular-nums">
                      <span>{formatShowcaseTrophyDate(trophy.evaluatedAt)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-teal-800">
                        {formatTrophyScore(trophy)}
                      </span>
                    </div>

                    {(trophy.supportingAttemptId || trophy.supportingVerificationId) && (
                      <p className="text-[11px] text-slate-500 font-mono truncate">
                        Origen: {trophy.supportingAttemptId ?? 'intento'}
                        {trophy.supportingVerificationId
                          ? ` · Verif. ${trophy.supportingVerificationId}`
                          : ''}
                      </p>
                    )}

                    <p className="text-[11px] text-slate-500">
                      Categoría visual: sin asignar (pendiente GAM-DOC-06 DEC-01)
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Revoked notice if any */}
          {viewModel.revokedTrophies.length > 0 && (
            <p className="text-[11px] text-slate-500 font-mono">
              Registros revocados por ajuste administrativo: {viewModel.revokedTrophies.length}
            </p>
          )}

          {/* Collection Milestones (10 and 20 distinct assessments) - Separate from trophy count */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-teal-700 shrink-0" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Medallas de Hito de Colección (Separadas del conteo de trofeos)
                </h4>
              </div>
              <span className="text-[11px] text-slate-500">
                No suman trofeos adicionales
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {viewModel.milestones.map((milestone) => (
                <div
                  key={milestone.id}
                  className={`p-4 rounded-xl border flex items-center gap-3.5 ${
                    milestone.unlocked
                      ? 'bg-teal-50/50 border-teal-300'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 font-mono text-sm font-bold ${
                      milestone.unlocked
                        ? 'bg-teal-700 text-white'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {milestone.threshold}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900">
                        Hito {milestone.threshold} evaluaciones distintas
                      </span>
                      {milestone.unlocked && (
                        <Sparkles className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      {milestone.unlocked
                        ? 'Medalla de colección desbloqueada (reconocimiento independiente)'
                        : `Progreso: ${milestone.currentDistinctPassedCount} de ${milestone.threshold} evaluaciones aprobadas`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
