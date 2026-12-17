import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Lock,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import competencyBadgeSvg from '../../assets/trophies/competency-badge.svg';
import { ALL_BADGES } from '../../data/badgesData.ts';
import type { GoogleUser } from '../../types/auth.ts';
import type { AuditedLocalBadgeItem } from '../../services/competencyBadgeLocalAudit.ts';
import {
  COMPETENCY_BADGE_CATALOG_PROVENANCE,
  PHARMATECH_COMPETENCY_BADGE_CATALOG,
} from '../../services/competencyBadgeCatalog.ts';
import {
  TROPHY_MOTION_CHANGE_EVENT,
  fetchCompetencyBadgeShowcaseState,
  formatShowcaseCompetencyBadgeDate,
  readConsumedCompetencyBadgeCelebrationKeys,
  readReducedMotionPreference,
  recordConsumedCompetencyBadgeCelebrationKey,
  resolveSingleCompetencyBadgeCelebration,
  type CompetencyBadgeShowcaseViewModel,
  type TrustedNewCompetencyBadgeConfirmationEvent,
} from '../../services/competencyBadgeShowcaseClient.ts';
import { CompetencyBadgeUnlockCelebration } from './CompetencyBadgeUnlockCelebration.tsx';

export interface CompetencyBadgeShowcaseSectionProps {
  readonly user: GoogleUser | null;
  readonly isGoogleSession: boolean;
  readonly getFirebaseIdToken: () => Promise<string | null>;
  readonly onOpenLoginModal: () => void;
  readonly auditedLocalBadges?: readonly AuditedLocalBadgeItem[];
  /**
   * Punto de conexión preparado para evento nuevo confiable (`server_verified_competency_evidence`)
   * cuando se habilite fuente competencial en servidor. En producción actual permanece null.
   */
  readonly trustedConfirmationEvent?: TrustedNewCompetencyBadgeConfirmationEvent | null;
}

type CatalogFilter = 'all' | 'verifiable' | 'pending_criterion';

const INITIAL_LOADING_MODEL: CompetencyBadgeShowcaseViewModel = {
  kind: 'loading',
  status: null,
  provenance: COMPETENCY_BADGE_CATALOG_PROVENANCE,
  userId: null,
  activeCompetencyBadgeCount: 0,
  awardedBadgeIds: [],
  activeBadges: [],
  revokedBadges: [],
  catalogEntries: PHARMATECH_COMPETENCY_BADGE_CATALOG,
  errorMessage: null,
  infoNotice: null,
};

const BADGE_IMAGE_BY_ID = new Map(
  ALL_BADGES.filter((b) => Boolean(b.imageUrl)).map((b) => [b.id, b.imageUrl as string])
);

const BadgeArtThumb: React.FC<{
  readonly badgeId: string;
  readonly title: string;
  readonly isDimmed?: boolean;
  readonly className?: string;
}> = ({ badgeId, title, isDimmed = false, className = 'w-14 h-14' }) => {
  const initialSrc = BADGE_IMAGE_BY_ID.get(badgeId) || competencyBadgeSvg;
  const [src, setSrc] = useState<string>(initialSrc);

  useEffect(() => {
    setSrc(BADGE_IMAGE_BY_ID.get(badgeId) || competencyBadgeSvg);
  }, [badgeId]);

  return (
    <img
      src={src}
      alt={`Emblema de competencia: ${title}`}
      referrerPolicy="no-referrer"
      onError={() => {
        if (src !== competencyBadgeSvg) {
          setSrc(competencyBadgeSvg);
        }
      }}
      className={`${className} rounded-xl object-cover border border-slate-200 shrink-0 ${
        isDimmed ? 'opacity-45 grayscale' : ''
      }`}
    />
  );
};

export const CompetencyBadgeShowcaseSection: React.FC<CompetencyBadgeShowcaseSectionProps> = ({
  user,
  isGoogleSession,
  getFirebaseIdToken,
  onOpenLoginModal,
  auditedLocalBadges = [],
  trustedConfirmationEvent = null,
}) => {
  const [viewModel, setViewModel] = useState<CompetencyBadgeShowcaseViewModel>(INITIAL_LOADING_MODEL);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('all');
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
    readConsumedCompetencyBadgeCelebrationKeys()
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

  const loadCompetencyBadges = useCallback(async () => {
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

    const result = await fetchCompetencyBadgeShowcaseState({
      isGoogleSession,
      isDemoSession: user?.provider === 'demo' || user?.isDemo === true,
      getIdToken: getFirebaseIdToken,
    });

    isFirstFetchRef.current = false;
    setViewModel(result);
    setIsRefreshing(false);
  }, [getFirebaseIdToken, isGoogleSession, user?.id, user?.isDemo, user?.provider]);

  useEffect(() => {
    void loadCompetencyBadges();
  }, [loadCompetencyBadges]);

  const resolvedCelebration = useMemo(() => {
    const keysForCheck =
      trustedConfirmationEvent && activeCelebrationEventId === trustedConfirmationEvent.eventId
        ? new Set(
            [...consumedCelebrationKeys].filter(
              (k) => k !== `${trustedConfirmationEvent.userId}::${trustedConfirmationEvent.badgeId}`
            )
          )
        : consumedCelebrationKeys;

    return resolveSingleCompetencyBadgeCelebration({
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
      const updated = recordConsumedCompetencyBadgeCelebrationKey(resolvedCelebration.celebrationKey);
      setConsumedCelebrationKeys(updated);
    }
  }, [activeCelebrationEventId, resolvedCelebration]);

  const handleDismissCelebration = useCallback((eventId: string, celebrationKey: string) => {
    setDismissedEventIds((prev) => {
      const next = new Set(prev);
      next.add(eventId);
      return next;
    });
    const updated = recordConsumedCompetencyBadgeCelebrationKey(celebrationKey);
    setConsumedCelebrationKeys(updated);
    setActiveCelebrationEventId(null);
  }, []);

  const effectiveReducedMotion = userReducedMotion || systemPrefersReducedMotion;

  const activeByBadgeId = useMemo(
    () => new Map(viewModel.activeBadges.map((b) => [b.badgeId, b])),
    [viewModel.activeBadges]
  );

  const localAuditByBadgeId = useMemo(
    () => new Map(auditedLocalBadges.map((b) => [b.id, b])),
    [auditedLocalBadges]
  );

  const verifiableCount = useMemo(
    () =>
      viewModel.catalogEntries.filter(
        (e) => e.criterionStatus === 'verifiable_contract_pending_server_source'
      ).length,
    [viewModel.catalogEntries]
  );

  const pendingCriterionCount = useMemo(
    () =>
      viewModel.catalogEntries.filter(
        (e) => e.criterionStatus === 'pending_objective_criterion'
      ).length,
    [viewModel.catalogEntries]
  );

  const filteredCatalogEntries = useMemo(() => {
    if (catalogFilter === 'verifiable') {
      return viewModel.catalogEntries.filter(
        (e) => e.criterionStatus === 'verifiable_contract_pending_server_source'
      );
    }
    if (catalogFilter === 'pending_criterion') {
      return viewModel.catalogEntries.filter(
        (e) => e.criterionStatus === 'pending_objective_criterion'
      );
    }
    return viewModel.catalogEntries;
  }, [catalogFilter, viewModel.catalogEntries]);

  return (
    <section
      aria-labelledby="competency-badge-showcase-heading"
      data-reduced-motion={effectiveReducedMotion ? 'true' : 'false'}
      className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6"
    >
      {/* Encabezado separado del dominio de trofeos y medallas */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-slate-100">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-teal-700 shrink-0" />
            <h3
              id="competency-badge-showcase-heading"
              className="text-base sm:text-lg font-bold text-slate-900 font-display"
            >
              Insignias de Competencias (Estado Verificado y Procedencia)
            </h3>
          </div>
          <p className="text-xs text-slate-600 max-w-3xl leading-relaxed">
            Dominio independiente para evidencias competenciales verificadas en servidor. El catálogo de {viewModel.provenance.totalExistingTechnicalBaseCount} insignias se conserva como base técnica existente con procedencia pendiente de validación histórica; visitas, minutos, descargas, flashcards locales o aprobación por asignatura no acreditan insignias aquí.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadCompetencyBadges()}
          disabled={isRefreshing}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer disabled:opacity-50 self-start shrink-0 whitespace-nowrap"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>Actualizar</span>
        </button>
      </div>

      {/* Resumen cuantitativo y estado documental */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
            Competencias verificadas
          </span>
          <div className="text-2xl font-bold font-mono text-slate-900 tabular-nums mt-1">
            {viewModel.activeCompetencyBadgeCount}{' '}
            <span className="text-sm font-normal text-slate-400">
              / {viewModel.catalogEntries.length}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Máximo 1 vigente por badgeId · No suma a trofeos
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
            Procedencia y GAM-DOC-07
          </span>
          <div className="text-sm font-bold text-slate-900 mt-1.5">
            Base técnica (sin aprobación doc.)
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {viewModel.provenance.gamDoc07ProposedCount} fichas GAM-DOC-07 ausentes e inactivas
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
            Emisión en servidor
          </span>
          <div className="text-sm font-bold text-slate-800 mt-1.5">
            {viewModel.status?.evidenceSourceEnabled
              ? 'Fuente competencial activa'
              : 'Pendiente de fuente competencial'}
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Sin conversión automática desde localStorage
          </p>
        </div>
      </div>

      {/* Estado 1: Cargando */}
      {viewModel.kind === 'loading' && (
        <div
          role="status"
          aria-live="polite"
          className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3 text-xs text-slate-600"
        >
          <RefreshCw className="w-4 h-4 text-teal-600 animate-spin shrink-0" />
          <span>Consultando insignias de competencias verificadas en servidor...</span>
        </div>
      )}

      {/* Estado 2: Perfil demo aislado */}
      {viewModel.kind === 'demo_isolated' && (
        <div className="p-5 rounded-xl bg-amber-50/70 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <p className="font-bold text-amber-950">
                Perfil demo aislado de insignias de competencias oficiales
              </p>
              <p className="text-amber-900 leading-relaxed">
                {viewModel.infoNotice} Inicia sesión con Google para consultar tu cuenta sin mezclar contadores locales.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenLoginModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shrink-0 cursor-pointer whitespace-nowrap"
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
                Sesión verificada requerida para consultar insignias de competencias
              </p>
              <p className="text-slate-600 leading-relaxed">
                {viewModel.infoNotice ??
                  'Inicia sesión con Google para consultar únicamente tu estado verificado en servidor.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenLoginModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shrink-0 cursor-pointer whitespace-nowrap"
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
                No se pudieron cargar las insignias de competencias
              </p>
              <p className="text-rose-900 leading-relaxed">{viewModel.errorMessage}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void loadCompetencyBadges()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold shrink-0 cursor-pointer whitespace-nowrap"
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
                Emisión oficial de insignias en espera de fuente competencial y validación documental
              </p>
              <p className="text-slate-600 leading-relaxed">{viewModel.infoNotice}</p>
              {viewModel.status && (
                <p className="text-[11px] text-slate-500 font-mono">
                  Emisión automática: desactivada · Fuente competencial:{' '}
                  {viewModel.status.evidenceSourceEnabled ? 'activa' : 'pendiente'} · Almacenamiento:{' '}
                  {viewModel.status.storageEnabled ? 'activo' : 'deshabilitado'}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Celebración única (solo si existe evento nuevo confiable del servidor) */}
      {resolvedCelebration && (
        <CompetencyBadgeUnlockCelebration
          celebration={resolvedCelebration}
          imageUrl={BADGE_IMAGE_BY_ID.get(resolvedCelebration.badge.badgeId)}
          onDismiss={handleDismissCelebration}
        />
      )}

      {/* Insignias oficiales vigentes o estado vacío */}
      {viewModel.kind !== 'loading' && viewModel.kind !== 'error' && (
        <div className="space-y-5">
          {viewModel.activeBadges.length === 0 ? (
            <div className="p-5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              <img
                src={competencyBadgeSvg}
                alt="Insignia de competencia pendiente de evidencia verificada"
                referrerPolicy="no-referrer"
                className="w-20 h-20 shrink-0 opacity-45 grayscale"
              />
              <div className="space-y-1.5">
                <h4 className="text-sm font-bold text-slate-800 font-display">
                  Aún no registras insignias oficiales de competencias verificadas
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                  Las señales de práctica local del panel inferior siguen funcionando para tu estudio personal, pero no acreditan competencias oficiales ni modifican notas, atribuciones profesionales ni trofeos.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {viewModel.activeBadges.map((badge) => (
                <article
                  key={badge.badgeId}
                  tabIndex={0}
                  className="group p-4 rounded-xl border border-slate-200 bg-white flex items-start gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                >
                  <BadgeArtThumb
                    badgeId={badge.badgeId}
                    title={badge.title}
                    className="competency-badge-card-art w-16 h-16"
                  />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-mono font-bold text-teal-800 block">
                          {badge.competencyDomain} · {badge.conditionVersion}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 font-display leading-snug">
                          {badge.title}
                        </h4>
                      </div>
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                        aria-label="Insignia vigente"
                      />
                    </div>

                    <div className="text-xs text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono tabular-nums">
                      <span>Estado: Vigente</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatShowcaseCompetencyBadgeDate(badge.evaluatedAt)}</span>
                      {badge.effectiveScore !== null && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-teal-800">
                            Resultado {badge.effectiveScore}
                          </span>
                        </>
                      )}
                    </div>

                    {badge.supportingSourceRef && (
                      <p className="text-[11px] text-slate-500 font-mono truncate">
                        Fuente: {badge.supportingSourceRef}
                      </p>
                    )}
                    {badge.supportingVerificationId && (
                      <p className="text-[11px] text-slate-400 font-mono truncate">
                        Verif. {badge.supportingVerificationId}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {viewModel.revokedBadges.length > 0 && (
            <p className="text-[11px] text-slate-500 font-mono">
              Insignias de competencias revocadas por ajuste autorizado: {viewModel.revokedBadges.length}
            </p>
          )}

          {/* Inspección de catálogo base técnico (35 definiciones preservadas + criterios pendientes) */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Auditoría del Catálogo Base Técnico ({viewModel.catalogEntries.length} definiciones conservadas)
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Procedencia pendiente de validación histórica · {verifiableCount} con contrato competencial · {pendingCriterionCount} con criterio objetivo pendiente
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg text-[11px] font-medium self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setCatalogFilter('all')}
                  className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors whitespace-nowrap ${
                    catalogFilter === 'all'
                      ? 'bg-white text-slate-900 font-bold shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Todas ({viewModel.catalogEntries.length})
                </button>
                <button
                  type="button"
                  onClick={() => setCatalogFilter('verifiable')}
                  className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors whitespace-nowrap ${
                    catalogFilter === 'verifiable'
                      ? 'bg-white text-slate-900 font-bold shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Verificables ({verifiableCount})
                </button>
                <button
                  type="button"
                  onClick={() => setCatalogFilter('pending_criterion')}
                  className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors whitespace-nowrap ${
                    catalogFilter === 'pending_criterion'
                      ? 'bg-white text-slate-900 font-bold shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Criterio pendiente ({pendingCriterionCount})
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {filteredCatalogEntries.map((entry) => {
                const earned = activeByBadgeId.get(entry.badgeId);
                const localAudit = localAuditByBadgeId.get(entry.badgeId);
                const isPendingCriterion = entry.criterionStatus === 'pending_objective_criterion';

                return (
                  <div
                    key={entry.badgeId}
                    className={`p-3 rounded-lg border text-xs flex items-start gap-2.5 ${
                      earned
                        ? 'bg-teal-50/50 border-teal-300 text-slate-900'
                        : 'bg-slate-50/70 border-slate-200 text-slate-700'
                    }`}
                  >
                    <BadgeArtThumb
                      badgeId={entry.badgeId}
                      title={entry.title}
                      isDimmed={!earned}
                      className="w-10 h-10"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                        <span className="font-bold text-slate-800 truncate">
                          {entry.competencyDomain} · {entry.conditionVersion}
                        </span>
                        <span
                          className={`font-semibold shrink-0 ${
                            earned
                              ? 'text-emerald-700'
                              : isPendingCriterion
                              ? 'text-amber-700'
                              : 'text-slate-500'
                          }`}
                        >
                          {earned
                            ? 'Vigente'
                            : isPendingCriterion
                            ? 'Criterio pend.'
                            : 'Sin evidencia'}
                        </span>
                      </div>

                      <p className="text-xs font-semibold text-slate-900 leading-snug line-clamp-1">
                        {entry.title}
                      </p>

                      {entry.pendingCriterionReason ? (
                        <p className="text-[11px] text-amber-900/90 leading-snug line-clamp-2">
                          {entry.pendingCriterionReason}
                        </p>
                      ) : (
                        <p className="text-[11px] text-slate-500 leading-snug line-clamp-2">
                          {entry.requirement}
                        </p>
                      )}

                      {localAudit && (
                        <p className="text-[10px] font-mono text-slate-500 truncate pt-0.5 border-t border-slate-200/70">
                          {localAudit.localSignalAudit.signalSummaryLabel}:{' '}
                          {localAudit.isUnlocked
                            ? localAudit.unlockedAt || 'Activa solo en local'
                            : `${localAudit.progressPercent || 0}% (no oficial)`}
                        </p>
                      )}
                    </div>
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
