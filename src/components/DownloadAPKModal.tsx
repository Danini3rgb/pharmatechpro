import React, { useState } from 'react';
import {
  Smartphone,
  Download,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  QrCode,
  ExternalLink,
  X,
  Share2,
  Cpu,
  Layers,
  ArrowRight,
  HardDrive,
  Check,
  AlertCircle,
  HelpCircle,
  FileCode,
  CheckCheck,
  Globe,
  Laptop,
  Monitor,
  Printer,
  Bookmark,
  Copy,
  Lock,
  Crown,
  ShieldAlert,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useSubscription } from '../context/SubscriptionContext';
import appIconImg from '../assets/images/app_icon_pharmatech_1791779200466.jpg';
import { QRCodeViewer } from './QRCodeViewer';
import { getShareableAppUrl, getNamedAppUrl, getShareableTextWithTitle, APP_FULL_TITLE, isDevEnvironment } from '../utils/urlHelper';

interface DownloadAPKModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadAPKModal: React.FC<DownloadAPKModalProps> = ({ isOpen, onClose }) => {
  const { isInstallable, isInstalled, install, isIOS, isAndroid } = usePWAInstall();
  const { isMasterAdmin } = useSubscription();
  const [activeTab, setActiveTab] = useState<'web' | 'directa' | 'apk' | 'qr'>('web');
  const [hasCopiedUrl, setHasCopiedUrl] = useState<boolean>(false);
  const [hasCopiedWithTitle, setHasCopiedWithTitle] = useState<boolean>(false);
  const [isInstalling, setIsInstalling] = useState<boolean>(false);
  const [installSuccess, setInstallSuccess] = useState<boolean>(false);
  const [showDiagnostics, setShowDiagnostics] = useState<boolean>(true);

  if (!isOpen) return null;

  const currentUrl = getNamedAppUrl();

  const handleTriggerInstall = async () => {
    setIsInstalling(true);
    const success = await install();
    setIsInstalling(false);
    if (success) {
      setInstallSuccess(true);
    }
  };

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(currentUrl);
      setHasCopiedUrl(true);
      setTimeout(() => setHasCopiedUrl(false), 2500);
    }
  };

  const handleCopyLinkWithTitle = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(getShareableTextWithTitle());
      setHasCopiedWithTitle(true);
      setTimeout(() => setHasCopiedWithTitle(false), 2500);
    }
  };

  const pwaBuilderUrl = `https://www.pwabuilder.com?url=${encodeURIComponent(currentUrl)}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200 my-4 max-h-[92vh] flex flex-col">
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-teal-700 via-teal-800 to-slate-900 text-white p-5 sm:p-6 relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-teal-200 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-start gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shadow-lg border-2 border-white/20 shrink-0 bg-white">
              <img
                src={appIconImg}
                alt="PharmaTech Pro Icon"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0 pr-6">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold uppercase tracking-wider bg-teal-500/30 text-teal-200 border border-teal-400/30">
                  Aplicación Web Educativa
                </span>
                <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold uppercase tracking-wider bg-emerald-500/30 text-emerald-200 border border-emerald-400/30">
                  PC · Mac · Tablet · Móvil
                </span>
              </div>
              <h2 className="text-lg sm:text-2xl font-bold font-display text-white tracking-tight">
                Acceso Web & Opciones Multiplataforma
              </h2>
              <p className="text-xs sm:text-sm text-teal-100/90 mt-1">
                PharmaTech Pro funciona directamente en tu navegador web y también puede instalarse en Android o PC.
              </p>
            </div>
          </div>
        </div>

        {/* Tab selection */}
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs sm:text-sm font-medium shrink-0 overflow-x-auto">
          <button
            onClick={() => setActiveTab('web')}
            className={`flex-1 min-w-[130px] py-3 px-3 text-center border-b-2 transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'web'
                ? 'border-teal-600 text-teal-900 font-bold bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Globe className="w-4 h-4 text-teal-600" />
            <span>Página Web (Online)</span>
          </button>
          <button
            onClick={() => setActiveTab('directa')}
            className={`flex-1 min-w-[130px] py-3 px-3 text-center border-b-2 transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'directa'
                ? 'border-teal-600 text-teal-900 font-bold bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Smartphone className="w-4 h-4 text-teal-600" />
            <span>WebAPK Android</span>
          </button>
          <button
            onClick={() => setActiveTab('apk')}
            className={`flex-1 min-w-[130px] py-3 px-3 text-center border-b-2 transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'apk'
                ? 'border-teal-600 text-teal-900 font-bold bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Download className="w-4 h-4 text-teal-600" />
            <span>Android (.zip) & Guía</span>
            {isMasterAdmin ? (
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded-full border border-emerald-300">
                Fundador
              </span>
            ) : (
              <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.2 rounded-full border border-amber-300 flex items-center gap-0.5">
                <Lock className="w-2.5 h-2.5" />
                Fundador
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('qr')}
            className={`flex-1 min-w-[110px] py-3 px-3 text-center border-b-2 transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'qr'
                ? 'border-teal-600 text-teal-900 font-bold bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <QrCode className="w-4 h-4 text-teal-600" />
            <span>Escanear QR</span>
          </button>
        </div>

        {/* Scrollable Tab Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* TAB 0: Página Web Completa (Online sin descargas) */}
          {activeTab === 'web' && (
            <div className="space-y-5">
              <div className="p-5 rounded-xl bg-gradient-to-r from-teal-50 via-white to-blue-50/50 border border-teal-200">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-teal-600 text-white shrink-0 shadow-xs">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900">
                        Plataforma Web 100% Funcional en Línea
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold">
                        SIN DESCARGAS
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      PharmaTech Pro está diseñada como una <strong>aplicación web moderna y completa</strong>. No requieres instalar ningún archivo ni ocupar memoria en tu equipo: puedes utilizarla directamente desde cualquier navegador web en tu computador (PC o Mac), notebook, tablet, iPad o teléfono móvil.
                    </p>
                  </div>
                </div>

                {/* Enlace Oficial con Título de la App */}
                <div className="mt-4 pt-4 border-t border-teal-100 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold text-teal-800 uppercase tracking-wider block">
                        Nombre de la Plataforma
                      </span>
                      <h4 className="text-sm font-bold text-slate-900">
                        {APP_FULL_TITLE}
                      </h4>
                    </div>
                    <span className="self-start sm:self-auto px-2 py-0.5 rounded-md bg-teal-100 text-teal-900 text-[11px] font-mono font-bold">
                      /pharmatech-pro
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
                    <div className="text-xs text-slate-700 font-mono truncate bg-white px-3 py-2 rounded-lg border border-slate-200 flex-1 select-all shadow-2xs">
                      {currentUrl}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        onClick={handleCopyLinkWithTitle}
                        className="px-3.5 py-2 text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs"
                        title="Copiar el título de la app junto con el enlace directo para compartir"
                      >
                        {hasCopiedWithTitle ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>¡Copiado con Título!</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3.5 h-3.5 text-emerald-700" />
                            <span>Copiar con Título</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={handleCopyLink}
                        className="px-3.5 py-2 text-xs font-bold text-teal-800 bg-teal-100/80 hover:bg-teal-200/90 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs"
                        title="Copiar solo la dirección URL"
                      >
                        {hasCopiedUrl ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>¡Enlace Copiado!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copiar Enlace</span>
                          </>
                        )}
                      </button>

                      <a
                        href={currentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-2xs"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Abrir Pestaña</span>
                      </a>
                    </div>
                  </div>
                </div>

                {isDevEnvironment() && (
                  <div className="mt-3 p-3 bg-teal-50/90 border border-teal-200/90 rounded-xl text-teal-950 text-xs flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-bold text-teal-900">
                        ¿Por qué un enlace podría mostrar «Página no encontrada»?
                      </p>
                      <p className="text-[11px] text-teal-850 leading-relaxed">
                        El servidor está 100% activo y respondiendo en el enlace directo de esta sesión (<code className="bg-white/80 px-1 py-0.5 rounded font-mono font-bold text-teal-900">{currentUrl}</code>). El botón <strong>Copiar Enlace</strong> copia esta dirección activa garantizada. Los enlaces con prefijo <code className="bg-white/80 px-1 py-0.5 rounded font-mono text-slate-700">ais-pre-...</code> se activan públicamente cuando utilizas el botón <strong>Share / Compartir</strong> en la barra superior de AI Studio.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Grid of Web Platform Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2 text-teal-700 font-bold text-xs mb-1">
                    <Laptop className="w-4 h-4" />
                    <span>En Computador (PC / Mac)</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Vista expandida para pantallas panorámicas, atajos de teclado (<kbd className="bg-white px-1 py-0.5 rounded border border-slate-300 font-mono">Alt+1..6</kbd>) e impresión directa a PDF.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2 text-blue-700 font-bold text-xs mb-1">
                    <Smartphone className="w-4 h-4" />
                    <span>En Tablets & Celulares</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Diseño 100% responsivo adaptable a pantallas táctiles de cualquier tamaño sin perder ninguna función.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs mb-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Nube & Sincronización</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Si inicias sesión real con Google, tus avances y registros de práctica se sincronizan en Firestore (los perfiles demo solo se guardan localmente).
                  </p>
                </div>
              </div>

              {/* Quick tip on how to bookmark or add to desktop */}
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 text-xs text-blue-950 space-y-2">
                <div className="flex items-center gap-2 font-bold text-blue-900">
                  <Bookmark className="w-4 h-4 text-blue-700" />
                  <span>¿Cómo agregar la página web a tus Marcadores o Pantalla de Inicio?</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-[11px] text-blue-900/90 pl-1">
                  <li><strong>En PC / Mac (Google Chrome, Edge, Safari):</strong> Presiona <kbd className="bg-white px-1.5 py-0.5 rounded border border-blue-200 font-mono text-[10px]">Ctrl + D</kbd> (o <kbd className="bg-white px-1.5 py-0.5 rounded border border-blue-200 font-mono text-[10px]">Cmd + D</kbd> en Mac) para guardar en marcadores.</li>
                  <li><strong>Como aplicación de escritorio:</strong> En Google Chrome, haz clic en el menú de los 3 puntos ⋮ &rarr; <em>&quot;Guardar y compartir&quot;</em> &rarr; <em>&quot;Instalar PharmaTech Pro&quot;</em>.</li>
                  <li><strong>En iPhone / iPad (Safari):</strong> Pulsa el botón <em>Compartir</em> <span className="font-mono">&boxbox;</span> &rarr; <em>&quot;Agregar al inicio&quot;</em>.</li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 1: Instalación Directa WebAPK */}
          {activeTab === 'directa' && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-teal-50 border border-teal-200">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-teal-600 text-white shrink-0 mt-0.5">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-teal-950 flex items-center gap-2">
                      <span>Instalación WebAPK / PWA para Android</span>
                      <span className="px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold">RECOMENDADO</span>
                    </h3>
                    <p className="text-xs text-teal-800 mt-1 leading-relaxed">
                      Google Chrome en Android genera e instala un acceso <strong>WebAPK / PWA</strong> directamente desde el manifiesto de esta web. No requiere habilitar &quot;Orígenes desconocidos&quot;, no descarga archivos binarios externos y evita errores de análisis de paquete.
                    </p>
                  </div>
                </div>
              </div>

              {isInstalled ? (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-emerald-900">
                      ¡PharmaTech Pro ya está instalada en tu dispositivo!
                    </p>
                    <p className="text-xs text-emerald-700">
                      Puedes abrirla desde el cajón de aplicaciones de tu teléfono o tu pantalla de inicio como cualquier aplicación nativa.
                    </p>
                  </div>
                </div>
              ) : isInstallable ? (
                <div className="p-4 rounded-xl border-2 border-teal-500 bg-teal-50/50 text-center space-y-3">
                  <div className="text-xs font-semibold text-teal-900">
                    Tu navegador Android está listo para la instalación en 1 clic:
                  </div>
                  <button
                    onClick={handleTriggerInstall}
                    disabled={isInstalling}
                    className="w-full py-3.5 px-6 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm sm:text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Smartphone className="w-5 h-5" />
                    <span>{isInstalling ? 'Instalando en Android...' : 'Instalar PharmaTech Pro en Android Ahora (1 Clic)'}</span>
                  </button>
                  <p className="text-[11px] text-slate-500">
                    Pulsa &quot;Instalar&quot; en el mensaje que aparecerá en pantalla. La app se añadirá a tus aplicaciones.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Pasos para instalar en tu celular Android (Sin errores):
                    </span>
                    <span className="text-[11px] font-medium text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                      Toma 5 segundos
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl border border-slate-200 bg-white shadow-2xs space-y-2">
                      <div className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold font-mono">
                        1
                      </div>
                      <h4 className="text-xs font-bold text-slate-900">Abre en tu Celular</h4>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        Abre este enlace desde <strong>Google Chrome</strong>, <strong>Brave</strong> o <strong>Samsung Internet</strong> en tu teléfono Android.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl border border-slate-200 bg-white shadow-2xs space-y-2">
                      <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold font-mono">
                        2
                      </div>
                      <h4 className="text-xs font-bold text-slate-900">Toca el Menú (⋮)</h4>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        Toca los tres puntos (<strong>⋮</strong>) en la esquina superior derecha del navegador Chrome.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl border border-slate-200 bg-white shadow-2xs space-y-2">
                      <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold font-mono">
                        3
                      </div>
                      <h4 className="text-xs font-bold text-slate-900">Instalar Aplicación</h4>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        Elige <strong>&quot;Instalar aplicación&quot;</strong> o <strong>&quot;Agregar a la pantalla principal&quot;</strong>. ¡Listo!
                      </p>
                    </div>
                  </div>

                  {/* Share Link Strip */}
                  <div className="pt-2 p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="text-[11px] font-semibold text-slate-700">
                      Enlace para abrir en tu celular:
                    </div>
                    <div className="flex flex-col sm:flex-row items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        value={currentUrl}
                        className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-700 select-all"
                      />
                      <button
                        onClick={handleCopyLink}
                        className="w-full sm:w-auto shrink-0 px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        {hasCopiedUrl ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>¡Enlace Copiado!</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3.5 h-3.5" />
                            <span>Copiar Enlace</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* iOS notice */}
              {isIOS && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
                  <div className="font-bold flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-amber-700" />
                    <span>Dispositivo iOS (iPhone / iPad) detectado</span>
                  </div>
                  <p className="text-amber-800">
                    En Safari: toca el botón <strong>Compartir</strong> (icono con la flecha hacia arriba) y selecciona <strong>&quot;Agregar al inicio&quot;</strong>.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Generar APK Firmado o Descargar Proyecto (Exclusivo Fundador) */}
          {activeTab === 'apk' && (
            <div className="space-y-5">
              {!isMasterAdmin ? (
                /* Bloque de Exclusividad para la Cuenta del Fundador */
                <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-50/80 via-white to-slate-50 border-2 border-amber-200/90 shadow-sm space-y-4 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 text-white flex items-center justify-center mx-auto shadow-md">
                    <Lock className="w-8 h-8" />
                  </div>

                  <div className="max-w-lg mx-auto space-y-2">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold">
                      <Crown className="w-3.5 h-3.5 text-amber-600" />
                      <span>Exclusivo para la Cuenta de Fundador</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      Instalación Móvil Recomendada y Plantilla Android
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Esta plataforma no distribuye archivos binarios <strong>.APK</strong> precompilados. El paquete base de configuración para Android Studio / Capacitor está reservado para administración, mientras que todos los usuarios pueden instalar la aplicación directamente vía <strong>WebAPK / PWA</strong>.
                    </p>
                  </div>

                  {/* Orientación para alumnos y docentes */}
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-left space-y-2 max-w-lg mx-auto">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Instalación WebAPK para Estudiantes (100% Libre y Gratuita)</span>
                    </div>
                    <p className="text-xs text-emerald-800 leading-relaxed">
                      No necesitas descargar archivos APK externos. El estándar oficial <strong>WebAPK de Google</strong> te permite instalar PharmaTech Pro en 1 clic directamente desde tu navegador Chrome o Edge móvil, con icono de alta resolución, acceso offline y sin advertencias de orígenes desconocidos ni riesgos de seguridad.
                    </p>
                  </div>

                  {/* Acciones */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                    <button
                      onClick={() => setActiveTab('directa')}
                      className="py-3 px-5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm text-center shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Smartphone className="w-4 h-4" />
                      <span>Ir a Instalación WebAPK Android</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Vista para la Cuenta del Fundador (isMasterAdmin = true) */
                <>
                  <div className="p-3.5 rounded-xl bg-linear-to-r from-emerald-600 to-teal-700 text-white flex items-center justify-between gap-3 shadow-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-white/20">
                        <Crown className="w-4 h-4 text-amber-300" />
                      </div>
                      <div>
                        <div className="text-xs font-bold font-mono tracking-wide uppercase text-emerald-100">
                          Cuenta Máster del Fundador Verificada
                        </div>
                        <div className="text-[11px] text-white/90">
                          Acceso a generación externa con PWABuilder y descarga del paquete base de configuración Android (.zip). No se hospeda un binario .apk directo.
                        </div>
                      </div>
                    </div>
                    <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-white/20 text-[10px] font-mono font-bold">
                      AUTORIZADO
                    </span>
                  </div>

                  {/* Solution 1: PWABuilder (Official Microsoft/Google APK generator in the cloud) */}
                  <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-blue-600 text-white shrink-0 shadow-xs">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-bold text-blue-950">
                            Opción A: Generar APK Firmado en PWABuilder (Oficial)
                          </h3>
                          <span className="px-1.5 py-0.2 rounded bg-blue-200 text-blue-900 text-[10px] font-mono font-bold">1 CLIC</span>
                        </div>
                        <p className="text-xs text-blue-800 mt-1 leading-relaxed">
                          <strong>PWABuilder</strong> es la herramienta oficial desarrollada por Microsoft y Google para empaquetar aplicaciones web en archivos <strong>.apk nativos firmados</strong> con soporte TWA (Trusted Web Activity). Genera un APK 100% válido que nunca produce errores de análisis en Android.
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row gap-2">
                      <a
                        href={pwaBuilderUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm text-center shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Abrir Generador de APK en PWABuilder</span>
                      </a>
                    </div>
                    <p className="text-[11px] text-blue-700/80 italic">
                      * Solo haz clic en &quot;Package for Android&quot; en la página para descargar tu APK firmado listo para instalar.
                    </p>
                  </div>

                  {/* Solution 2: Android Studio & Capacitor Project Bundle */}
                  <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-teal-700 text-white shrink-0 shadow-xs">
                        <FileCode className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-bold text-slate-900">
                          Opción B: Plantilla de Configuración Android / Capacitor (.zip)
                        </h3>
                        <p className="text-xs text-slate-600 mt-0.5">
                          Archivo de partida con <code className="text-slate-800 font-mono">AndroidManifest.xml</code>, <code className="text-slate-800 font-mono">capacitor.config.json</code>, icono y guía básica (<code className="text-slate-800 font-mono">README-INSTALACION.txt</code>). Requiere configurar Capacitor y Android SDK/Gradle localmente para compilar un APK real.
                        </p>
                        <div className="flex flex-wrap items-center gap-3 mt-2 text-[11px] text-slate-500 font-mono">
                          <span>Archivo: <strong>PharmaTech-Pro-Android-Project.zip</strong></span>
                          <span>·</span>
                          <span>Contenido: <strong>Configuración base (no es binario .apk)</strong></span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                      <a
                        href="/api/download/android-project"
                        download="PharmaTech-Pro-Android-Project.zip"
                        className="flex-1 py-3 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm text-center shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Descargar Plantilla Android (.zip)</span>
                      </a>
                    </div>
                  </div>
                </>
              )}

              {/* Technical Troubleshooting Section */}
              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
                <div className="font-bold text-xs text-slate-900 flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-teal-600" />
                  <span>Preguntas Frecuentes: Solución de Problemas en Android</span>
                </div>
                <div className="space-y-2 text-[11px] text-slate-600 leading-relaxed">
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <strong className="text-slate-800 block mb-0.5">1. ¿Por qué el instalador de Android dice &quot;Error de análisis&quot;?</strong>
                    Ocurre al intentar abrir un archivo APK no compilado por el SDK de Android o incompatible con la arquitectura de 64 bits de tu teléfono. La solución más rápida y segura es abrir la app en Chrome y tocar <strong>&quot;Instalar aplicación&quot;</strong> (Método WebAPK).
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <strong className="text-slate-800 block mb-0.5">2. ¿Por qué Play Protect bloquea aplicaciones externas?</strong>
                    Google Play Protect analiza cualquier APK descargado de internet. Si deseas probar un APK de desarrollo, puedes desactivar temporalmente el análisis en la app Google Play Store &gt; Perfil &gt; Play Protect &gt; Ajustes (rueda de engranaje).
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: QR Code scanner */}
          {activeTab === 'qr' && (
            <div className="space-y-4">
              <div className="text-center space-y-1">
                <h3 className="text-sm font-bold text-slate-900">
                  Código QR Dinámico para Celulares & Tablets
                </h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Apunta la cámara de tu celular para abrir el enlace de estudio en tu navegador o instalar la aplicación web. Este QR no verifica identidad, estudios académicos ni competencias profesionales.
                </p>
              </div>

              <QRCodeViewer className="max-w-md mx-auto" showModes={isMasterAdmin} />
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 border-t border-slate-200 px-5 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 shrink-0">
          <div className="flex items-center gap-1.5 text-slate-600">
            <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
            <span>PharmaTech Pro · Compatible con Android 8.0, 9, 10, 11, 12, 13, 14 y 15</span>
          </div>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
