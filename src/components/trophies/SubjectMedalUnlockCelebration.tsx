import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import subjectMedalSvg from '../../assets/trophies/subject-medal.svg';
import {
  formatShowcaseSubjectMedalDate,
  type ResolvedSubjectMedalCelebration,
} from '../../services/subjectMedalShowcaseClient.ts';

export interface SubjectMedalUnlockCelebrationProps {
  readonly celebration: ResolvedSubjectMedalCelebration;
  readonly onDismiss: (eventId: string, celebrationKey: string) => void;
}

export const SubjectMedalUnlockCelebration: React.FC<SubjectMedalUnlockCelebrationProps> = ({
  celebration,
  onDismiss,
}) => {
  const { medal, shouldAnimate, eventId, celebrationKey, announcementText } = celebration;
  const announcedEventIdRef = useRef<string | null>(null);
  const [liveMessage, setLiveMessage] = useState<string>('');

  useEffect(() => {
    if (announcedEventIdRef.current !== eventId) {
      announcedEventIdRef.current = eventId;
      setLiveMessage(announcementText);
    }
  }, [announcementText, eventId]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      onDismiss(eventId, celebrationKey);
    }
  };

  return (
    <section
      aria-labelledby="subject-medal-unlock-title"
      data-reduced-motion={shouldAnimate ? 'false' : 'true'}
      onKeyDown={handleKeyDown}
      className="relative rounded-xl border border-teal-500/40 bg-[#102b44] text-white p-5 sm:p-6 shadow-xs"
    >
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {liveMessage}
      </div>

      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6">
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 flex items-center justify-center">
          {shouldAnimate && (
            <>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="trophy-unlock-sparkle absolute -top-1 left-2 w-4 h-4 text-slate-200 pointer-events-none"
                fill="currentColor"
              >
                <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8Z" />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="trophy-unlock-sparkle trophy-unlock-sparkle--delayed absolute top-3 -right-1 w-3.5 h-3.5 text-teal-300 pointer-events-none"
                fill="currentColor"
              >
                <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8Z" />
              </svg>
            </>
          )}

          <img
            src={subjectMedalSvg}
            alt={`Medalla de asignatura ${medal.subjectCode}`}
            referrerPolicy="no-referrer"
            className={`w-24 h-24 sm:w-28 sm:h-28 select-none ${
              shouldAnimate ? 'subject-medal-unlock-art' : ''
            }`}
          />
        </div>

        <div
          className={`flex-1 min-w-0 text-center sm:text-left space-y-2 ${
            shouldAnimate ? 'trophy-unlock-copy' : ''
          }`}
        >
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-0.5 text-xs font-mono text-teal-200">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-100">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-300 shrink-0" />
              <span>Asignatura aprobada</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-bold text-white">{medal.subjectCode}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{formatShowcaseSubjectMedalDate(medal.evaluatedAt)}</span>
          </div>

          <h4
            id="subject-medal-unlock-title"
            className="text-base sm:text-lg font-bold text-white font-display leading-snug text-balance"
          >
            {medal.subjectTitle}
          </h4>

          <p className="text-xs text-slate-200 leading-relaxed max-w-xl">
            Medalla incorporada por aprobación final verificada en servidor. No modifica tu conteo de trofeos por evaluaciones.
          </p>

          {medal.supportingApprovalReferenceId && (
            <p className="text-[11px] font-mono text-teal-200/90 truncate">
              Ref. aprobación: {medal.supportingApprovalReferenceId}
            </p>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <button
              type="button"
              onClick={() => onDismiss(eventId, celebrationKey)}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 whitespace-nowrap"
            >
              <span>Continuar</span>
            </button>

            <button
              type="button"
              onClick={() => onDismiss(eventId, celebrationKey)}
              aria-label="Cerrar celebración de medalla por asignatura"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg border border-slate-400/40 bg-slate-900/40 hover:bg-slate-900/70 text-slate-100 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 whitespace-nowrap"
            >
              <X className="w-3.5 h-3.5 shrink-0" />
              <span>Cerrar</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
