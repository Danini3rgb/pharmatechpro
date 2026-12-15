import React, { useEffect, useState } from 'react';
import { BookOpen, ChevronRight, RotateCcw } from 'lucide-react';
import academicReinforcementSvg from '../../assets/trophies/academic-reinforcement.svg';
import {
  buildAcademicReinforcementModel,
  readReducedMotionPreference,
  TROPHY_MOTION_CHANGE_EVENT,
  TROPHY_MOTION_PREF_KEY,
  type ReinforcementModuleSource,
  type ReviewDestinationId,
} from '../../services/trophyShowcaseClient.ts';

export interface AcademicReinforcementPanelProps {
  readonly sourceModule: ReinforcementModuleSource;
  readonly assessmentTitle: string;
  readonly isFinished: boolean;
  readonly score: number;
  readonly onRetry: () => void;
  readonly retryLabel?: string;
  readonly onSelectReviewDestination?: (destinationId: ReviewDestinationId) => void;
}

export const AcademicReinforcementPanel: React.FC<AcademicReinforcementPanelProps> = ({
  sourceModule,
  assessmentTitle,
  isFinished,
  score,
  onRetry,
  retryLabel = 'Volver a intentarlo',
  onSelectReviewDestination,
}) => {
  const [userReducedMotion, setUserReducedMotion] = useState<boolean>(() =>
    readReducedMotionPreference()
  );
  const [systemPrefersReducedMotion, setSystemPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const mediaQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    const onMediaChange = (event: MediaQueryListEvent) => {
      setSystemPrefersReducedMotion(event.matches);
    };
    if (mediaQuery) {
      setSystemPrefersReducedMotion(mediaQuery.matches);
      mediaQuery.addEventListener('change', onMediaChange);
    }

    const onMotionPrefChange = () => {
      setUserReducedMotion(readReducedMotionPreference());
    };
    const onStorageChange = (event: StorageEvent) => {
      if (event.key === TROPHY_MOTION_PREF_KEY) {
        setUserReducedMotion(readReducedMotionPreference());
      }
    };

    window.addEventListener(TROPHY_MOTION_CHANGE_EVENT, onMotionPrefChange);
    window.addEventListener('storage', onStorageChange);

    return () => {
      mediaQuery?.removeEventListener('change', onMediaChange);
      window.removeEventListener(TROPHY_MOTION_CHANGE_EVENT, onMotionPrefChange);
      window.removeEventListener('storage', onStorageChange);
    };
  }, []);

  const model = buildAcademicReinforcementModel({
    sourceModule,
    assessmentTitle,
    isFinished,
    score,
  });

  if (!model.shouldShow) {
    return null;
  }

  const isReducedMotion = userReducedMotion || systemPrefersReducedMotion;

  return (
    <section
      aria-label="Refuerzo académico recomendado"
      data-reduced-motion={isReducedMotion ? 'true' : 'false'}
      className="reinforcement-enter mt-6 rounded-xl border border-teal-200 bg-slate-50 p-5 sm:p-6 text-left"
    >
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
        <img
          src={academicReinforcementSvg}
          alt="Refuerzo académico"
          referrerPolicy="no-referrer"
          className="w-20 h-20 sm:w-24 sm:h-24 shrink-0"
        />

        <div className="flex-1 min-w-0 space-y-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono text-teal-800">
              <span className="font-semibold uppercase tracking-wider">Refuerzo Académico</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{model.scoreDisplay}</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-600">{model.passingReferenceDisplay}</span>
            </div>

            <h4 className="text-base sm:text-lg font-bold text-slate-900 font-display text-balance">
              {model.message}
            </h4>

            <p className="text-xs text-slate-600 leading-relaxed">
              {model.supportingText}
            </p>
          </div>

          {/* Review links to real study modules */}
          {onSelectReviewDestination && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              {model.reviewLinks.map((link) => (
                <button
                  key={link.destinationId}
                  type="button"
                  onClick={() => onSelectReviewDestination(link.destinationId)}
                  className="p-3 rounded-lg border border-slate-200 bg-white hover:border-teal-400 hover:bg-teal-50/40 text-left transition-colors cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                >
                  <div className="flex items-center justify-between gap-1.5 text-xs font-bold text-slate-900 group-hover:text-teal-800">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <BookOpen className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                      <span className="truncate">{link.label}</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-teal-700 shrink-0" />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug line-clamp-2">
                    {link.description}
                  </p>
                </button>
              ))}
            </div>
          )}

          <div className="pt-1">
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{retryLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

