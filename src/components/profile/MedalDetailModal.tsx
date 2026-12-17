import React, { useState } from 'react';
import {
  X,
  Award,
  CheckCircle2,
  Lock,
  Copy,
  Check,
  Scale,
  Sparkles,
  BookOpen,
  Share2,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { BadgeItem, BadgeRarity } from '../../types/pharmacy';
import type { LocalBadgeSignalAudit } from '../../services/competencyBadgeLocalAudit';
import { MedalMedallionBadge } from './MedalMedallionBadge';

interface MedalDetailModalProps {
  badge: (BadgeItem & { localSignalAudit?: LocalBadgeSignalAudit }) | null;
  isOpen: boolean;
  userName: string;
  userRole: string;
  onClose: () => void;
}

export const MedalDetailModal: React.FC<MedalDetailModalProps> = ({
  badge,
  isOpen,
  userName,
  userRole,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !badge) return null;

  const rarity: BadgeRarity = badge.rarity || 'Bronce';

  const rarityColorPill: Record<BadgeRarity, string> = {
    Diamante: 'bg-cyan-100 text-cyan-900 border-cyan-300 ring-1 ring-cyan-200',
    Platino: 'bg-slate-100 text-slate-800 border-slate-300 ring-1 ring-slate-200',
    Oro: 'bg-amber-100 text-amber-900 border-amber-300 ring-1 ring-amber-200',
    Plata: 'bg-slate-100 text-slate-700 border-slate-300 ring-1 ring-slate-200',
    Bronce: 'bg-amber-50 text-amber-900 border-amber-300 ring-1 ring-amber-200',
  };

  const handleCopyCredential = () => {
    const text = `🏆 [LOGRO INTERNO DE APRENDIZAJE — PHARMATECH PRO]
Título del logro: ${badge.title}
Nivel / Rareza: ${rarity}
Categoría: ${badge.category}${badge.difficultyMilestone ? ` | Hito: ${badge.difficultyMilestone}` : ''}
Estado: ${badge.isUnlocked ? `Completado (${badge.unlockedAt || 'Desbloqueado'})` : 'En Curso'}
Participante: ${userName} (${userRole})
Requisito en plataforma: ${badge.requirement}
${badge.legalFramework ? `Referencia temática: ${badge.legalFramework}` : ''}
Aviso: Logro educativo interno de PharmaTech Pro. No constituye certificación oficial, título profesional ni acreditación ante instituciones o autoridades sanitarias.`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div
        className="relative bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        {/* Header background with rarity gradient */}
        <div
          className={`p-6 text-white relative overflow-hidden ${
            rarity === 'Diamante'
              ? 'bg-gradient-to-r from-slate-950 via-cyan-950 to-blue-950'
              : rarity === 'Oro'
              ? 'bg-gradient-to-r from-slate-950 via-amber-950 to-yellow-950'
              : rarity === 'Platino'
              ? 'bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950'
              : 'bg-gradient-to-r from-slate-950 via-teal-950 to-slate-900'
          }`}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4">
            <MedalMedallionBadge badge={badge} size="lg" showLockOverlay={false} />

            <div className="space-y-1.5 pr-6">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${rarityColorPill[rarity]}`}
                >
                  {rarity}
                </span>

                {badge.difficultyMilestone && (
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-200 border border-teal-400/30">
                    Nivel: {badge.difficultyMilestone}
                  </span>
                )}

                <span className="text-[10px] text-slate-300 font-medium">
                  {badge.category}
                </span>
              </div>

              <h3 className="text-xl font-bold font-display text-white">
                {badge.title}
              </h3>

              <div className="flex items-center gap-1.5 text-xs">
                {badge.isUnlocked ? (
                  <span className="inline-flex items-center gap-1 text-emerald-300 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Desbloqueada {badge.unlockedAt ? `· ${badge.unlockedAt}` : ''}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-amber-300 font-medium">
                    <Lock className="w-3.5 h-3.5 text-amber-400" />
                    En progreso de desbloqueo
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Content body */}
        <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950 leading-relaxed flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span>
                <strong>Señal local de práctica (no oficial):</strong> Esta tarjeta refleja progreso local de estudio dentro de PharmaTech Pro. No constituye insignia de competencia verificada en servidor, certificación oficial, título académico ni credencial habilitante.
              </span>
              {badge.localSignalAudit && (
                <span className="block text-[10px] font-mono text-amber-900">
                  {badge.localSignalAudit.signalSummaryLabel} — {badge.localSignalAudit.whyNotOfficialCompetency}
                </span>
              )}
            </div>
          </div>

          {/* Progress bar if locked or partial */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-700 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-teal-600" />
                Progreso del Logro
              </span>
              <span className="font-mono text-teal-800">
                {badge.isUnlocked ? '100% (Completado)' : `${badge.progressPercent || 0}%`}
              </span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
              <div
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  badge.isUnlocked
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                    : 'bg-gradient-to-r from-teal-500 to-teal-700'
                }`}
                style={{ width: `${badge.isUnlocked ? 100 : badge.progressPercent || 0}%` }}
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-4 h-4 text-teal-600" />
              Descripción del Logro Interno
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {badge.description}
            </p>
          </div>

          {/* Requirement */}
          <div className="p-3.5 rounded-xl bg-teal-50/60 border border-teal-200 space-y-1">
            <span className="text-[11px] font-bold text-teal-900 uppercase tracking-wider block">
              Requisito de Desbloqueo:
            </span>
            <p className="text-xs text-teal-950 font-medium leading-snug">
              {badge.requirement}
            </p>
          </div>

          {/* Legal Framework if available */}
          {badge.legalFramework && (
            <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-200 space-y-1">
              <div className="flex items-center gap-1.5 text-indigo-900">
                <Scale className="w-4 h-4 text-indigo-700" />
                <span className="text-[11px] font-bold uppercase tracking-wider">
                  Marco Regulatorio Chileno Asociado
                </span>
              </div>
              <p className="text-xs text-indigo-950 font-medium">
                {badge.legalFramework}
              </p>
            </div>
          )}

          {/* Practical Learning Tip if available */}
          {badge.learningTip && (
            <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1">
              <div className="flex items-center gap-1.5 text-amber-900">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span className="text-[11px] font-bold uppercase tracking-wider">
                  Consejo Práctico para Mostrador & Turno
                </span>
              </div>
              <p className="text-xs text-amber-950 leading-relaxed">
                {badge.learningTip}
              </p>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-2xs text-slate-500 font-mono">
            ID: {badge.id}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleCopyCredential}
              className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>¡Copiado al Portapapeles!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-500" />
                  <span>Copiar Resumen del Logro</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
