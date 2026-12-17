import React, { useState, useRef, useEffect } from 'react';
import {
  Smartphone,
  User,
  LogOut,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  RefreshCw,
  Crown,
  Share2,
  Check,
  GraduationCap,
  Eye,
  ShieldAlert,
  Scale,
  MessageSquareHeart,
  Wrench,
  Film,
  BookOpen,
  Menu,
  X,
  ChevronRight,
  Lock,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSubscription } from '../context/SubscriptionContext';
import { GoogleIcon } from './GoogleLoginModal';
import { TOP_NAV_ITEMS, isTopNavItemActive, type TabType } from '../types/navigation';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  portadaMode?: boolean;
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
  portadaMode = false,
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
  const [isPortadaMenuOpen, setIsPortadaMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setIsPortadaMenuOpen(false);
  }, [activeTab]);

  useEffect(() => {
    if (!isPortadaMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsPortadaMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPortadaMenuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full max-w-full transition-colors ${
          portadaMode
            ? 'bg-[#081b33] text-white md:bg-[#f8fafc]/95 md:backdrop-blur-md md:text-[#08203e] md:border-b md:border-[#e2eef0]'
            : 'bg-[#071324]/95 backdrop-blur-md border-b border-slate-800/90 text-white shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div
            className={`flex items-center justify-between gap-2 sm:gap-3 min-w-0 ${
              portadaMode ? 'h-14 md:h-12' : 'h-14 sm:h-16'
            }`}
          >
            {/* Brand Wordmark (on desktop portada kept subtle so hero PharmaTech Pro leads) */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 min-w-0">
              <button
                type="button"
                onClick={() => setActiveTab('inicio')}
                className={`w-8 h-8 rounded-xl overflow-hidden flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer shrink-0 border ${
                  portadaMode
                    ? 'border-teal-400/30 bg-[#0b1b32] md:w-7 md:h-7 md:border-slate-300'
                    : 'sm:w-9 sm:h-9 border-teal-400/30 bg-[#0b1b32]'
                }`}
                title="Ir a Inicio — PharmaTech Pro"
              >
                <img
                  src="/pharmatech_app_badge.png"
                  alt="Logotipo Oficial PharmaTech Pro"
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
                className={`font-bold tracking-tight whitespace-nowrap transition-colors font-display ${
                  portadaMode
                    ? 'text-base text-white md:hidden'
                    : 'text-base sm:text-lg text-white hover:text-teal-300'
                }`}
                title="PharmaTech Pro — Plataforma Educativa de Farmacia"
              >
                PharmaTech<span className="text-teal-400"> Pro</span>
              </a>
              {portadaMode && (
                <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium text-[#355070]">
                  Plataforma educativa abierta · Chile
                </span>
              )}
            </div>

            {/* Primary 7-item Navigation (hidden on desktop portada because right-hand portada card displays it) */}
            {!portadaMode && (
              <nav
                aria-label="Navegación principal"
                className="hidden md:flex items-center gap-1 lg:gap-1.5 xl:gap-2.5 text-xs xl:text-sm font-medium min-w-0"
              >
                {TOP_NAV_ITEMS.map((item) => {
                  const active = isTopNavItemActive(item, activeTab);
                  return (
                    <a
                      key={item.id}
                      href={item.hash}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveTab(item.targetTab);
                      }}
                      aria-current={active ? 'page' : undefined}
                      className={`whitespace-nowrap px-2.5 xl:px-3 py-1.5 rounded-xl transition-all cursor-pointer border ${
                        active
                          ? 'bg-teal-500/20 text-teal-300 border-teal-400/50 font-semibold shadow-2xs'
                          : 'border-transparent text-slate-300 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>
            )}

            {/* Relocated Utility Controls & Mobile Menu Trigger */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {onShareWeb && (
                <button
                  type="button"
                  onClick={onShareWeb}
                  className={`${
                    portadaMode
                      ? 'hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#0a2342] text-xs font-medium transition-colors cursor-pointer'
                      : 'hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-700 bg-[#0d213d] hover:bg-[#132c4f] text-slate-200 text-xs font-medium transition-colors cursor-pointer'
                  }`}
                  title="Compartir o copiar enlace de la plataforma"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-600" />
                      <span className="text-teal-700 font-semibold">¡Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5 text-teal-600" />
                      <span>Compartir</span>
                    </>
                  )}
                </button>
              )}

              {onOpenInstallModal && (
                <button
                  type="button"
                  onClick={onOpenInstallModal}
                  className={`${
                    portadaMode
                      ? isMasterAdmin
                        ? 'hidden md:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 text-xs font-bold transition-colors cursor-pointer'
                        : 'hidden md:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#0a2342] text-xs font-medium transition-colors cursor-pointer'
                      : 'hidden'
                  }`}
                  title="Acceso móvil y opciones PWA"
                >
                  <Smartphone className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                  <span>PWA</span>
                </button>
              )}

              {isMasterAdmin && onOpenVisitsCounter && (
                <button
                  type="button"
                  onClick={onOpenVisitsCounter}
                  className={`${
                    portadaMode
                      ? 'hidden md:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 text-xs font-bold transition-all cursor-pointer'
                      : 'inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-200 text-xs font-bold transition-all cursor-pointer'
                  }`}
                  title="Mostrador Oficial de Visitas en Vivo (Exclusivo Fundador)"
                >
                  <Eye className={`w-3.5 h-3.5 shrink-0 ${portadaMode ? 'text-amber-700' : 'text-amber-300'}`} />
                  <span className="hidden sm:inline">Visitas</span>
                </button>
              )}

              {/* Google Authentication Control / Account Menu */}
              {user ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className={`flex items-center gap-1.5 p-1 sm:px-2 sm:py-1 rounded-xl transition-all cursor-pointer text-left group border ${
                      portadaMode
                        ? 'bg-[#0d213d] border-slate-700 md:bg-white md:border-slate-300 md:hover:bg-slate-50'
                        : 'bg-[#0d213d] hover:bg-[#132c4f] border-slate-700'
                    }`}
                    aria-expanded={isDropdownOpen}
                    title={
                      isGoogleSession
                        ? 'Cuenta Google verificada (Firestore activo)'
                        : 'Perfil local de demostración (sin Google ni Firestore)'
                    }
                  >
                    <div className="relative shrink-0">
                      <img
                        src={user.avatarUrl}
                        alt={user.name}
                      className={`w-7 h-7 rounded-full border object-cover ${
                        isGoogleSession ? 'border-teal-400' : 'border-amber-400'
                      }`}
                    />
                    {isGoogleSession ? (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-white shadow-2xs flex items-center justify-center p-0.5">
                        <GoogleIcon className="w-2.5 h-2.5" />
                      </div>
                    ) : (
                      <span
                        className="absolute -bottom-0.5 -right-0.5 px-1 rounded bg-amber-500 text-[8px] font-mono font-bold text-white"
                        title="Perfil Demo Local"
                      >
                        D
                      </span>
                    )}
                  </div>

                  <div className="hidden xl:block text-left min-w-0 max-w-[110px]">
                    <div className={`text-xs font-bold truncate leading-tight ${portadaMode ? 'text-white md:text-[#08203e]' : 'text-white'}`}>
                      {user.name}
                    </div>
                    <div
                      className={`text-[10px] font-mono truncate leading-tight ${
                        isGoogleSession
                          ? portadaMode
                            ? 'text-teal-300 md:text-teal-700'
                            : 'text-teal-300'
                          : portadaMode
                          ? 'text-amber-300 md:text-amber-700 font-semibold'
                          : 'text-amber-300 font-semibold'
                      }`}
                    >
                      {isGoogleSession ? (isMasterAdmin ? 'Máster VIP' : 'Google · Nube') : 'Demo Local'}
                    </div>
                  </div>

                  <ChevronDown className={`w-3.5 h-3.5 shrink-0 hidden sm:block ${portadaMode ? 'text-slate-400 md:text-slate-600' : 'text-slate-400 group-hover:text-white'}`} />
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-72 bg-white text-slate-900 rounded-2xl shadow-xl border border-slate-200 py-2 z-50">
                    <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/70">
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
                            />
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
                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-teal-100 text-teal-800 font-bold">
                            Gratuito
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="py-1 text-xs text-slate-700 max-h-[65vh] overflow-y-auto">
                      <button
                        type="button"
                        onClick={() => {
                          setIsDropdownOpen(false);
                          setActiveTab('perfil');
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <User className="w-4 h-4 text-teal-600" />
                        <span>Mi Perfil y Logros</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsDropdownOpen(false);
                          setActiveTab('biblioteca');
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4 text-teal-600" />
                        <span>Biblioteca de Fichas</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsDropdownOpen(false);
                          setActiveTab('herramientas');
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <Wrench className="w-4 h-4 text-slate-500" />
                        <span>Herramientas Farmacéuticas</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsDropdownOpen(false);
                          setActiveTab('comunidad');
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <Film className="w-4 h-4 text-teal-600" />
                        <span>Comunidad y Cápsulas</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsDropdownOpen(false);
                          setActiveTab('encuesta');
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <MessageSquareHeart className="w-4 h-4 text-teal-600" />
                        <span>Encuesta y Sugerencias</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsDropdownOpen(false);
                          openSubscriptionModal('Información de Acceso Educativo Gratuito');
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <GraduationCap className="w-4 h-4 text-teal-600" />
                        <span>Información de Acceso Gratuito</span>
                      </button>

                      {onShareWeb && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsDropdownOpen(false);
                            onShareWeb();
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2.5 transition-colors cursor-pointer"
                        >
                          <Share2 className="w-4 h-4 text-slate-500" />
                          <span>{copiedLink ? '¡Enlace Copiado!' : 'Compartir Enlace Web'}</span>
                        </button>
                      )}

                      {onOpenInteractions && (
                        <button
                          type="button"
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
                          type="button"
                          onClick={() => {
                            setIsDropdownOpen(false);
                            onOpenPrescriptionAuditor();
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-teal-50/70 text-slate-900 flex items-center gap-2.5 transition-colors cursor-pointer"
                        >
                          <ShieldCheck className="w-4 h-4 text-teal-700" />
                          <span>Auditor Sanitario de Recetas D.S. 466</span>
                        </button>
                      )}

                      {isMasterAdmin && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setIsDropdownOpen(false);
                              onOpenVisitsCounter?.();
                            }}
                            className="w-full px-4 py-2 text-left bg-amber-50/70 hover:bg-amber-100/80 flex items-center gap-2.5 transition-colors cursor-pointer text-amber-950 font-medium border-y border-amber-200/50"
                          >
                            <Eye className="w-4 h-4 text-amber-700" />
                            <div className="flex-1 flex items-center justify-between">
                              <span className="font-bold text-xs">Mostrador de Visitas</span>
                              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 font-bold">
                                En Vivo
                              </span>
                            </div>
                          </button>

                          {onOpenInstallModal && (
                            <button
                              type="button"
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

                      <div className="border-t border-slate-100 my-1" />

                      {onOpenAIPrecautions && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsDropdownOpen(false);
                            onOpenAIPrecautions();
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-amber-50/70 flex items-center gap-2.5 transition-colors cursor-pointer text-amber-900 text-xs"
                        >
                          <ShieldAlert className="w-4 h-4 text-amber-600" />
                          <span>Precauciones de Uso de IA</span>
                        </button>
                      )}

                      {onOpenChileanStandards && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsDropdownOpen(false);
                            onOpenChileanStandards();
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-teal-50/70 flex items-center gap-2.5 transition-colors cursor-pointer text-teal-900 text-xs"
                        >
                          <Scale className="w-4 h-4 text-teal-600" />
                          <span>Fuentes Oficiales y Medidas (ISP)</span>
                        </button>
                      )}

                      {onOpenDataProtection && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsDropdownOpen(false);
                            onOpenDataProtection();
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-teal-50/70 flex items-center gap-2.5 transition-colors cursor-pointer text-teal-900 text-xs font-semibold"
                        >
                          <ShieldCheck className="w-4 h-4 text-teal-600" />
                          <span>Privacidad y Manejo de Datos</span>
                        </button>
                      )}

                      <div className="border-t border-slate-100 my-1" />

                      <button
                        type="button"
                        onClick={() => {
                          setIsDropdownOpen(false);
                          switchAccount();
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2.5 transition-colors cursor-pointer text-slate-800"
                      >
                        <RefreshCw className="w-4 h-4 text-teal-600" />
                        <span>Cambiar cuenta o perfil</span>
                      </button>

                      <button
                        type="button"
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
                type="button"
                onClick={openLoginModal}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                  portadaMode
                    ? 'text-slate-900 bg-white hover:bg-teal-50 md:border md:border-slate-300 md:py-1'
                    : 'text-slate-900 bg-white hover:bg-teal-50 shadow-xs'
                }`}
                title="Acceder con tu cuenta de Google"
              >
                <GoogleIcon className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">Acceder</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenPreceptor}
              className={`${
                portadaMode ? 'hidden md:flex' : 'flex'
              } px-2.5 py-1.5 sm:px-3 text-xs font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs items-center gap-1.5 ${
                portadaMode
                  ? 'bg-[#0e9aa7] hover:bg-[#0b8591] text-white md:py-1'
                  : 'text-slate-950 bg-teal-400 hover:bg-teal-300'
              }`}
              title="Consultar Preceptor Clínico Farmacéutico IA"
            >
              <Sparkles className={`w-3.5 h-3.5 shrink-0 ${portadaMode ? 'text-white' : 'text-slate-950'}`} />
              <span className="hidden sm:inline">Preceptor IA</span>
            </button>

            {portadaMode && (
              <button
                type="button"
                onClick={() => setIsPortadaMenuOpen(true)}
                aria-expanded={isPortadaMenuOpen}
                aria-controls="mobile-portada-menu-drawer"
                aria-label="Abrir menú de navegación"
                className="md:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-500/20 hover:bg-teal-500/30 border border-teal-400/50 text-white text-xs font-semibold cursor-pointer"
              >
                <Menu className="w-4 h-4 text-teal-300 shrink-0" />
                <span>Menú</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile 7-item Horizontal Navigation Strip (< md) on secondary views */}
      {!portadaMode && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden flex items-center border-t border-slate-800 py-1.5 px-2 bg-[#0b1b32] text-xs font-medium overflow-x-auto gap-1 w-full max-w-full"
        >
          {TOP_NAV_ITEMS.map((item) => {
            const active = isTopNavItemActive(item, activeTab);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.targetTab)}
                aria-current={active ? 'page' : undefined}
                className={`py-1 px-2.5 rounded-lg shrink-0 whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-teal-500 text-slate-950 font-bold shadow-2xs'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          {isMasterAdmin && onOpenInstallModal && (
            <button
              type="button"
              onClick={onOpenInstallModal}
              className="py-1 px-2.5 rounded-lg shrink-0 whitespace-nowrap bg-amber-500/20 text-amber-200 font-bold flex items-center gap-1 border border-amber-400/40 cursor-pointer"
              title="Opciones WebAPK / PWA y plantilla Android (.zip)"
            >
              <Smartphone className="w-3 h-3 text-amber-300" />
              <span>PWA</span>
            </button>
          )}
        </nav>
      )}
    </header>

    {/* Full-Screen Mobile Portada Menu Overlay (celular-1.png — 2° teléfono) */}
    {portadaMode && isPortadaMenuOpen && (
      <div
        id="mobile-portada-menu-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menú principal"
        className="md:hidden fixed inset-0 z-50 bg-[#f9fbfc] text-[#08203e] flex flex-col justify-between overflow-y-auto overflow-x-hidden"
      >
        {/* Dark-Navy Top Bar */}
        <div className="bg-[#081b33] text-white px-5 h-14 flex items-center justify-between shrink-0">
          <span className="text-lg font-bold font-display tracking-tight">Menú</span>
          <button
            type="button"
            onClick={() => setIsPortadaMenuOpen(false)}
            aria-label="Cerrar menú"
            className="p-2 -mr-2 rounded-xl text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Menu Links & Legal / Utility Accesses */}
        <div className="flex-1 px-5 py-4 flex flex-col justify-between gap-5">
          <nav aria-label="Opciones del menú móvil">
            <ul className="divide-y divide-slate-200/90">
              {TOP_NAV_ITEMS.map((item) => {
                const active = isTopNavItemActive(item, activeTab);
                return (
                  <li key={item.id} className={active ? 'border-b-0 pb-1.5' : ''}>
                    <a
                      href={item.hash}
                      onClick={(e) => {
                        e.preventDefault();
                        setIsPortadaMenuOpen(false);
                        setActiveTab(item.targetTab);
                      }}
                      aria-current={active ? 'page' : undefined}
                      className={`w-full flex items-center justify-between px-4 py-3 text-base transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#d5eff4] text-[#08203e] font-bold rounded-xl'
                          : 'text-[#0a2342] font-semibold hover:bg-[#eef9fb] rounded-lg'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight className={`w-4 h-4 ${active ? 'text-[#08203e]' : 'text-teal-600'}`} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Legal, Privacy & AI Precautions Links */}
          <div className="space-y-2 pt-3 border-t border-slate-200">
            {onOpenDataProtection && (
              <button
                type="button"
                onClick={() => {
                  setIsPortadaMenuOpen(false);
                  onOpenDataProtection();
                }}
                className="w-full py-1.5 text-left text-xs font-medium text-[#1e3a5f] hover:text-teal-700 flex items-center gap-2 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>Aviso legal y privacidad</span>
              </button>
            )}
            {onOpenAIPrecautions && (
              <button
                type="button"
                onClick={() => {
                  setIsPortadaMenuOpen(false);
                  onOpenAIPrecautions();
                }}
                className="w-full py-1.5 text-left text-xs font-medium text-[#1e3a5f] hover:text-amber-700 flex items-center gap-2 cursor-pointer"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>Precauciones de uso de IA</span>
              </button>
            )}
            {onOpenChileanStandards && (
              <button
                type="button"
                onClick={() => {
                  setIsPortadaMenuOpen(false);
                  onOpenChileanStandards();
                }}
                className="w-full py-1.5 text-left text-xs font-medium text-[#1e3a5f] hover:text-teal-700 flex items-center gap-2 cursor-pointer"
              >
                <Scale className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>Fuentes oficiales (ISP / MINSAL)</span>
              </button>
            )}

            {/* Utility Controls in Mobile Menu */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsPortadaMenuOpen(false);
                  onOpenPreceptor();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0e9aa7] text-white text-xs font-bold cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Preceptor IA</span>
              </button>

              {onOpenInstallModal && (
                <button
                  type="button"
                  onClick={() => {
                    setIsPortadaMenuOpen(false);
                    onOpenInstallModal();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white text-[#08203e] text-xs font-semibold cursor-pointer"
                >
                  <Smartphone className="w-3.5 h-3.5 text-teal-700" />
                  <span>PWA</span>
                </button>
              )}

              {onShareWeb && (
                <button
                  type="button"
                  onClick={() => {
                    onShareWeb();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white text-[#08203e] text-xs font-semibold cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 text-teal-700" />
                  <span>{copiedLink ? '¡Copiado!' : 'Compartir'}</span>
                </button>
              )}

              {isMasterAdmin && onOpenVisitsCounter && (
                <button
                  type="button"
                  onClick={() => {
                    setIsPortadaMenuOpen(false);
                    onOpenVisitsCounter();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-100 border border-amber-300 text-amber-950 text-xs font-bold cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-amber-700" />
                  <span>Visitas</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Dark-Navy & Turquoise Wave matching celular-1.png */}
        <svg
          viewBox="0 0 360 56"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="w-full h-12 shrink-0 pointer-events-none block"
        >
          <path
            d="M0,36 C95,12 200,50 360,18 L360,56 L0,56 Z"
            fill="#14a8ba"
          />
          <path
            d="M0,44 C115,24 225,54 360,26 L360,56 L0,56 Z"
            fill="#081b33"
          />
        </svg>
      </div>
    )}
    </>
  );
};
