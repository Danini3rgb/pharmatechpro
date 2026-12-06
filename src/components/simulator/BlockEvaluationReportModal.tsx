import React from 'react';
import {
  Award,
  CheckCircle2,
  TrendingUp,
  RotateCcw,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { BlockEvaluationReport } from '../../types/pharmacy';

interface BlockEvaluationReportModalProps {
  isOpen: boolean;
  report: BlockEvaluationReport;
  isFinal50Report?: boolean;
  totalScoreEarned: number;
  onNextBlock: () => void;
  onRestartSimulator: () => void;
}

export const BlockEvaluationReportModal: React.FC<BlockEvaluationReportModalProps> = ({
  isOpen,
  report,
  isFinal50Report = false,
  totalScoreEarned,
  onNextBlock,
  onRestartSimulator,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="p-6 bg-linear-to-r from-slate-900 via-slate-800 to-teal-950 text-white relative shrink-0">
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold border border-teal-500/30">
              <Award className="w-3.5 h-3.5" />
              <span>{isFinal50Report ? 'Evaluación Integral Completada' : `Reporte de Desempeño: Bloque ${report.blockNumber}`}</span>
            </span>
            <span className="font-mono text-xs text-slate-300">
              {report.questionsRange}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
            {isFinal50Report ? 'Dictamen Final de Competencia Profesional' : `Balance Técnico: ${report.levelName}`}
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            {isFinal50Report
              ? 'Has completado los 5 niveles del Simulador Crítico Avanzado 2.0 de PharmaTech Pro.'
              : 'Resumen pedagógico del bloque de 10 casos resueltos con análisis de competencias.'}
          </p>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-800 text-xs">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
              <span className="text-[11px] text-slate-500 block mb-0.5">Acierto 1er Intento</span>
              <span className="text-xl font-bold font-mono text-teal-700">{report.firstAttemptAccuracy}%</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Máximo puntaje</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
              <span className="text-[11px] text-slate-500 block mb-0.5">Rescate 2do Intento</span>
              <span className="text-xl font-bold font-mono text-blue-700">{report.secondAttemptAccuracy}%</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Pista aprovechada</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
              <span className="text-[11px] text-slate-500 block mb-0.5">Puntaje del Bloque</span>
              <span className="text-xl font-bold font-mono text-amber-700">{report.totalScoreEarned}</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">pts ganados</span>
            </div>

            <div className="p-3 bg-teal-50 rounded-xl border border-teal-200 text-center">
              <span className="text-[11px] text-teal-700 font-medium block mb-0.5">Puntaje Global Total</span>
              <span className="text-xl font-bold font-mono text-teal-900">{totalScoreEarned}</span>
              <span className="text-[10px] text-teal-600 block mt-0.5">Acumulado</span>
            </div>
          </div>

          {/* Competency Mastery Breakdown */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wide flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-teal-600" />
              <span>Desglose por Competencias Clínico-Farmacéuticas</span>
            </h4>

            <div className="space-y-2.5">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700">Seguridad del Paciente y Detección de Riesgos</span>
                  <span className="font-mono font-bold text-teal-800">{report.competencyBreakdown.seguridad}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-600 rounded-full" style={{ width: `${report.competencyBreakdown.seguridad}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700">Farmacología Aplicada e Interacciones</span>
                  <span className="font-mono font-bold text-blue-800">{report.competencyBreakdown.farmacologia}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: `${report.competencyBreakdown.farmacologia}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700">Legislación Farmacéutica Chilena (D.S. 466, 404, 405, Ley 20.724)</span>
                  <span className="font-mono font-bold text-indigo-800">{report.competencyBreakdown.normativa}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${report.competencyBreakdown.normativa}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700">Buenas Prácticas de Dispensación y Consejería</span>
                  <span className="font-mono font-bold text-emerald-800">{report.competencyBreakdown.dispensacion}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${report.competencyBreakdown.dispensacion}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Recommendations list */}
          <div className="p-4 bg-teal-50/60 rounded-xl border border-teal-100 space-y-2">
            <h4 className="font-bold text-teal-950 text-xs uppercase tracking-wide flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-teal-600" />
              <span>Recomendaciones Técnicas Personalizadas</span>
            </h4>
            <ul className="space-y-1.5">
              {report.recommendations.map((rec, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          {isFinal50Report && (
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-amber-950 space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-amber-900">
                <Award className="w-5 h-5 text-amber-600" />
                <span>Distinción Final: Técnico en Farmacia con Criterio de Excelencia</span>
              </div>
              <p className="leading-relaxed">
                Has demostrado criterio clínico, razonamiento normativo riguroso y apego irrestricto a los límites de actuación profesional del TENS en estrecha colaboración con el Químico Farmacéutico.
              </p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <button
            onClick={onRestartSimulator}
            className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 font-medium px-3 py-2 rounded-lg hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar desde Pregunta 1</span>
          </button>

          <button
            onClick={onNextBlock}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs transition-colors shadow-xs hover:shadow-md cursor-pointer"
          >
            <span>{isFinal50Report ? 'Continuar con Bloque de Maestría Extendida (+50)' : 'Avanzar al Siguiente Bloque'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
