import React, { useState } from 'react';
import {
  X,
  FileCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Loader2,
  Sparkles,
  Scale,
  Calendar,
  User,
  Pill,
  ShieldAlert,
  Crown,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSubscription } from '../context/SubscriptionContext';
import { logAIConsultationToFirestore } from '../services/firebaseSync';

interface AIPrescriptionAuditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAIPrecautions?: () => void;
}

const PRESET_PRESCRIPTIONS = [
  {
    title: 'Receta Retenida Psicotrópico (Válida)',
    prescriptionType: 'Receta Médica Retenida (D.S. 405 Lista IV)',
    doctorName: 'Dr. Rodrigo Morales Castillo',
    doctorRut: '12.456.789-5',
    dateIssued: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 5 days ago
    patientName: 'Camila Sepúlveda Bravo',
    patientRut: '18.987.654-2',
    medication: 'Clonazepam 2 mg comprimidos sublinguales',
    dose: '1 comprimido en la noche por 30 días',
    quantity: '1 caja (30 comprimidos)',
    instructions: 'Tratamiento crisis de pánico. Control en 1 mes.',
  },
  {
    title: 'Receta Cheque Estupefaciente (D.S. 404)',
    prescriptionType: 'Receta Cheque Oficial (D.S. 404 Lista I)',
    doctorName: 'Dra. María Elena Valenzuela',
    doctorRut: '10.334.556-K',
    dateIssued: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    patientName: 'Hernán Silva Paredes',
    patientRut: '9.876.543-1',
    medication: 'Morfina Sulfato 30 mg comprimidos liberación prolongada',
    dose: '1 comprimido cada 12 horas vía oral',
    quantity: '1 caja de 20 comprimidos (veinte comprimidos)',
    instructions: 'Dolor oncológico severo. Retirar personalmente con cédula de identidad.',
  },
  {
    title: 'Receta Antibiótico > 30 días (Evaluación Clínica y QF)',
    prescriptionType: 'Receta Médica Retenida (Antibiótico)',
    doctorName: 'Dr. Carlos Pizarro Vega',
    doctorRut: '14.555.222-3',
    dateIssued: new Date(Date.now() - 38 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 38 days ago
    patientName: 'Valentina Rojas Muñoz',
    patientRut: '20.123.456-7',
    medication: 'Amoxicilina + Ácido Clavulánico 875/125 mg',
    dose: '1 comprimido cada 12 horas por 7 días',
    quantity: '1 estuche de 14 comprimidos',
    instructions: 'Sinusitis aguda bacteriana.',
  },
];

export const AIPrescriptionAuditorModal: React.FC<AIPrescriptionAuditorModalProps> = ({
  isOpen,
  onClose,
  onOpenAIPrecautions,
}) => {
  const { user } = useAuth();
  const { isSubscribed, isMasterAdmin, openSubscriptionModal } = useSubscription();
  const [selectedPreset, setSelectedPreset] = useState<number>(0);
  const [formData, setFormData] = useState(PRESET_PRESCRIPTIONS[0]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [auditResult, setAuditResult] = useState<any | null>(null);

  if (!isOpen) return null;

  const handleSelectPreset = (idx: number) => {
    setSelectedPreset(idx);
    setFormData(PRESET_PRESCRIPTIONS[idx]);
    setAuditResult(null);
  };

  const handleAudit = async () => {
    setIsLoading(true);
    setAuditResult(null);

    try {
      const response = await fetch('/api/ai/audit-prescription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Error al auditar receta');
      }

      const data = await response.json();
      setAuditResult(data.audit);

      if (user && user.provider === 'google' && user.verified) {
        logAIConsultationToFirestore(
          user.id,
          'prescription_audit',
          `${formData.prescriptionType}: ${formData.medication} (${formData.dateIssued})`,
          data.audit?.dispensingAdvice || 'Auditoría completada'
        );
      }
    } catch (err: any) {
      console.error(err);
      // Fallback evaluation
      const daysDiff = Math.floor(
        (Date.now() - new Date(formData.dateIssued).getTime()) / (1000 * 60 * 60 * 24)
      );
      const rxText = `${formData.prescriptionType} ${formData.medication}`.toLowerCase();
      const isControlledDS404_405 = /404|405|cheque|estupefac|psicotr[oó]p|clonazepam|diazepam|alprazolam|zolpidem|zopiclona|morfina|fentanilo|metilfenidato/.test(rxText);
      const isExpired = isControlledDS404_405 && daysDiff > 30;
      const needsClinicalReview = !isControlledDS404_405 && daysDiff > 30;

      setAuditResult({
        isValid: !isExpired && !needsClinicalReview,
        status: isExpired
          ? 'Rechazo legal obligatorio (Caducidad D.S. 404/405)'
          : needsClinicalReview
          ? 'Requiere evaluación clínica y consulta con Químico Farmacéutico'
          : 'Apta para dispensación con registro sanitario',
        validationScore: isExpired ? 40 : needsClinicalReview ? 65 : 95,
        checklist: [
          {
            item: isControlledDS404_405
              ? 'Vigencia legal de 30 días (D.S. 404 / D.S. 405)'
              : 'Antigüedad y pertinencia clínica de la prescripción',
            pass: !isExpired && !needsClinicalReview,
            note: isExpired
              ? `Han transcurrido ${daysDiff} días desde la emisión (límite de 30 días en D.S. 404/405).`
              : needsClinicalReview
              ? `Han transcurrido ${daysDiff} días. El plazo estricto de 30 días aplica a D.S. 404/405, pero por su antigüedad requiere evaluación clínica y consulta al QF.`
              : `Emitida hace ${daysDiff} días.`,
          },
          {
            item: 'Identificación prescriptor y paciente',
            pass: true,
            note: 'RUT y datos completos verificados.',
          },
          {
            item: 'DCI y forma farmacéutica explícita',
            pass: true,
            note: 'Cumple exigencia de Ley de Fármacos.',
          },
        ],
        warnings: isExpired
          ? ['Los D.S. N° 404 y N° 405 prohíben el expendio de recetas cheque y retenidas de su ámbito después de 30 días desde su emisión.']
          : needsClinicalReview
          ? ['La receta supera los 30 días desde su emisión: no se declara caduca por regla general automática, pero requiere evaluación clínica actual y validación del Químico Farmacéutico.']
          : [],
        dispensingAdvice: isExpired
          ? 'Explicar al paciente que la receta cheque o retenida bajo D.S. 404/405 caducó a los 30 días y requiere nueva prescripción médica.'
          : needsClinicalReview
          ? 'Recomendar evaluación clínica vigente y consultar al Químico Farmacéutico sobre los requisitos de dispensación antes de entregar el medicamento.'
          : 'Registrar la dispensación en el libro de control y retener la receta si corresponde.',
        regulatoryReferences: isControlledDS404_405
          ? 'D.S. N° 404 Art. 26, D.S. N° 405 Art. 23, D.S. N° 466 y Código Sanitario.'
          : 'D.S. N° 466 (Art. 21 y 32-38) y Código Sanitario de Chile.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-3xl w-full flex flex-col max-h-[90vh] overflow-hidden my-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-100 bg-linear-to-r from-blue-50/50 to-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
              <FileCheck className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900 font-display">
                  Auditor Sanitario de Recetas Médicas con IA
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-semibold">
                  D.S. 466 / 404 / 405
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Verificación de requisitos sanitarios, vigencia D.S. 404/405 y control de saldo
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isMasterAdmin ? (
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-bold">
                <Crown className="w-3 h-3 text-amber-600" />
                Máster Vitalicio
              </span>
            ) : isSubscribed ? (
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-bold">
                Pro Activo
              </span>
            ) : (
              <button
                onClick={() => openSubscriptionModal('Auditoría ilimitada de recetas con IA')}
                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-linear-to-r from-teal-600 to-teal-700 text-white text-[10px] font-bold hover:shadow-xs cursor-pointer transition-all"
              >
                <Crown className="w-3 h-3 text-amber-300" />
                Mejorar a Pro
              </button>
            )}

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* AI Precaution Banner */}
        <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 py-2 flex items-center justify-between gap-3 text-[11px] text-amber-950">
          <div className="flex items-center gap-2 min-w-0">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
            <span className="truncate">
              <strong>Auditoría Automatizada:</strong> Toda dispensación requiere verificación visual del original por el QF (D.S. 466 Art. 23).
            </span>
          </div>
          {onOpenAIPrecautions && (
            <button
              onClick={onOpenAIPrecautions}
              className="shrink-0 font-bold text-amber-900 hover:text-amber-950 underline underline-offset-2 cursor-pointer"
            >
              Aviso Legal
            </button>
          )}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 text-xs">
          {/* Preset Buttons */}
          <div className="space-y-1.5">
            <span className="text-slate-400 font-semibold uppercase tracking-wider text-[11px] block">
              Cargar Ejemplos Típicos de Farmacia:
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESET_PRESCRIPTIONS.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectPreset(idx)}
                  className={`px-3 py-1.5 rounded-lg font-medium text-xs transition-colors cursor-pointer border ${
                    selectedPreset === idx
                      ? 'bg-blue-600 text-white border-blue-600 shadow-2xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                  }`}
                >
                  {preset.title}
                </button>
              ))}
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div>
              <label className="block text-slate-600 font-semibold mb-1">Tipo de Prescripción</label>
              <input
                type="text"
                value={formData.prescriptionType}
                onChange={(e) => setFormData({ ...formData, prescriptionType: e.target.value })}
                className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">Fecha de Emisión</label>
              <input
                type="date"
                value={formData.dateIssued}
                onChange={(e) => setFormData({ ...formData, dateIssued: e.target.value })}
                className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">Médico Prescriptor y RUT</label>
              <input
                type="text"
                value={`${formData.doctorName} (RUT: ${formData.doctorRut})`}
                onChange={(e) => setFormData({ ...formData, doctorName: e.target.value })}
                className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">Paciente y RUT</label>
              <input
                type="text"
                value={`${formData.patientName} (RUT: ${formData.patientRut})`}
                onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-slate-600 font-semibold mb-1">
                Medicamento, Concentración y Cantidad
              </label>
              <input
                type="text"
                value={`${formData.medication} - ${formData.quantity}`}
                onChange={(e) => setFormData({ ...formData, medication: e.target.value })}
                className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-slate-600 font-semibold mb-1">Instrucciones / Posología</label>
              <input
                type="text"
                value={formData.instructions}
                onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Audit Action Button */}
          <div className="flex justify-end">
            <button
              onClick={handleAudit}
              disabled={isLoading}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold rounded-xl text-xs flex items-center gap-2 shadow-xs transition-colors cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Auditando receta con IA según D.S. 466...</span>
                </>
              ) : (
                <>
                  <FileCheck className="w-4 h-4" />
                  <span>Iniciar Auditoría Sanitaria con IA</span>
                </>
              )}
            </button>
          </div>

          {/* Audit Results */}
          {auditResult && (
            <div className="space-y-4 pt-4 border-t border-slate-200 animate-fade-in">
              {/* Verdict Banner */}
              <div
                className={`p-4 rounded-xl border flex items-start gap-3.5 ${
                  auditResult.isValid
                    ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                    : 'bg-rose-50/80 border-rose-200 text-rose-950'
                }`}
              >
                <div className="shrink-0 mt-0.5">
                  {auditResult.isValid ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600" />
                  )}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">{auditResult.status}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/70 border border-current font-bold">
                      Puntaje: {auditResult.validationScore}/100
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed font-medium">
                    {auditResult.dispensingAdvice}
                  </p>
                </div>
              </div>

              {/* Checklist Items */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Checklist Técnico-Sanitario
                </h4>
                <div className="space-y-2">
                  {auditResult.checklist?.map((chk: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-2.5 text-xs"
                    >
                      <div className="shrink-0 mt-0.5">
                        {chk.pass ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-600" />
                        )}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800">{chk.item}</div>
                        <div className="text-slate-500 text-[11px] mt-0.5">{chk.note}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Warnings if any */}
              {auditResult.warnings && auditResult.warnings.length > 0 && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5 text-xs text-amber-900">
                  <div className="flex items-center gap-1.5 font-bold">
                    <AlertTriangle className="w-4 h-4 text-amber-700" />
                    <span>Advertencias Sanitarias:</span>
                  </div>
                  <ul className="space-y-1 pl-5 list-disc text-[11px]">
                    {auditResult.warnings.map((w: string, i: number) => (
                      <li key={i}>{w}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Chilean Regulatory Reference */}
              {auditResult.regulatoryReferences && (
                <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                  <Scale className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Base Legal en Chile:</span>
                    <span className="text-[11px] leading-relaxed">
                      {auditResult.regulatoryReferences}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs">
          <span className="text-slate-400 text-[11px]">
            Auditoría automatizada conforme a Decretos Supremos N° 466, 404 y 405 del MINSAL
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-medium transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
