import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  Lock,
  RefreshCw,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import subjectMedalSvg from '../../assets/trophies/subject-medal.svg';
import type { GoogleUser } from '../../types/auth.ts';
import { PHARMATECH_SUBJECT_CATALOG } from '../../services/subjectMedalCatalog.ts';
import {
  TROPHY_MOTION_CHANGE_EVENT,
  fetchSubjectMedalShowcaseState,
  formatShowcaseSubjectMedalDate,
  readConsumedSubjectMedalCelebrationKeys,
  readReducedMotionPreference,
  recordConsumedSubjectMedalCelebrationKey,
  resolveSingleSubjectMedalCelebration,
  type SubjectMedalShowcaseViewModel,
  type TrustedNewSubjectMedalConfirmationEvent,
} from '../../services/subjectMedalShowcaseClient.ts';
import { SubjectMedalUnlockCelebration } from './SubjectMedalUnlockCelebration.tsx';

export interface SubjectMedalShowcaseSectionProps {
  readonly user: GoogleUser | null;
  readonly isGoogleSession: boolean;
  readonly getFirebaseIdToken: () => Promise<string | null>;
  readonly onOpenLoginModal: () => void;
  /**
   * Punto de conexión preparado para evento nuevo confiable (`server_verified_subject_approval`)
   * cuando el servidor habilite aprobación oficial de asignaturas. En producción actual permanece null.
   */
  readonly trustedConfirmationEvent?: TrustedNewSubjectMedalConfirmationEvent | null;
}

const INITIAL_LOADING_MODEL: SubjectMedalShowcaseViewModel = {
  kind: 'loading',
  status: null,
  userId: null,
  activeSubjectMedalCount: 0,
  approvedSubjectIds: [],
  activeMedals: [],
  revokedMedals: [],
  catalogSubjects: PHARMATECH_SUBJECT_CATALOG,
  errorMessage: null,
  infoNotice: null,
};

export const SubjectMedalShowcaseSection: React.FC<SubjectMedalShowcaseSectionProps> = ({
  user,
  isGoogleSession,
  getFirebaseIdToken,
  onOpenLoginModal,
  trustedConfirmationEvent = null,
}) => {
  const [viewModel, setViewModel] = useState<SubjectMedalShowcaseViewModel>(INITIAL_LOADING_MODEL);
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
    readConsumedSubjectMedalCelebrationKeys()
  );
  const [dismissedEventIds, setDismissedEventIds] = useState<ReadonlySet<string>>(() => new Set());
  const [activeCelebrationEventId, setActiveCelebrationEventId] = useState<string | null>(null);

  const isFirstFetchRef = useRef<boolean>(true);
  const previousUserKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const handleMotionEvent = (event: Event) => {
      const custom = event as CustomEvent<{ reduced?: boolean }>;
      if (typeof custom.detail?.reduced === 'boolean') {
        setUserReducedMotion(custom.detail.reduced);
      } else {
        setUserReducedMotion(readReducedMotionPreference());
      }
    };

    window.addEventListener(TROPHY_MOTION_CHANGE_EVENT, handleMotionEvent);

    let mediaQuery: MediaQueryList | null = null;
    const handleMediaChange = (event: MediaQueryListEvent) => {
      setSystemPrefersReducedMotion(event.matches);
    };

    if (typeof window.matchMedia === 'function') {
      mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setSystemPrefersReducedMotion(mediaQuery.matches);
      mediaQuery.addEventListener('change', handleMediaChange);
    }

    return () => {
      window.removeEventListener(TROPHY_MOTION_CHANGE_EVENT, handleMotionEvent);
      mediaQuery?.removeEventListener('change', handleMediaChange);
    };
  }, []);

  const loadMedals = useCallback(async () => {
    const currentUserKey =
      isGoogleSession && user?.id ? user.id : user?.provider === 'demo' ? 'demo' : 'anon';
    if (previousUserKeyRef.current !== currentUserKey) {
      isFirstFetchRef.current = true;
      previousUserKeyRef.current = currentUserKey;
    }

    setIsRefreshing(true);
    if (isFirstFetchRef.current) {
      setViewModel((prev) => ({ ...prev, kind: 'loading', errorMessage: null }));
    }

    const result = await fetchSubjectMedalShowcaseState({
      isGoogleSession,
      isDemoSession: user?.provider === 'demo' || user?.isDemo === true,
      getIdToken: getFirebaseIdToken,
    });

    isFirstFetchRef.current = false;
    setViewModel(result);
    setIsRefreshing(false);
  }, [getFirebaseIdToken, isGoogleSession, user?.id, user?.isDemo, user?.provider]);

  useEffect(() => {
    void loadMedals();
  }, [loadMedals]);

  const resolvedCelebration = useMemo(() => {
    const keysForCheck =
      trustedConfirmationEvent && activeCelebrationEventId === trustedConfirmationEvent.eventId
        ? new Set(
            [...consumedCelebrationKeys].filter(
              (k) => k !== `${trustedConfirmationEvent.userId}::${trustedConfirmationEvent.subjectId}`
            )
          )
        : consumedCelebrationKeys;

    return resolveSingleSubjectMedalCelebration({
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

  useEffect(() => {
    if (!resolvedCelebration) return;
    if (activeCelebrationEventId !== resolvedCelebration.eventId) {
      setActiveCelebrationEventId(resolvedCelebration.eventId);
      const updated = recordConsumedSubjectMedalCelebrationKey(resolvedCelebration.celebrationKey);
      setConsumedCelebrationKeys(updated);
    }
  }, [activeCelebrationEventId, resolvedCelebration]);

  const handleDismissCelebration = useCallback((eventId: string, celebrationKey: string) => {
    setDismissedEventIds((prev) => {
      const next = new Set(prev);
      next.add(eventId);
      return next;
    });
    const updated = recordConsumedSubjectMedalCelebrationKey(celebrationKey);
    setConsumedCelebrationKeys(updated);
    setActiveCelebrationEventId(null);
  }, []);

  const effectiveReducedMotion = userReducedMotion || systemPrefersReducedMotion;
  const approvedBySubjectId = useMemo(
    () => new Map(viewModel.activeMedals.map((m) => [m.subjectId, m])),
    [viewModel.activeMedals]
  );

  return (
    <section
      aria-labelledby="subject-medal-showcase-heading"
      data-reduced-motion={effectiveReducedMotion ? 'true' : 'false'}
      className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6"
    >
      {/* Encabezado separado del dominio de trofeos */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-slate-100">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <BookOpenCheck className="w-5 h-5 text-teal-700 shrink-0" />
            <h3
              id="subject-medal-showcase-heading"
              className="text-base sm:text-lg font-bold text-slate-900 font-display"
            >
              Medallas de Asignaturas Aprobadas
            </h3>
          </div>
          <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
            Reconocimiento independiente por cada asignatura aprobada y validada en servidor. Las lecciones estudiadas en local, cuestionarios de práctica y el simulacro global no acreditan estas medallas ni alteran tus trofeos por evaluaciones.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadMedals()}
          disabled={isRefreshing}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer disabled:opacity-50 self-start shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>Actualizar</span>
        </button>
      </div>

      {/* Resumen cuantitativo independiente */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
            Medallas aprobadas
          </span>
          <div className="text-2xl font-bold font-mono text-slate-900 tabular-nums mt-1">
            {viewModel.activeSubjectMedalCount}{' '}
            <span className="text-sm font-normal text-slate-400">
              / {viewModel.catalogSubjects.length}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Máximo 1 medalla por asignatura
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
            Separación de dominio
          </span>
          <div className="text-sm font-bold text-teal-900 mt-1.5">
            Independiente de trofeos
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            No suma a hitos de colección (10 y 20)
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
            Emisión en servidor
          </span>
          <div className="text-sm font-bold text-slate-800 mt-1.5">
            {viewModel.status?.approvalSourceEnabled
              ? 'Fuente oficial activa'
              : 'Pendiente de fuente oficial'}
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Sin acreditación automática local
          </p>
        </div>
      </div>

      {/* Estado 1: Cargando */}
      {viewModel.kind === 'loading' && (
        <div
          role="status"
          aria-live="polite"
          className="p-6 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3 text-xs text-slate-600"
        >
          <RefreshCw className="w-4 h-4 text-teal-600 animate-spin shrink-0" />
          <span>Consultando medallas por asignatura en servidor...</span>
        </div>
      )}

      {/* Estado 2: Perfil demo aislado */}
      {viewModel.kind === 'demo_isolated' && (
        <div className="p-5 rounded-xl bg-amber-50/70 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <p className="font-bold text-amber-950">
                Perfil demo aislado de medallas oficiales por asignatura
              </p>
              <p className="text-amber-900 leading-relaxed">
                {viewModel.infoNotice} Inicia sesión con Google para consultar únicamente tu cuenta.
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

      {/* Estado 3: Sesión ausente */}
      {viewModel.kind === 'unauthenticated' && (
        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <p className="font-bold text-slate-900">
                Sesión verificada requerida para consultar tus medallas de asignaturas
              </p>
              <p className="text-slate-600 leading-relaxed">
                {viewModel.infoNotice ??
                  'Inicia sesión con Google para consultar tu estado oficial en el servidor.'}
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

      {/* Estado 4: Error con reintento */}
      {viewModel.kind === 'error' && (
        <div
          role="alert"
          className="p-5 rounded-xl bg-rose-50/70 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <p className="font-bold text-rose-950">
                No se pudieron cargar las medallas de asignaturas
              </p>
              <p className="text-rose-900 leading-relaxed">{viewModel.errorMessage}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void loadMedals()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold shrink-0 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reintentar</span>
          </button>
        </div>
      )}

      {/* Estado 5: Servicio deshabilitado */}
      {viewModel.kind === 'server_disabled' && (
        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <p className="font-bold text-slate-900">
                Medallas por asignatura en espera de fuente oficial verificada
              </p>
              <p className="text-slate-600 leading-relaxed">{viewModel.infoNotice}</p>
              {viewModel.status && (
                <p className="text-[11px] text-slate-500 font-mono">
                  Emisión automática: desactivada · Fuente por asignatura:{' '}
                  {viewModel.status.approvalSourceEnabled ? 'activa' : 'pendiente'} · Almacenamiento:{' '}
                  {viewModel.status.storageEnabled ? 'activo' : 'deshabilitado'}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Celebración única (solo si existe evento confiable del servidor) */}
      {resolvedCelebration && (
        <SubjectMedalUnlockCelebration
          celebration={resolvedCelebration}
          onDismiss={handleDismissCelebration}
        />
      )}

      {/* Colección de asignaturas aprobadas o estado vacío */}
      {viewModel.kind !== 'loading' && viewModel.kind !== 'error' && (
        <div className="space-y-5">
          {viewModel.activeMedals.length === 0 ? (
            <div className="p-6 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              <img
                src={subjectMedalSvg}
                alt="Medalla por asignatura aún por acreditar"
                referrerPolicy="no-referrer"
                className="w-24 h-24 shrink-0 opacity-45 grayscale"
              />
              <div className="space-y-1.5">
                <h4 className="text-sm font-bold text-slate-800 font-display">
                  Aún no registras medallas oficiales por asignatura aprobada
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed max-w-xl">
                  Cada asignatura del plan TENS requiere un registro oficial verificado de aprobación final en el servidor para habilitar su medalla. Tu avance de lectura local sigue visible en Zona Estudiantes.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {viewModel.activeMedals.map((medal) => (
                <article
                  key={medal.subjectId}
                  tabIndex={0}
                  className="group p-4 rounded-xl border border-slate-200 bg-white flex items-start gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                >
                  <img
                    src={subjectMedalSvg}
                    alt={`Medalla aprobada de ${medal.subjectCode}`}
                    referrerPolicy="no-referrer"
                    className="subject-medal-card-art w-16 h-16 shrink-0"
                  />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-mono font-bold text-teal-800 block">
                          {medal.subjectCode}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 font-display leading-snug">
                          {medal.subjectTitle}
                        </h4>
                      </div>
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                        aria-label="Asignatura aprobada"
                      />
                    </div>

                    <div className="text-xs text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono tabular-nums">
                      <span>Estado: Aprobada</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatShowcaseSubjectMedalDate(medal.evaluatedAt)}</span>
                      {medal.effectiveScore !== null && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-teal-800">
                            Puntaje {medal.effectiveScore}
                          </span>
                        </>
                      )}
                    </div>

                    {medal.supportingApprovalReferenceId && (
                      <p className="text-[11px] text-slate-500 font-mono truncate">
                        Ref. {medal.supportingApprovalReferenceId}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {viewModel.revokedMedals.length > 0 && (
            <p className="text-[11px] text-slate-500 font-mono">
              Medallas revocadas por ajuste administrativo: {viewModel.revokedMedals.length}
            </p>
          )}

          {/* Mapa curricular de las 8 asignaturas (solo referencia de catálogo oficial) */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Catálogo Oficial de Asignaturas TENS ({viewModel.catalogSubjects.length})
              </h4>
              <span className="text-[11px] text-slate-500">
                1 medalla verificada por asignatura aprobada
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {viewModel.catalogSubjects.map((subject) => {
                const earned = approvedBySubjectId.get(subject.subjectId);
                return (
                  <div
                    key={subject.subjectId}
                    className={`p-3 rounded-lg border text-xs ${
                      earned
                        ? 'bg-teal-50/50 border-teal-300 text-slate-900'
                        : 'bg-slate-50/70 border-slate-200 text-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono font-bold text-[11px] text-slate-800">
                        {subject.code}
                      </span>
                      <span
                        className={`text-[10px] font-semibold ${
                          earned ? 'text-emerald-700' : 'text-slate-500'
                        }`}
                      >
                        {earned ? 'Aprobada' : 'Sin acreditar'}
                      </span>
                    </div>
                    <p className="text-[11px] leading-snug line-clamp-2 text-slate-700">
                      {subject.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
