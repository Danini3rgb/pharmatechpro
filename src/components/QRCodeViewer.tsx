import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { QrCode, Download, ExternalLink, Copy, Check, Smartphone, HardDrive, RefreshCw } from 'lucide-react';

import { getShareableAppUrl, getNamedAppUrl, getShareableTextWithTitle, APP_FULL_TITLE, getAndroidProjectDownloadUrl } from '../utils/urlHelper';

interface QRCodeViewerProps {
  customUrl?: string;
  className?: string;
  showModes?: boolean;
}

export const QRCodeViewer: React.FC<QRCodeViewerProps> = ({
  customUrl,
  className = '',
  showModes = true,
}) => {
  const [mode, setMode] = useState<'app' | 'apk'>('app');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(true);
  const [hasCopied, setHasCopied] = useState<boolean>(false);
  const [hasCopiedWithTitle, setHasCopiedWithTitle] = useState<boolean>(false);

  // Compute effective target URL using the named public shareable link with the app title
  const targetUrl = mode === 'app'
    ? (customUrl || getNamedAppUrl())
    : getAndroidProjectDownloadUrl();

  useEffect(() => {
    let isMounted = true;
    setIsGenerating(true);

    QRCode.toDataURL(targetUrl, {
      width: 320,
      margin: 2,
      color: {
        dark: '#0f172a', // slate-900
        light: '#ffffff',
      },
      errorCorrectionLevel: 'M',
    })
      .then((dataUrl) => {
        if (isMounted) {
          setQrDataUrl(dataUrl);
          setIsGenerating(false);
        }
      })
      .catch((err) => {
        console.error('Error generating QR code:', err);
        if (isMounted) setIsGenerating(false);
      });

    return () => {
      isMounted = false;
    };
  }, [targetUrl]);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(targetUrl);
      setHasCopied(true);
      setTimeout(() => setHasCopied(false), 2200);
    }
  };

  const handleDownloadQrImage = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = mode === 'app' ? 'QR-PharmaTech-App-Movil.png' : 'QR-PharmaTech-Proyecto-Android.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {showModes && (
        <div className="flex p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-semibold">
          <button
            onClick={() => setMode('app')}
            className={`flex-1 py-2 px-3 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              mode === 'app'
                ? 'bg-white text-teal-800 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5 text-teal-600" />
            <span>QR: Abrir e Instalar en Celular</span>
          </button>
          <button
            onClick={() => setMode('apk')}
            className={`flex-1 py-2 px-3 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              mode === 'apk'
                ? 'bg-white text-teal-800 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <HardDrive className="w-3.5 h-3.5 text-teal-600" />
            <span>QR: Paquete Android (.zip)</span>
          </button>
        </div>
      )}

      {/* QR Code Container */}
      <div className="flex flex-col items-center justify-center p-5 bg-white rounded-2xl border-2 border-slate-200 shadow-sm relative group">
        <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-xl border border-slate-200 p-2 bg-white flex items-center justify-center relative overflow-hidden shadow-inner">
          {isGenerating ? (
            <div className="flex flex-col items-center gap-2 text-slate-400 text-xs">
              <RefreshCw className="w-6 h-6 animate-spin text-teal-600" />
              <span>Generando código QR...</span>
            </div>
          ) : qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt="Código QR de PharmaTech Pro"
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="text-xs text-rose-500">Error al generar código QR</div>
          )}
        </div>

        {/* QR badge info */}
        <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-500 font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>
            {mode === 'app' ? 'Escanea para abrir el enlace de estudio en tu teléfono' : 'Escanea para descargar el paquete Android (.zip)'}
          </span>
        </div>

        <p className="mt-2.5 px-3 py-2 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-950 text-center leading-relaxed">
          <strong>Alcance del QR:</strong> Este código comparte únicamente el enlace a la plataforma o perfil de estudio. <strong>No verifica identidad, estudios académicos ni competencias profesionales.</strong>
        </p>
      </div>

      {/* URL display + Action buttons */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <input
            type="text"
            readOnly
            value={targetUrl}
            className="w-full text-xs font-mono bg-slate-100 border border-slate-300 rounded-lg px-3 py-2 text-slate-700 select-all"
          />
          <button
            onClick={handleCopy}
            className="shrink-0 px-3 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
            title="Copiar URL"
          >
            {hasCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Copiado</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copiar</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          <button
            onClick={handleDownloadQrImage}
            disabled={!qrDataUrl}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5 text-teal-600" />
            <span>Descargar Imagen QR (.png)</span>
          </button>

          <button
            onClick={() => {
              if (navigator.clipboard) {
                navigator.clipboard.writeText(getShareableTextWithTitle());
                setHasCopiedWithTitle(true);
                setTimeout(() => setHasCopiedWithTitle(false), 2200);
              }
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors cursor-pointer"
            title="Copiar mensaje con el nombre de la plataforma y el enlace para compartir"
          >
            {hasCopiedWithTitle ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>¡Enlace Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-emerald-600" />
                <span>Copiar Enlace para Compartir</span>
              </>
            )}
          </button>

          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
            <span>Probar Enlace en Nueva Pestaña</span>
          </a>
        </div>
      </div>
    </div>
  );
};
