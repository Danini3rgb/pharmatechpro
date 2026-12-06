import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Lock,
  FileText,
  CheckCircle2,
  Server,
  EyeOff,
  UserCheck,
  Scale,
  Database,
  Copy,
  Check,
  Mail,
  Smartphone,
  ExternalLink,
} from 'lucide-react';
import { MASTER_ADMIN_EMAIL } from '../context/SubscriptionContext';

interface DataProtectionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DataProtectionModal: React.FC<DataProtectionModalProps> = ({ isOpen, onClose }) => {
  const [copiedSummary, setCopiedSummary] = useState(false);

  if (!isOpen) return null;

  const handleCopySummary = () => {
    const summaryText = `PHARMATECH PRO — PRIVACIDAD Y MANEJO DE DATOS
1. Almacenamiento Local vs Nube:
   - En modo invitado o perfil de demostración local, tu progreso se guarda únicamente en este navegador (localStorage) y NO se sincroniza con Cloud Firestore.
   - Si inicias sesión real con Google (Firebase Auth), tu perfil, puntajes de simulacros y consultas didácticas se sincronizan en Cloud Firestore bajo tu UID.
2. Reglas de Acceso:
   - Las reglas de Firestore restringen la lectura y escritura de perfiles, evaluaciones y consultas al UID autenticado.
   - Si envías la encuesta de sugerencias o visitas la página, esos registros se envían como aportes agregados o anónimos según corresponda.
3. No ingresar datos de pacientes reales:
   - Nunca ingreses nombres reales, RUT, teléfonos, direcciones ni antecedentes que permitan identificar a un paciente en simulaciones o herramientas de IA.
4. Uso gratuito sin datos financieros:
   - La plataforma no solicita pagos, tarjetas ni claves bancarias.
Contacto: ${MASTER_ADMIN_EMAIL}`;

    navigator.clipboard.writeText(summaryText);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[90vh] flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="data-protection-modal-title"
      >
        {/* Header */}
        <div className="px-6 py-5 bg-linear-to-b from-teal-50 to-white border-b border-slate-100 flex items-start justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-xs shrink-0">
              <ShieldCheck className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2
                  id="data-protection-modal-title"
                  className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight"
                >
                  Privacidad y Manejo de Datos
                </h2>
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 border border-teal-200">
                  Local vs Firestore
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Qué se guarda en tu navegador, qué se sincroniza con Google y reglas de uso seguro
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            title="Cerrar ventana"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
          {/* Mandatory Patient Privacy Warning */}
          <div className="p-4 rounded-xl bg-amber-50 border-2 border-amber-300 flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs">
              <p className="font-bold text-amber-950 mb-0.5">
                Regla obligatoria: no ingreses datos que identifiquen a pacientes
              </p>
              <p className="text-amber-900">
                Esta plataforma es exclusivamente educativa. <strong>No ingreses nombres reales, RUT, teléfonos, direcciones, diagnósticos reales ni información clínica identificable de pacientes</strong> en formularios, casos o consultas con inteligencia artificial.
              </p>
            </div>
          </div>

          {/* 4 Clear Storage & Scope Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Pillar 1: LocalStorage */}
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800">
                  <Server className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
                  Qué queda solo en tu dispositivo (localStorage)
                </h3>
              </div>
              <p className="text-xs text-slate-600">
                Cuando navegas como invitado o usas un <strong>Perfil Local (Demo)</strong>, tus casos completados, flashcards, notas de simulacros, tiempo de estudio y ediciones del perfil permanecen únicamente en el almacenamiento local de tu navegador (<code>localStorage</code>) y <strong>no se envían ni sincronizan en Firestore</strong>.
              </p>
            </div>

            {/* Pillar 2: Cloud Firestore */}
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="p-1.5 rounded-lg bg-blue-100 text-blue-800">
                  <Database className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
                  Qué se sincroniza en Cloud Firestore
                </h3>
              </div>
              <p className="text-xs text-slate-600">
                Solo cuando inicias sesión real con <strong>Google (Firebase Auth)</strong> se sincronizan en Cloud Firestore tu ficha de usuario (<code>users/&#123;uid&#125;</code>), puntajes de simulacros (<code>evaluations</code>) y consultas de apoyo IA (<code>aiConsultations</code>), para mantener tu progreso entre dispositivos.
              </p>
            </div>

            {/* Pillar 3: Access Rules */}
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="p-1.5 rounded-lg bg-purple-100 text-purple-800">
                  <EyeOff className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
                  Control de acceso en Firestore y funciones anónimas
                </h3>
              </div>
              <p className="text-xs text-slate-600">
                Las reglas de Firestore exigen sesión autenticada y coincidencia de UID para leer o modificar registros personales de perfil y evaluaciones. Si decides enviar la encuesta de mejora, ese formulario guarda un aporte sin vincular datos clínicos personales.
              </p>
            </div>

            {/* Pillar 4: No Financial Data & Usage Scope */}
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="p-1.5 rounded-lg bg-teal-100 text-teal-800">
                  <Lock className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
                  Sin datos financieros y enlace compartible
                </h3>
              </div>
              <p className="text-xs text-slate-600">
                La plataforma es gratuita y no solicita números de tarjeta ni claves bancarias. Los códigos QR y enlaces compartibles solo abren la aplicación o vista de estudio; no verifican identidad ni acreditan estudios.
              </p>
            </div>
          </div>

          {/* Technical Details Callout */}
          <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
            <h4 className="font-bold text-slate-900 text-xs flex items-center gap-2 mb-2">
              <Lock className="w-3.5 h-3.5 text-teal-600" />
              <span>Alcance y Limitaciones del Almacenamiento</span>
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <span className="text-teal-700 font-bold shrink-0">•</span>
                <span><strong>Perfiles Locales / Demo:</strong> No tienen respaldo en la nube; si borras los datos del navegador o cambias de equipo, ese historial local se perderá.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-700 font-bold shrink-0">•</span>
                <span><strong>Consultas con IA:</strong> Las peticiones enviadas a los asistentes educativos se procesan a través del servidor de la app hacia los modelos configurados; por ello es indispensable no incluir datos identificatorios de personas reales.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-700 font-bold shrink-0">•</span>
                <span><strong>Solicitudes sobre tus registros:</strong> Si utilizaste sesión de Google y deseas revisar o solicitar la eliminación de registros asociados a tu cuenta, puedes escribir al administrador.</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="p-3.5 rounded-xl bg-teal-50/60 border border-teal-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div>
              <p className="font-bold text-teal-950">
                ¿Dudas sobre tus datos o solicitud de eliminación de registros?
              </p>
              <p className="text-teal-800">
                Puedes contactar al administrador responsable de la plataforma.
              </p>
            </div>
            <a
              href={`mailto:${MASTER_ADMIN_EMAIL}?subject=Consulta%20sobre%20Manejo%20de%20Datos%20PharmaTech`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-semibold shadow-xs transition-colors shrink-0"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{MASTER_ADMIN_EMAIL}</span>
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <button
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            {copiedSummary ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700 font-bold">Resumen Copiado al Portapapeles</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-400" />
                <span>Copiar resumen de manejo de datos</span>
              </>
            )}
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold transition-colors shadow-xs cursor-pointer"
          >
            Entendido, gracias
          </button>
        </div>
      </div>
    </div>
  );
};
