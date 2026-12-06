import React from 'react';
import { Lock } from 'lucide-react';
import { BadgeItem, BadgeRarity } from '../../types/pharmacy';

interface MedalMedallionBadgeProps {
  badge: BadgeItem;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showLockOverlay?: boolean;
}

export const MedalMedallionBadge: React.FC<MedalMedallionBadgeProps> = ({
  badge,
  size = 'md',
  showLockOverlay = true,
}) => {
  const rarity: BadgeRarity = badge.rarity || 'Bronce';

  // Dimensions
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-20 h-20',
    xl: 'w-28 h-28',
  }[size];

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-9 h-9',
    xl: 'w-12 h-12',
  }[size];

  // Metallic border and glow styling
  const rarityStyles: Record<
    BadgeRarity,
    {
      border: string;
      glow: string;
      metalGradient: string;
      ring: string;
      iconColor: string;
      accent: string;
    }
  > = {
    Diamante: {
      border: 'border-cyan-300',
      glow: 'shadow-[0_0_15px_rgba(6,182,212,0.35)]',
      metalGradient: 'bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-700',
      ring: 'ring-2 ring-cyan-200/80',
      iconColor: 'text-white',
      accent: 'bg-cyan-100 text-cyan-900 border-cyan-300',
    },
    Platino: {
      border: 'border-slate-300',
      glow: 'shadow-[0_0_12px_rgba(148,163,184,0.3)]',
      metalGradient: 'bg-gradient-to-br from-slate-200 via-slate-300 to-indigo-400',
      ring: 'ring-2 ring-slate-200',
      iconColor: 'text-slate-900',
      accent: 'bg-slate-100 text-slate-800 border-slate-300',
    },
    Oro: {
      border: 'border-amber-400',
      glow: 'shadow-[0_0_15px_rgba(245,158,11,0.35)]',
      metalGradient: 'bg-gradient-to-br from-amber-300 via-yellow-500 to-amber-700',
      ring: 'ring-2 ring-amber-300',
      iconColor: 'text-amber-950',
      accent: 'bg-amber-100 text-amber-900 border-amber-300',
    },
    Plata: {
      border: 'border-slate-300',
      glow: 'shadow-[0_0_10px_rgba(203,213,225,0.25)]',
      metalGradient: 'bg-gradient-to-br from-slate-100 via-slate-300 to-slate-500',
      ring: 'ring-2 ring-slate-300',
      iconColor: 'text-slate-800',
      accent: 'bg-slate-100 text-slate-700 border-slate-300',
    },
    Bronce: {
      border: 'border-amber-700',
      glow: 'shadow-[0_0_10px_rgba(180,83,9,0.2)]',
      metalGradient: 'bg-gradient-to-br from-amber-600 via-amber-800 to-amber-950',
      ring: 'ring-2 ring-amber-700/60',
      iconColor: 'text-amber-100',
      accent: 'bg-amber-50 text-amber-900 border-amber-300',
    },
  };

  const style = rarityStyles[rarity];

  return (
    <div
      className={`relative ${sizeClasses} rounded-2xl shrink-0 overflow-hidden flex items-center justify-center transition-all duration-300 ${
        badge.isUnlocked ? `${style.glow} ${style.ring}` : 'opacity-75 grayscale'
      }`}
    >
      {badge.imageUrl ? (
        <div className="w-full h-full relative">
          <img
            src={badge.imageUrl}
            alt={badge.title}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-all ${
              badge.isUnlocked ? 'contrast-105' : 'grayscale opacity-30 contrast-75'
            }`}
          />
          {!badge.isUnlocked && showLockOverlay && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/60 backdrop-blur-[1px]">
              <Lock className="w-4 h-4 text-white drop-shadow-sm mb-0.5" />
              {badge.progressPercent !== undefined && badge.progressPercent > 0 && (
                <span className="text-[9px] font-mono font-bold text-teal-300">
                  {badge.progressPercent}%
                </span>
              )}
            </div>
          )}
        </div>
      ) : (
        <div
          className={`w-full h-full ${style.metalGradient} flex flex-col items-center justify-center p-1.5 relative border ${style.border}`}
        >
          {/* Embossed inner circle */}
          <div className="w-full h-full rounded-xl border border-white/30 flex items-center justify-center bg-black/10 backdrop-blur-[0.5px]">
            <span className={`${style.iconColor} ${iconSizes} flex items-center justify-center drop-shadow-sm`}>
              {/* Dynamic render via parent icon map or fallback */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-full h-full"
              >
                <circle cx="12" cy="8" r="6" />
                <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
              </svg>
            </span>
          </div>

          {!badge.isUnlocked && showLockOverlay && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/70 backdrop-blur-[1px] rounded-2xl">
              <Lock className="w-4 h-4 text-slate-200 drop-shadow-sm mb-0.5" />
              {badge.progressPercent !== undefined && badge.progressPercent > 0 && (
                <span className="text-[9px] font-mono font-bold text-teal-300">
                  {badge.progressPercent}%
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
