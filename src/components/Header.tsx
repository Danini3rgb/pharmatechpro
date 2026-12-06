import React, { useState, useRef, useEffect } from 'react';
import {
  Smartphone,
  User,
  LogOut,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  Building2,
  RefreshCw,
  Crown,
  Share2,
  Check,
  Globe,
  GraduationCap,
  Eye,
  ShieldAlert,
  Scale,
  MessageSquareHeart,
  Wrench,
  Film,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSubscription } from '../context/SubscriptionContext';
import { GoogleIcon } from './GoogleLoginModal';

interface HeaderProps {
  activeTab: 'inicio' | 'casos' | 'lecciones' | 'estudiantes' | 'evaluaciones' | 'herramientas' | 'encuesta' | 'perfil' | 'comunidad';
  setActiveTab: (tab: 'inicio' | 'casos' | 'lecciones' | 'estudiantes' | 'evaluaciones' | 'herramientas' | 'encuesta' | 'perfil' | 'comunidad') => void;
  onOpenPreceptor: () => void;
  onOpenInteractions?: () => void;
  onOpenPrescriptionAuditor?: () => void;
  onOpenInstallModal?: () => void;
  onShareWeb?: () => void;
  copiedLink?: boolean;
  onOpenVisitsCounter?: () => void;
  onOpenAIPrecautions?: () => void;
  onOpenChileanStandards?: () => void;
  onOpenDataProtection?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenPreceptor,
  onOpenInteractions,
  onOpenPrescriptionAuditor,
  onOpenInstallModal,
  onShareWeb,
  copiedLink,
  onOpenVisitsCounter,
  onOpenAIPrecautions,
  onOpenChileanStandards,
  onOpenDataProtection,
}) => {
  const { user, isGoogleSession, openLoginModal, switchAccount, logout } = useAuth();
  const { isMasterAdmin, openSubscriptionModal } = useSubscription();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
      if (moreMenuRef.current && !moreMenuRef.current.contains(event.target as Node)) {
        setIsMoreMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 w-full max-w-full">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between gap-2 sm:gap-4 lg:gap-6 h-16 min-w-0">
          {/* Zone 1: Single text element wordmark + Web Platform Badge */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 min-w-0">
            <button
              onClick={() => setActiveTab('inicio')}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg overflow-hidden flex items-center justify-center shadow-xs hover:opacity-90 transition-opacity cursor-pointer shrink-0 border border-slate-200 bg-slate-950"
              title="Ir a Portada Principal — PharmaTech Pro"
            >
              <img
                src="/pharmatech_app_badge.png"
                alt="Logotipo Oficial PharmaTech"
                className="w-full h-full object-contain"
                width={36}
                height={36}
                loading="eager"
              />
            </button>
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('inicio');
              }}
              className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap hover:text-teal-700 transition-colors font-display"
              title="PharmaTech Pro — Plataforma Web TENS Farmacia"
            >
              PharmaTech<span className="hidden sm:inline"> Pro</span>
            </a>
            <span className="hidden 2xl:inline-flex items-center gap-1 text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200" title="Compatible con todos los navegadores web modernos">
              <Globe className="w-3 h-3 text-teal-600" />
              <span>Aplicación Web</span>
            </span>
            {onOpenDataProtection && (
              <button
                onClick={onOpenDataProtection}
                className="hidden xl:inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200/90 transition-colors cursor-pointer shadow-2xs"
                title="Información sobre almacenamiento local, Firestore y privacidad"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Privacidad y Datos</span>
              </button>
            )}
          </div>

          {/* Zone 2: Navigation links with progressive responsiveness and "Más" dropdown on medium screens */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 xl:gap-3.5 2xl:gap-5 text-xs xl:text-sm font-medium text-slate-600 shrink-0">
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('inicio');
              }}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap px-1 xl:px-1.5 py-1 rounded-md pb-0.5 border-b-2 cursor-pointer flex items-center gap-1 ${
                activeTab === 'inicio'
                  ? 'text-teal-700 border-teal-600 font-semibold'
                  : 'border-transparent text-slate-600'
              }`}
            >
              <span>Portada</span>
            </a>
            <a
              href="#casos"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('casos');
              }}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap px-1 xl:px-1.5 py-1 rounded-md pb-0.5 border-b-2 cursor-pointer ${
                activeTab === 'casos'
                  ? 'text-teal-700 border-teal-600 font-semibold'
                  : 'border-transparent text-slate-600'
              }`}
            >
              <span>Simulador<span className="hidden xl:inline"> Clínico</span></span>
            </a>
            <a
              href="#lecciones"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('lecciones');
              }}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap px-1 xl:px-1.5 py-1 rounded-md pb-0.5 border-b-2 cursor-pointer ${
                activeTab === 'lecciones'
                  ? 'text-teal-700 border-teal-600 font-semibold'
                  : 'border-transparent text-slate-600'
              }`}
            >
              <span>Lecciones<span className="hidden xl:inline"> BPD</span></span>
            </a>
            <a
              href="#estudiantes"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('estudiantes');
              }}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap px-1 xl:px-1.5 py-1 rounded-md pb-0.5 border-b-2 cursor-pointer flex items-center gap-1 ${
                activeTab === 'estudiantes'
                  ? 'text-blue-700 border-blue-600 font-semibold'
                  : 'border-transparent text-slate-600'
              }`}
            >
              <span><span className="hidden xl:inline">Zona </span>Estudiantes</span>
              <span className="hidden xl:inline-block text-[10px] font-mono px-1 py-0.2 rounded bg-blue-100 text-blue-800 font-bold">
                TENS
              </span>
            </a>
            <a
              href="#evaluaciones"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('evaluaciones');
              }}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap px-1 xl:px-1.5 py-1 rounded-md pb-0.5 border-b-2 cursor-pointer ${
                activeTab === 'evaluaciones'
                  ? 'text-teal-700 border-teal-600 font-semibold'
                  : 'border-transparent text-slate-600'
              }`}
            >
              Evaluaciones
            </a>
            <a
              href="#herramientas"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('herramientas');
              }}
              className={`hidden lg:inline-flex hover:text-slate-900 transition-colors whitespace-nowrap px-1 xl:px-1.5 py-1 rounded-md pb-0.5 border-b-2 cursor-pointer ${
                activeTab === 'herramientas'
                  ? 'text-teal-700 border-teal-600 font-semibold'
                  : 'border-transparent text-slate-600'
              }`}
            >
              Herramientas
            </a>
            <a
              href="#encuesta"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('encuesta');
              }}
              className={`hidden lg:inline-flex hover:text-slate-900 transition-colors whitespace-nowrap px-1 xl:px-1.5 py-1 rounded-md pb-0.5 border-b-2 cursor-pointer items-center gap-1 ${
                activeTab === 'encuesta'
                  ? 'text-rose-700 border-rose-600 font-semibold'
                  : 'border-transparent text-slate-600'
              }`}
              title="Encuesta y sugerencias de PharmaTech"
            >
              <MessageSquareHeart className="w-3.5 h-3.5 text-rose-500 shrink-0" />
              <span>Encuesta<span className="hidden xl:inline"> y sugerencias</span></span>
            </a>
            <a
              href="#perfil"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('perfil');
              }}
              className={`hidden lg:inline-flex hover:text-slate-900 transition-colors whitespace-nowrap px-1 xl:px-1.5 py-1 rounded-md pb-0.5 border-b-2 cursor-pointer ${
                activeTab === 'perfil'
                  ? 'text-teal-700 border-teal-600 font-semibold'
                  : 'border-transparent text-slate-600'
              }`}
            >
              <span><span className="hidden xl:inline">Mi </span>Perfil</span>
            </a>
            <a
              href="#comunidad"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('comunidad');
              }}
              className={`hidden lg:inline-flex hover:text-slate-900 transition-colors whitespace-nowrap px-1 xl:px-1.5 py-1 rounded-md pb-0.5 border-b-2 cursor-pointer items-center gap-1 ${
                activeTab === 'comunidad'
                  ? 'text-teal-700 border-teal-600 font-semibold'
                  : 'border-transparent text-slate-600'
              }`}
              title="Redes Sociales Oficiales y Reels Educativos TENS"
            >
              <Film className="w-3.5 h-3.5 text-teal-600 shrink-0" />
              <span>Comunidad</span>
            </a>

            {/* Menu "Más" on medium tablets (768px - 1023px) so all sections remain accessible without breaking the header width */}
            <div className="relative lg:hidden" ref={moreMenuRef}>
              <button
                onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                className={`hover:text-slate-900 transition-colors whitespace-nowrap px-1.5 py-1 rounded-md pb-0.5 border-b-2 cursor-pointer flex items-center gap-1 ${
                  ['herramientas', 'encuesta', 'perfil', 'comunidad'].includes(activeTab)
                    ? 'text-teal-700 border-teal-600 font-semibold'
                    : 'border-transparent text-slate-600'
                }`}
                aria-expanded={isMoreMenuOpen}
                title="Más secciones y herramientas"
              >
                <span>
                  {activeTab === 'herramientas'
                    ? 'Herramientas'
                    : activeTab === 'encuesta'
                    ? 'Encuesta'
                    : activeTab === 'perfil'
                    ? 'Mi Perfil'
                    : activeTab === 'comunidad'
                    ? 'Comunidad'
                    : 'Más'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 shrink-0" />
              </button>

              {isMoreMenuOpen && (
                <div className="absolute left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-fade-in text-xs">
                  <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Otras secciones
                  </div>
                  <button
                    onClick={() => {
                      setIsMoreMenuOpen(false);
                      setActiveTab('comunidad');
                    }}
                    className={`w-full px-3.5 py-2 text-left flex items-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer ${
                      activeTab === 'comunidad' ? 'text-teal-700 font-semibold bg-teal-50/50' : 'text-slate-700'
                    }`}
                  >
                    <Film className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>Comunidad Oficial & Reels</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsMoreMenuOpen(false);
                      setActiveTab('herramientas');
                    }}
                    className={`w-full px-3.5 py-2 text-left flex items-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer ${
                      activeTab === 'herramientas' ? 'text-teal-700 font-semibold bg-teal-50/50' : 'text-slate-700'
                    }`}
                  >
                    <Wrench className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>Herramientas Farmacéuticas</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsMoreMenuOpen(false);
                      setActiveTab('encuesta');
                    }}
                    className={`w-full px-3.5 py-2 text-left flex items-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer ${
                      activeTab === 'encuesta' ? 'text-rose-700 font-semibold bg-rose-50/50' : 'text-slate-700'
                    }`}
                  >
                    <MessageSquareHeart className="w-4 h-4 text-rose-500 shrink-0" />
                    <span>Encuesta y sugerencias</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsMoreMenuOpen(false);
                      setActiveTab('perfil');
                    }}
                    className={`w-full px-3.5 py-2 text-left flex items-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer ${
                      activeTab === 'perfil' ? 'text-teal-700 font-semibold bg-teal-50/50' : 'text-slate-700'
                    }`}
                  >
                    <User className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>Mi Perfil y Logros</span>
                  </button>

                  <div className="border-t border-slate-100 my-1"></div>
                  <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Herramientas Clínicas
                  </div>
                  {onOpenInteractions && (
                    <button
                      onClick={() => {
                        setIsMoreMenuOpen(false);
                        onOpenInteractions();
                      }}
                      className="w-full px-3.5 py-2 text-left flex items-center gap-2 hover:bg-slate-50 text-teal-800 transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-teal-600 shrink-0" />
                      <span>Interacciones Clínicas IA</span>
                    </button>
                  )}
                  {onOpenPrescriptionAuditor && (
                    <button
                      onClick={() => {
                        setIsMoreMenuOpen(false);
                        onOpenPrescriptionAuditor();
                      }}
                      className="w-full px-3.5 py-2 text-left flex items-center gap-2 hover:bg-slate-50 text-blue-800 transition-colors cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>Auditor Recetas D.S. 466</span>
                    </button>
                  )}
                  {onShareWeb && (
                    <button
                      onClick={() => {
                        setIsMoreMenuOpen(false);
                        onShareWeb();
                      }}
                      className="w-full px-3.5 py-2 text-left flex items-center gap-2 hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
                    >
                      <Share2 className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>{copiedLink ? '¡Enlace Copiado!' : 'Compartir Web'}</span>
                    </button>
                  )}
                  {onOpenDataProtection && (
                    <button
                      onClick={() => {
                        setIsMoreMenuOpen(false);
                        onOpenDataProtection();
                      }}
                      className="w-full px-3.5 py-2 text-left flex items-center gap-2 hover:bg-emerald-50 text-emerald-900 transition-colors cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Privacidad y Manejo de Datos</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Actions + Google Login Button / Profile */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-2.5 shrink-0">
            {/* Web Share / Copy Link Button */}
            {onShareWeb && (
              <button
                onClick={onShareWeb}
                className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-medium transition-colors cursor-pointer shadow-2xs"
                title="Compartir o copiar enlace de esta página web"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700 font-bold">¡Copiado!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5 text-slate-500" />
                    <span>Compartir</span>
                  </>
                )}
              </button>
            )}

            {/* Subscription Status Badge / Upgrade CTA */}
            {isMasterAdmin ? (
              <div className="flex items-center gap-1">
                <button
                  onClick={onOpenVisitsCounter}
                  className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl bg-linear-to-r from-amber-500/20 to-amber-600/20 hover:from-amber-500/30 hover:to-amber-600/30 border border-amber-400/60 text-amber-950 text-xs font-bold transition-all shadow-2xs cursor-pointer hover:scale-[1.02]"
                  title="Mostrador Oficial de Visitas en Vivo (Exclusivo Fundador dgonzalezcampos03@gmail.com)"
                >
                  <Eye className="w-3.5 h-3.5 text-amber-700 animate-pulse shrink-0" />
                  <span className="hidden sm:inline">Visitas</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping ml-0.5 shrink-0" title="En Vivo" />
                </button>
                <div
                  className="hidden 2xl:inline-flex items-center gap-1 px-2 py-1 rounded-xl bg-amber-100/70 border border-amber-300/70 text-amber-900 text-[11px] font-bold"
                  title="Cuenta Máster Fundador (dgonzalezcampos03@gmail.com) con acceso completo a todas las características"
                >
                  <Crown className="w-3 h-3 text-amber-600" />
                  <span>Fundador</span>
                </div>
              </div>
            ) : (
              <button
                onClick={() => openSubscriptionModal('Información de Acceso Educativo Gratuito')}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold shadow-2xs cursor-pointer hover:bg-teal-100 transition-colors"
                title="Acceso Educativo Abierto TENS · 100% Gratuito y Libre"
              >
                <GraduationCap className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span className="hidden xl:inline">Acceso Gratuito TENS</span>
                <span className="xl:hidden">Gratis</span>
              </button>
            )}

            {/* Google Authentication Control */}
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-1.5 p-1 sm:px-2 sm:py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200/90 rounded-xl transition-all cursor-pointer text-left shadow-2xs group"
                  aria-expanded={isDropdownOpen}
                  title={isGoogleSession ? 'Cuenta Google verificada (Firestore activo)' : 'Perfil local de demostración (sin Google ni Firestore)'}
                >
                  <div className="relative shrink-0">
                    <img
                      src={user.avatarUrl}
                      alt={user.name}
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border object-cover ${
                        isGoogleSession ? 'border-teal-400' : 'border-amber-400'
                      }`}
                    />
                    {isGoogleSession ? (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-white shadow-2xs flex items-center justify-center p-0.5">
                        <GoogleIcon className="w-2.5 h-2.5" />
                      </div>
                    ) : (
                      <span
                        className="absolute -bottom-0.5 -right-0.5 px-1 rounded bg-amber-500 text-[8px] font-mono font-bold text-white shadow-2xs"
                        title="Perfil Demo Local"
                      >
                        D
                      </span>
                    )}
                  </div>

                  <div className="hidden xl:block text-left min-w-0 max-w-[115px]">
                    <div className="text-xs font-bold text-slate-800 truncate leading-tight">
                      {user.name}
                    </div>
                    <div
                      className={`text-[10px] font-mono truncate leading-tight ${
                        isGoogleSession ? 'text-teal-700' : 'text-amber-700 font-semibold'
                      }`}
                    >
                      {isGoogleSession ? (isMasterAdmin ? 'Máster VIP' : 'Google · Nube') : 'Perfil Demo Local'}
                    </div>
                  </div>

                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 shrink-0 hidden sm:block" />
                </button>

                {/* Account Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-fade-in">
                    <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/50">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={user.avatarUrl}
                          alt={user.name}
                          className={`w-10 h-10 rounded-full border ${
                            isGoogleSession ? 'border-teal-300' : 'border-amber-300'
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-slate-900 truncate flex items-center gap-1.5">
                            <span>{user.name}</span>
                            <span
                              className={`w-2 h-2 rounded-full shrink-0 ${
                                isGoogleSession ? 'bg-emerald-500' : 'bg-amber-500'
                              }`}
                              title={isGoogleSession ? 'Google Verificada' : 'Demo Local'}
                            ></span>
                          </div>
                          <div className="text-[11px] text-slate-600 font-mono truncate">
                            {user.email}
                          </div>
                          <div className="text-[10px] font-medium truncate mt-0.5 text-slate-600">
                            {isGoogleSession
                              ? 'Cuenta Google verificada · Firestore'
                              : 'Perfil local de demostración (Sin Firestore)'}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Subscription Status Banner inside dropdown */}
                    <div className="px-4 py-2 border-b border-slate-100 bg-slate-50 text-[11px]">
                      {isMasterAdmin ? (
                        <div className="flex items-center gap-1.5 text-amber-900 font-bold">
                          <Crown className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>Acceso Máster Fundador Vitalicio</span>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between gap-1 text-teal-900 font-semibold">
                          <span className="flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                            Acceso Educativo Abierto
                          </span>
                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 font-bold">
                            100% Gratuito
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="py-1 text-xs text-slate-700">
                      <button
                        onClick={() => {
                          setIsDropdownOpen(false);
                          setActiveTab('perfil');
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <User className="w-4 h-4 text-slate-500" />
                        <span>Ver mi perfil y logros</span>
                      </button>

                      <button
                        onClick={() => {
                          setIsDropdownOpen(false);
                          setActiveTab('encuesta');
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-rose-50/70 text-rose-900 flex items-center gap-2.5 transition-colors cursor-pointer font-medium"
                      >
                        <MessageSquareHeart className="w-4 h-4 text-rose-500" />
                        <span>Encuesta y sugerencias</span>
                      </button>

                      <button
                        onClick={() => {
                          setIsDropdownOpen(false);
                          setActiveTab('herramientas');
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2.5 transition-colors cursor-pointer text-slate-800"
                      >
                        <Wrench className="w-4 h-4 text-slate-500" />
                        <span>Herramientas Farmacéuticas</span>
                      </button>

                      <button
                        onClick={() => {
                          setIsDropdownOpen(false);
                          setActiveTab('comunidad');
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2.5 transition-colors cursor-pointer text-slate-800"
                      >
                        <Film className="w-4 h-4 text-teal-600" />
                        <span>Comunidad Oficial & Reels</span>
                      </button>

                      <button
                        onClick={() => {
                          setIsDropdownOpen(false);
                          openSubscriptionModal('Información de Acceso Educativo Gratuito');
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2.5 transition-colors cursor-pointer text-slate-800"
                      >
                        <GraduationCap className="w-4 h-4 text-teal-600" />
                        <span>Información de Acceso Gratuito</span>
                      </button>

                      {onShareWeb && (
                        <button
                          onClick={() => {
                            setIsDropdownOpen(false);
                            onShareWeb();
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2.5 transition-colors cursor-pointer text-slate-800"
                        >
                          <Share2 className="w-4 h-4 text-slate-500" />
                          <span>{copiedLink ? '¡Enlace Copiado!' : 'Compartir o Copiar Enlace Web'}</span>
                        </button>
                      )}

                      {onOpenInteractions && (
                        <button
                          onClick={() => {
                            setIsDropdownOpen(false);
                            onOpenInteractions();
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-teal-50/70 text-teal-900 flex items-center gap-2.5 transition-colors cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4 text-teal-600" />
                          <span>Interacciones Clínicas (IA & PubChem)</span>
                        </button>
                      )}

                      {onOpenPrescriptionAuditor && (
                        <button
                          onClick={() => {
                            setIsDropdownOpen(false);
                            onOpenPrescriptionAuditor();
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-blue-50/70 text-blue-900 flex items-center gap-2.5 transition-colors cursor-pointer"
                        >
                          <ShieldCheck className="w-4 h-4 text-blue-600" />
                          <span>Auditor Sanitario de Recetas D.S. 466</span>
                        </button>
                      )}

                      {isMasterAdmin && (
                        <>
                          <button
                            onClick={() => {
                              setIsDropdownOpen(false);
                              onOpenVisitsCounter?.();
                            }}
                            className="w-full px-4 py-2 text-left bg-amber-50/70 hover:bg-amber-100/80 flex items-center gap-2.5 transition-colors cursor-pointer text-amber-950 font-medium border-y border-amber-200/50"
                          >
                            <Eye className="w-4 h-4 text-amber-700 animate-pulse" />
                            <div className="flex-1 flex items-center justify-between">
                              <span className="font-bold text-xs">Mostrador de Visitas</span>
                              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 font-bold">
                                En Vivo
                              </span>
                            </div>
                          </button>

                          {onOpenInstallModal && (
                            <button
                              onClick={() => {
                                setIsDropdownOpen(false);
                                onOpenInstallModal();
                              }}
                              className="w-full px-4 py-2 text-left bg-amber-50/50 hover:bg-amber-100/70 flex items-center gap-2.5 transition-colors cursor-pointer text-amber-950 border-b border-amber-200/50"
                            >
                              <Smartphone className="w-4 h-4 text-amber-700" />
                              <div className="flex-1 flex items-center justify-between">
                                <span className="font-bold text-xs">App Móvil / PWA (.zip)</span>
                                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-amber-200 text-amber-900 font-bold">
                                  Fundador
                                </span>
                              </div>
                            </button>
                          )}
                        </>
                      )}

                      <div className="border-t border-slate-100 my-1"></div>

                      {onOpenAIPrecautions && (
                        <button
                          onClick={() => {
                            setIsDropdownOpen(false);
                            onOpenAIPrecautions();
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-amber-50/70 flex items-center gap-2.5 transition-colors cursor-pointer text-amber-900 text-xs"
                        >
                          <ShieldAlert className="w-4 h-4 text-amber-600" />
                          <span>Aviso de Precaución Sanitaria (IA)</span>
                        </button>
                      )}

                      {onOpenChileanStandards && (
                        <button
                          onClick={() => {
                            setIsDropdownOpen(false);
                            onOpenChileanStandards();
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-teal-50/70 flex items-center gap-2.5 transition-colors cursor-pointer text-teal-900 text-xs"
                        >
                          <Scale className="w-4 h-4 text-teal-600" />
                          <span>Medidas y Leyes Chilenas (ISP)</span>
                        </button>
                      )}

                      {onOpenDataProtection && (
                        <button
                          onClick={() => {
                            setIsDropdownOpen(false);
                            onOpenDataProtection();
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-emerald-50/70 flex items-center gap-2.5 transition-colors cursor-pointer text-emerald-900 text-xs font-semibold"
                        >
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                          <span>Privacidad y Manejo de Datos</span>
                        </button>
                      )}

                      <div className="border-t border-slate-100 my-1"></div>

                      <button
                        onClick={() => {
                          setIsDropdownOpen(false);
                          switchAccount();
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2.5 transition-colors cursor-pointer text-slate-800"
                      >
                        <RefreshCw className="w-4 h-4 text-teal-600" />
                        <span>Cambiar cuenta o perfil</span>
                      </button>

                      <div className="border-t border-slate-100 my-1"></div>

                      <button
                        onClick={() => {
                          setIsDropdownOpen(false);
                          logout();
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-red-50 text-red-700 flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-red-500" />
                        <span>{isGoogleSession ? 'Cerrar sesión de Google' : 'Salir del perfil local'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={openLoginModal}
                className="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 active:bg-slate-100 border border-slate-300 rounded-xl transition-all shadow-2xs hover:shadow-xs cursor-pointer"
                title="Acceder con tu cuenta de Google"
              >
                <GoogleIcon className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">Acceder con</span>
                <span>Google</span>
              </button>
            )}

            {isMasterAdmin && onOpenInstallModal && (
              <button
                onClick={onOpenInstallModal}
                className="hidden 2xl:flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-2xs"
                title="Opciones WebAPK / PWA y plantilla Android (.zip)"
              >
                <Smartphone className="w-3.5 h-3.5 text-amber-700" />
                <span>App Móvil / PWA</span>
              </button>
            )}

            {onOpenInteractions && (
              <button
                onClick={onOpenInteractions}
                className="hidden 2xl:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-2xs"
                title="Analizador Clínico de Interacciones con IA y PubChem"
              >
                <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                <span>Interacciones IA</span>
              </button>
            )}

            {onOpenPrescriptionAuditor && (
              <button
                onClick={onOpenPrescriptionAuditor}
                className="hidden 2xl:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-2xs"
                title="Auditor Sanitario de Recetas D.S. 466 con IA"
              >
                <span>Auditor Recetas</span>
              </button>
            )}

            <button
              onClick={onOpenPreceptor}
              className="px-2.5 py-1.5 sm:px-3 sm:py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs flex items-center gap-1.5"
              title="Consultar Preceptor Clínico Farmacéutico"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span className="hidden sm:inline">Preceptor</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav strip with smooth horizontal scroll and touch-friendly padding */}
      <div className="md:hidden flex items-center border-t border-slate-100 py-1.5 px-2 bg-slate-50 text-[11px] font-medium overflow-x-auto gap-1 w-full max-w-full">
        <button
          onClick={() => setActiveTab('inicio')}
          className={`py-1 px-2 rounded-md shrink-0 whitespace-nowrap ${activeTab === 'inicio' ? 'bg-teal-100 text-teal-800 font-semibold' : 'text-slate-600'}`}
        >
          Portada
        </button>
        <button
          onClick={() => setActiveTab('casos')}
          className={`py-1 px-2 rounded-md shrink-0 whitespace-nowrap ${activeTab === 'casos' ? 'bg-teal-100 text-teal-800 font-semibold' : 'text-slate-600'}`}
        >
          Casos
        </button>
        <button
          onClick={() => setActiveTab('lecciones')}
          className={`py-1 px-2 rounded-md shrink-0 whitespace-nowrap ${activeTab === 'lecciones' ? 'bg-teal-100 text-teal-800 font-semibold' : 'text-slate-600'}`}
        >
          Lecciones
        </button>
        <button
          onClick={() => setActiveTab('estudiantes')}
          className={`py-1 px-2 rounded-md shrink-0 whitespace-nowrap ${activeTab === 'estudiantes' ? 'bg-blue-100 text-blue-800 font-semibold' : 'text-slate-600'}`}
        >
          Estudiantes
        </button>
        <button
          onClick={() => setActiveTab('evaluaciones')}
          className={`py-1 px-2 rounded-md shrink-0 whitespace-nowrap ${activeTab === 'evaluaciones' ? 'bg-teal-100 text-teal-800 font-semibold' : 'text-slate-600'}`}
        >
          Evaluaciones
        </button>
        <button
          onClick={() => setActiveTab('herramientas')}
          className={`py-1 px-2 rounded-md shrink-0 whitespace-nowrap ${activeTab === 'herramientas' ? 'bg-teal-100 text-teal-800 font-semibold' : 'text-slate-600'}`}
        >
          Herramientas
        </button>
        <button
          onClick={() => setActiveTab('encuesta')}
          className={`py-1 px-2 rounded-md shrink-0 whitespace-nowrap flex items-center gap-1 ${activeTab === 'encuesta' ? 'bg-rose-100 text-rose-800 font-semibold' : 'text-slate-600'}`}
          title="Encuesta y sugerencias"
        >
          <MessageSquareHeart className="w-3 h-3 text-rose-500" />
          <span>Encuesta</span>
        </button>
        <button
          onClick={() => setActiveTab('perfil')}
          className={`py-1 px-2 rounded-md shrink-0 whitespace-nowrap ${activeTab === 'perfil' ? 'bg-teal-100 text-teal-800 font-semibold' : 'text-slate-600'}`}
        >
          Mi Perfil
        </button>
        <button
          onClick={() => setActiveTab('comunidad')}
          className={`py-1 px-2 rounded-md shrink-0 whitespace-nowrap flex items-center gap-1 ${activeTab === 'comunidad' ? 'bg-teal-100 text-teal-800 font-semibold' : 'text-slate-600'}`}
          title="Comunidad y Reels Educativos"
        >
          <Film className="w-3 h-3 text-teal-600" />
          <span>Comunidad</span>
        </button>
        {isMasterAdmin && onOpenVisitsCounter && (
          <button
            onClick={onOpenVisitsCounter}
            className="py-1 px-2 rounded-md shrink-0 whitespace-nowrap bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold flex items-center gap-1 border border-amber-300 cursor-pointer shadow-2xs"
            title="Mostrador de Visitas (Fundador)"
          >
            <Eye className="w-3 h-3 text-amber-700 animate-pulse" />
            <span>Visitas</span>
          </button>
        )}
        {isMasterAdmin && onOpenInstallModal && (
          <button
            onClick={onOpenInstallModal}
            className="py-1 px-2 rounded-md shrink-0 whitespace-nowrap bg-amber-50 hover:bg-amber-100 text-amber-950 font-bold flex items-center gap-1 border border-amber-300 cursor-pointer shadow-2xs"
            title="Opciones WebAPK / PWA y plantilla Android (.zip)"
          >
            <Smartphone className="w-3 h-3 text-amber-700" />
            <span>PWA</span>
          </button>
        )}
      </div>
    </header>
  );
};
