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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 w-full">
      <div className="bg-white border border-[#cde6ea] rounded-2xl shadow-2xs p-3.5 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg overflow-hidden border border-slate-200 shrink-0">
          <img
            src={appIconImg}
            alt="PharmaTech Pro"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-bold text-[#08203e]">
              PharmaTech Pro
            </span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#eef9fb] border border-[#cde6ea] text-[#0e9aa7] font-bold whitespace-nowrap shrink-0">
              Web · PWA
            </span>
          </div>
          <p className="text-[11px] text-[#355070] leading-snug mt-0.5">
            Acceso rápido desde navegador web o pantalla principal del celular.
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenModal}
            className="px-3 py-1.5 text-xs font-bold text-white bg-[#0e9aa7] hover:bg-[#0b8591] rounded-lg transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Acceso PWA</span>
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-md transition-colors cursor-pointer"
            aria-label="Descartar aviso de acceso PWA"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
