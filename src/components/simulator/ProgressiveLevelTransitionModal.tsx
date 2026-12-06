import React from 'react';
import {
  Trophy,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
  CheckCircle2,
} from 'lucide-react';
import { LevelInfo } from '../../data/simulator/progressiveCasesMaster';

interface ProgressiveLevelTransitionModalProps {
  isOpen: boolean;
  levelInfo: LevelInfo;
  currentQuestionNumber: number;
  totalScore: number;
  onContinue: () => void;
}

export const ProgressiveLevelTransitionModal: React.FC<ProgressiveLevelTransitionModalProps> = ({
  isOpen,
  levelInfo,
  currentQuestionNumber,
  totalScore,
  onContinue,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-xl w-full overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Banner with gradient & badge */}
        <div className="relative p-6 bg-linear-to-br from-teal-800 via-teal-900 to-slate-950 text-white overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-teal-500/20 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-amber-500/20 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-center justify-between mb-4 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-teal-200 text-xs font-semibold backdrop-blur-xs border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Transición de Bloque</span>
            </span>

            <span className="font-mono text-xs text-teal-200">
              Pregunta {currentQuestionNumber} de 50
            </span>
          </div>

          <div className="flex items-center gap-3.5 mb-2 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-teal-600/60 border border-teal-400/40 flex items-center justify-center text-amber-300 shadow-inner shrink-0">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs uppercase font-bold text-teal-300 tracking-wider">
                {levelInfo.name} ({levelInfo.questionRange})
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                {levelInfo.unlockedTitle}
              </h3>
            </div>
          </div>

          <p className="text-sm text-teal-100/90 leading-relaxed italic bg-white/5 p-3 rounded-lg border border-white/10 mt-3 relative z-10">
            &ldquo;{levelInfo.motivationalMessage}&rdquo;
          </p>
        </div>

        {/* Content body */}
        <div className="p-6 space-y-5">
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5 mb-2">
              <ShieldCheck className="w-4 h-4 text-teal-600" />
              <span>Habilidad Profesional a Evaluar en este Bloque</span>
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {levelInfo.skillsEvaluated}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="p-3 bg-teal-50/60 rounded-xl border border-teal-100">
              <span className="text-[11px] text-teal-700 font-medium block">Puntuación Acumulada</span>
              <span className="text-lg font-bold font-mono text-teal-950 tabular-nums">{totalScore} pts</span>
            </div>
            <div className="p-3 bg-amber-50/60 rounded-xl border border-amber-100">
              <span className="text-[11px] text-amber-800 font-medium block">Insignia en Disputa</span>
              <span className="text-xs font-bold text-amber-950 flex items-center justify-center gap-1 mt-1">
                <Award className="w-3.5 h-3.5 text-amber-600" />
                <span className="truncate">{levelInfo.badgeName}</span>
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <CheckCircle2 className="w-4 h-4 text-teal-600" />
              <span>Dificultad adaptativa automática</span>
            </div>

            <button
              onClick={onContinue}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs transition-colors shadow-xs hover:shadow-md cursor-pointer"
            >
              <span>Comenzar Bloque</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
