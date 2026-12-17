import React, { useState } from 'react';
import { Smartphone, Download, X, Sparkles } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import appIconImg from '../assets/images/app_icon_pharmatech_1791779200466.jpg';

interface InstallBannerProps {
  onOpenModal: () => void;
}

export const InstallBanner: React.FC<InstallBannerProps> = ({ onOpenModal }) => {
  const { isInstalled } = usePWAInstall();
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('pharmatech_dismiss_install_banner') === 'true';
    } catch {
      return false;
    }
  });

  if (isInstalled || dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem('pharmatech_dismiss_install_banner', 'true');
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-md z-40 bg-white/95 backdrop-blur-md border border-teal-200 rounded-xl shadow-xl p-3.5 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="w-10 h-10 rounded-lg overflow-hidden border border-slate-200 shrink-0 shadow-2xs">
        <img
          src={appIconImg}
          alt="PharmaTech Pro"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-bold text-slate-900 truncate">
            PharmaTech Pro
          </span>
          <span className="hidden sm:inline-block text-[10px] font-mono px-1.5 py-0.5 rounded bg-teal-100 text-teal-800 font-bold whitespace-nowrap shrink-0">
            Web · PWA
          </span>
        </div>
        <p className="text-[11px] text-slate-500 truncate mt-0.5">
          Funciona 100% en navegador web y celular
        </p>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          onClick={onOpenModal}
          className="px-3 py-1.5 text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 rounded-lg shadow-2xs transition-colors flex items-center gap-1 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Acceso</span>
        </button>
        <button
          onClick={handleDismiss}
          className="p-1.5 text-slate-400 hover:text-slate-600 rounded-md transition-colors cursor-pointer"
          aria-label="Descartar aviso"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
