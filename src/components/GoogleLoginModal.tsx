import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  UserCheck,
  ArrowRight,
  School,
  Building2,
  AlertCircle,
  Lock,
  Crown,
  Info,
  AlertTriangle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// Official multi-color Google SVG icon
export const GoogleIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      fill="#EA4335"
    />
  </svg>
);

interface GoogleLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GoogleLoginModal: React.FC<GoogleLoginModalProps> = ({ isOpen, onClose }) => {
  const { user, isGoogleSession, loginDemoProfile, logout, signInWithGooglePopup, isFirebaseLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<'detected' | 'custom' | 'instituciones'>('detected');
  const [customEmail, setCustomEmail] = useState('');
  const [customName, setCustomName] = useState('');
  const [customRole, setCustomRole] = useState('Participante (Perfil Demo Local)');
  const [customInstitution, setCustomInstitution] = useState('Entorno de práctica local (Ficticio)');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const fictionalDemoProfiles = [
    {
      email: 'demo.hospital@ejemplo.local',
      name: 'Perfil Demo 1 (Simulación Hospitalaria)',
      role: 'Rol ficticio: Práctica de Farmacia Hospitalaria',
      institution: 'Entorno de demostración ficticio (Solo local)',
      type: 'Demo Local',
      icon: Building2,
    },
    {
      email: 'demo.estudiante@ejemplo.local',
      name: 'Perfil Demo 2 (Simulación Estudiantil)',
      role: 'Rol ficticio: Estudiante en Práctica',
      institution: 'Entorno de estudio ficticio (Solo local)',
      type: 'Demo Local',
      icon: School,
    },
    {
      email: 'demo.comunitario@ejemplo.local',
      name: 'Perfil Demo 3 (Simulación Comunitaria)',
      role: 'Rol ficticio: Atención de Mostrador',
      institution: 'Entorno de práctica ficticio (Solo local)',
      type: 'Demo Local',
      icon: ShieldCheck,
    },
  ];

  const handleOfficialGoogleLogin = async () => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      await signInWithGooglePopup();
      setIsLoading(false);
      onClose();
    } catch (err: any) {
      setIsLoading(false);
      setErrorMessage(err?.message || 'Error al conectar con Google. Por favor intenta de nuevo.');
    }
  };

  const handleDemoProfileSelect = (email: string, name: string, role: string, inst: string, avatar?: string) => {
    if (email.toLowerCase().trim() === 'dgonzalezcampos03@gmail.com') {
      setErrorMessage('La cuenta del Fundador requiere autenticación oficial mediante el botón de Google.');
      return;
    }
    setIsLoading(true);
    setErrorMessage('');
    setTimeout(() => {
      loginDemoProfile(email, name, role, inst, avatar);
      setIsLoading(false);
      onClose();
    }, 250);
  };

  const handleCustomDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedIdentifier = customEmail.trim();
    if (!cleanedIdentifier) {
      setErrorMessage('Por favor ingresa un alias o correo ficticio para tu perfil local de demostración.');
      return;
    }
    if (cleanedIdentifier.toLowerCase() === 'dgonzalezcampos03@gmail.com') {
      setErrorMessage('Por seguridad, la cuenta del Fundador requiere autenticación oficial mediante el botón "Continuar con Google".');
      return;
    }
    const normalizedDemoId = cleanedIdentifier.includes('@') ? cleanedIdentifier : `${cleanedIdentifier}@ejemplo.local`;
    setIsLoading(true);
    setTimeout(() => {
      loginDemoProfile(normalizedDemoId, customName || undefined, customRole, customInstitution);
      setIsLoading(false);
      onClose();
    }, 250);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="google-login-title"
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-5 bg-linear-to-b from-slate-50 to-white border-b border-slate-100">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-center">
                <GoogleIcon className="w-6 h-6" />
              </div>
              <div>
                <h2 id="google-login-title" className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                  <span>Acceso y Perfiles de Estudio</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Usa Google oficial (Firestore) o elige un perfil local de demostración (solo navegador)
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

          {/* Current Session Indicator */}
          {user && (
            <div
              className={`mt-4 p-3 rounded-xl border flex items-center justify-between text-xs ${
                isGoogleSession
                  ? 'bg-teal-50/80 border-teal-200/90'
                  : 'bg-amber-50/80 border-amber-200/90'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className={`w-7 h-7 rounded-full border shrink-0 ${
                    isGoogleSession ? 'border-teal-300' : 'border-amber-300'
                  }`}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className={`font-semibold truncate ${isGoogleSession ? 'text-teal-900' : 'text-amber-950'}`}>
                      {user.name}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.2 rounded font-bold ${
                        isGoogleSession
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-200/80 text-amber-950'
                      }`}
                    >
                      {isGoogleSession ? 'Google Verificada' : 'Demo Local'}
                    </span>
                  </div>
                  <div className="text-slate-600 font-mono text-[11px] truncate">{user.email}</div>
                </div>
              </div>
              <button
                onClick={() => logout()}
                className="px-2.5 py-1 text-slate-600 hover:text-red-700 hover:bg-white rounded-md font-medium border border-slate-200 transition-colors cursor-pointer shrink-0 ml-2"
              >
                Salir
              </button>
            </div>
          )}

          {/* Honest Privacy & Data Scope Notice */}
          <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-xs">
            <Info className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
            <div className="text-[11px] text-slate-700 leading-snug">
              <span className="font-bold text-slate-900">Almacenamiento:</span> Solo el acceso real con{' '}
              <strong>Google (Firebase Auth)</strong> sincroniza tu perfil y progreso en Cloud Firestore. Los perfiles locales o demo se guardan únicamente en este navegador. <strong>No ingreses datos de pacientes reales.</strong>
            </div>
          </div>

          {/* Selection tabs */}
          <div className="flex items-center gap-1.5 mt-4 bg-slate-100/90 p-1 rounded-xl text-xs font-medium text-slate-600">
            <button
              onClick={() => { setActiveTab('detected'); setErrorMessage(''); }}
              className={`flex-1 py-1.5 px-2.5 rounded-lg transition-all cursor-pointer text-center ${
                activeTab === 'detected'
                  ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                  : 'hover:text-slate-900'
              }`}
            >
              Google (Firestore)
            </button>
            <button
              onClick={() => { setActiveTab('custom'); setErrorMessage(''); }}
              className={`flex-1 py-1.5 px-2.5 rounded-lg transition-all cursor-pointer text-center ${
                activeTab === 'custom'
                  ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                  : 'hover:text-slate-900'
              }`}
            >
              Perfil Local (Demo)
            </button>
            <button
              onClick={() => { setActiveTab('instituciones'); setErrorMessage(''); }}
              className={`flex-1 py-1.5 px-2.5 rounded-lg transition-all cursor-pointer text-center ${
                activeTab === 'instituciones'
                  ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                  : 'hover:text-slate-900'
              }`}
            >
              Perfiles Demo
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {/* TAB 1: Official Google Account */}
          {activeTab === 'detected' && (
            <div className="space-y-4">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Autenticación Real con Google y Firebase
              </div>

              {user && isGoogleSession ? (
                <div className="p-4 rounded-xl border border-teal-500 bg-teal-50/40 space-y-3">
                  <div className="flex items-start gap-3.5">
                    <img
                      src={user.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=0d9488&color=ffffff&bold=true`}
                      alt={user.name}
                      className="w-12 h-12 rounded-full border-2 border-white shadow-xs shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-bold text-slate-900 text-sm truncate">{user.name}</span>
                        {user.email.toLowerCase().trim() === 'dgonzalezcampos03@gmail.com' ? (
                          <span className="px-1.5 py-0.5 text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300 rounded font-mono inline-flex items-center gap-1">
                            <Crown className="w-3 h-3 text-amber-600" />
                            Fundador Máster (Verificado)
                          </span>
                        ) : (
                          <span className="px-1.5 py-0.5 text-[10px] font-bold bg-teal-100 text-teal-900 border border-teal-300 rounded font-mono">
                            Cuenta Google Verificada
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-600 font-mono truncate">{user.email}</div>
                      <div className="text-[11px] text-teal-700 font-medium truncate mt-0.5">{user.role}</div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-teal-200/60 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-teal-800 font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                      Progreso sincronizado en Cloud Firestore
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-red-50 hover:text-red-700 hover:border-red-300 text-xs text-slate-700 font-semibold transition-colors cursor-pointer"
                    >
                      Cerrar Sesión
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-5 rounded-2xl border-2 border-teal-500/80 bg-linear-to-b from-teal-50/40 via-white to-slate-50 text-center space-y-4 shadow-sm">
                  {user && !isGoogleSession && (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 text-left flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>
                        Actualmente estás usando el perfil local de demostración <strong>{user.name}</strong>. No está autenticado con Google ni sincronizado con Firestore.
                      </span>
                    </div>
                  )}

                  <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 shadow-sm mx-auto flex items-center justify-center">
                    <GoogleIcon className="w-8 h-8" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-bold text-slate-900 text-base">
                      Iniciar Sesión Real con Google
                    </h3>
                    <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                      Conéctate mediante Firebase Authentication (OAuth 2.0) para guardar tu resumen de progreso, evaluaciones y consultas de IA en Cloud Firestore bajo tu UID.
                    </p>
                  </div>

                  {errorMessage && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2 text-left animate-fade-in">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
                      <span className="leading-snug">{errorMessage}</span>
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={isLoading || isFirebaseLoading}
                    onClick={handleOfficialGoogleLogin}
                    className="w-full flex items-center justify-center gap-3 px-5 py-3.5 bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-50"
                  >
                    {isFirebaseLoading || isLoading ? (
                      <span className="flex items-center gap-2">
                        <span className="inline-block animate-spin">⏳</span>
                        <span>Conectando con Google...</span>
                      </span>
                    ) : (
                      <>
                        <GoogleIcon className="w-5 h-5 bg-white rounded-full p-0.5" />
                        <span>Continuar con Google</span>
                      </>
                    )}
                  </button>

                  <div className="pt-2 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                    <ShieldCheck className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>Autenticación oficial OAuth 2.0 & Firebase Auth</span>
                  </div>
                </div>
              )}

              {/* Data storage note */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-800 font-medium">
                  <Lock className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>Manejo de datos y regla de no ingresar datos de pacientes</span>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-500">
                  Las reglas de seguridad de Firestore limitan la lectura y escritura de tus documentos al UID autenticado. Evita ingresar nombres reales de pacientes, RUT o datos clínicos identificables en la plataforma.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: Local Demo Profile (Personalizado) */}
          {activeTab === 'custom' && (
            <form onSubmit={handleCustomDemoSubmit} className="space-y-4">
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950 leading-snug">
                <strong>Perfil Local de Demostración:</strong> Este modo guarda los datos únicamente en tu navegador (<code className="font-mono">localStorage</code>). No corresponde a una cuenta Google, no verifica identidad ni sincroniza con Cloud Firestore.
              </div>

              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Alias o Correo Ficticio de Demostración *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={customEmail}
                    onChange={(e) => setCustomEmail(e.target.value)}
                    placeholder="perfil.demo@ejemplo.local"
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-hidden"
                  />
                  <div className="absolute left-3 top-2.5 text-slate-400">
                    <UserCheck className="w-4 h-4" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nombre o Alias para Simulacros (Opcional)
                </label>
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="Ej: Perfil de Práctica 1"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Rol de Práctica (Simulación)
                  </label>
                  <select
                    value={customRole}
                    onChange={(e) => setCustomRole(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 outline-hidden bg-white"
                  >
                    <option value="Participante (Perfil Demo Local)">Participante (Demo Local)</option>
                    <option value="Estudiante en Práctica (Simulación)">Estudiante en Práctica (Simulación)</option>
                    <option value="Práctica de Farmacia Hospitalaria (Demo)">Práctica Hospitalaria (Demo)</option>
                    <option value="Práctica de Farmacia Comunitaria (Demo)">Práctica Comunitaria (Demo)</option>
                    <option value="Revisión Docente (Demo)">Revisión Docente (Demo)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Contexto de Práctica (Opcional)
                  </label>
                  <input
                    type="text"
                    value={customInstitution}
                    onChange={(e) => setCustomInstitution(e.target.value)}
                    placeholder="Entorno ficticio o sin institución"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 outline-hidden"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer disabled:opacity-50 mt-2"
              >
                <UserCheck className="w-4 h-4" />
                <span>{isLoading ? 'Activando perfil local...' : 'Usar Perfil Local de Demostración'}</span>
              </button>
            </form>
          )}

          {/* TAB 3: Fictional Demo Profiles */}
          {activeTab === 'instituciones' && (
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950 leading-snug">
                <strong>Perfiles Ficticios de Ejemplo:</strong> Datos simulados exclusivamente locales para explorar la interfaz. No pertenecen a personas ni instituciones reales y no sincronizan con Google ni Firestore.
              </div>

              <div className="space-y-2.5">
                {fictionalDemoProfiles.map((acc) => {
                  const Icon = acc.icon;
                  return (
                    <div
                      key={acc.email}
                      onClick={() =>
                        handleDemoProfileSelect(acc.email, acc.name, acc.role, acc.institution)
                      }
                      className="p-3 rounded-xl border border-slate-200 hover:border-amber-400 hover:bg-amber-50/30 transition-all cursor-pointer flex items-center justify-between gap-3 group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-slate-100 group-hover:bg-amber-100 text-slate-700 group-hover:text-amber-800 flex items-center justify-center shrink-0 transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-900 text-xs truncate">
                              {acc.name}
                            </span>
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-100 text-amber-900 font-mono font-bold">
                              {acc.type}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 font-mono truncate">
                            {acc.email}
                          </div>
                          <div className="text-[10px] text-slate-600 font-medium truncate">
                            {acc.role}
                          </div>
                        </div>
                      </div>

                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-700 group-hover:translate-x-0.5 transition-all shrink-0" />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Official Google Sign-In shortcut from Demo tabs */}
          {activeTab !== 'detected' && !isGoogleSession && (
            <div className="mt-5 pt-4 border-t border-slate-100">
              <button
                type="button"
                disabled={isLoading || isFirebaseLoading}
                onClick={handleOfficialGoogleLogin}
                className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 bg-white hover:bg-slate-50 active:bg-slate-100 border border-slate-300 text-slate-700 rounded-xl text-xs font-semibold shadow-2xs hover:shadow-xs transition-all cursor-pointer disabled:opacity-50"
              >
                <GoogleIcon className="w-4 h-4" />
                <span>¿Prefieres sincronizar en la nube? Iniciar sesión real con Google</span>
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span>Firebase Auth · Modo local sin registro obligatorio</span>
          </div>
          <button
            onClick={onClose}
            className="hover:text-slate-800 underline transition-colors cursor-pointer"
          >
            Continuar como invitado
          </button>
        </div>
      </div>
    </div>
  );
};
