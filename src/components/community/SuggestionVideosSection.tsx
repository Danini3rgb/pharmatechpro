import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Video,
  Play,
  Film,
  Calendar,
  Clock,
  Settings,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  RefreshCw,
  X,
  MessageSquareQuote,
  Lightbulb,
  BookOpen,
  Share2,
  Copy,
  Check,
} from 'lucide-react';
import { useSubscription } from '../../context/SubscriptionContext';
import {
  SuggestionVideo,
  ExternalVideoPlatform,
} from '../../types/communityVideos';
import {
  fetchPublishedSuggestionVideos,
  fetchInPreparationTopics,
  parseVideoEmbedOrDirectUrl,
} from '../../services/communityVideosService';
import { FounderVideoAdminModal } from './FounderVideoAdminModal';

export const SuggestionVideosSection: React.FC = () => {
  const { isMasterAdmin } = useSubscription();

  const [publishedVideos, setPublishedVideos] = useState<SuggestionVideo[]>([]);
  const [inPreparationList, setInPreparationList] = useState<{ id: string; topic: string; updatedAt: string }[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isFounderModalOpen, setIsFounderModalOpen] = useState<boolean>(false);
  const [activePlayingVideo, setActivePlayingVideo] = useState<SuggestionVideo | null>(null);
  const [copiedVideoId, setCopiedVideoId] = useState<string | null>(null);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [videos, inPrep] = await Promise.all([
        fetchPublishedSuggestionVideos(),
        fetchInPreparationTopics(),
      ]);
      setPublishedVideos(videos);
      setInPreparationList(inPrep);
    } catch (e) {
      console.warn('Error loading suggestion videos for public:', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCopyLink = async (video: SuggestionVideo) => {
    try {
      await navigator.clipboard.writeText(video.videoUrl);
      setCopiedVideoId(video.id);
      setTimeout(() => setCopiedVideoId(null), 2500);
    } catch (err) {
      console.warn('Error al copiar enlace:', err);
    }
  };

  const handleShare = async (video: SuggestionVideo) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: video.title,
          text: video.founderComment
            ? `«${video.founderComment.slice(0, 100)}...»`
            : `Cápsula educativa PharmaTech Pro: ${video.title}`,
          url: video.videoUrl,
        });
        return;
      } catch (err: any) {
        if (err.name === 'AbortError') return;
      }
    }
    // Alternativa para navegadores que no admiten Web Share API
    handleCopyLink(video);
  };

  const getPlatformDetails = (platform?: ExternalVideoPlatform) => {
    switch (platform) {
      case 'youtube':
        return {
          name: 'YouTube',
          badgeBg: 'bg-red-50 text-red-700 border-red-200',
          btnBg: 'bg-red-600 hover:bg-red-700 text-white',
        };
      case 'facebook':
        return {
          name: 'Facebook',
          badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
          btnBg: 'bg-blue-600 hover:bg-blue-700 text-white',
        };
      case 'instagram':
        return {
          name: 'Instagram',
          badgeBg: 'bg-pink-50 text-pink-700 border-pink-200',
          btnBg: 'bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:opacity-95 text-white',
        };
      default:
        return {
          name: 'Enlace Oficial',
          badgeBg: 'bg-teal-50 text-teal-800 border-teal-200',
          btnBg: 'bg-teal-600 hover:bg-teal-700 text-white',
        };
    }
  };

  const activeEmbedData = activePlayingVideo
    ? parseVideoEmbedOrDirectUrl(activePlayingVideo.videoUrl)
    : null;

  return (
    <div className="space-y-6">
      {/* 1. Header de la Sección */}
      <div className="bg-gradient-to-r from-teal-900 via-slate-900 to-teal-950 text-white rounded-2xl p-6 sm:p-7 border border-teal-800/60 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
                <Lightbulb className="w-3.5 h-3.5 text-teal-300" />
                <span>Co-creación Comunitaria TENS</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                PharmaTech Pro
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold font-display tracking-tight text-white">
              Videos nacidos de tus sugerencias
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Cápsulas formativas audiovisuales en YouTube, Facebook e Instagram creadas en respuesta a las dudas y propuestas de los estudiantes de farmacia, con comentario editorial del fundador y rigor normativo del ISP y MINSAL.
            </p>
          </div>

          {/* Botón Exclusivo para el Fundador */}
          {isMasterAdmin && (
            <div className="shrink-0">
              <button
                onClick={() => setIsFounderModalOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-all shadow-md cursor-pointer"
              >
                <Settings className="w-4 h-4" />
                <span>Administrar videos de sugerencias</span>
              </button>
              <span className="block text-[10px] text-teal-300/80 text-center sm:text-right mt-1 font-mono">
                Modo Fundador Activo
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 2. Resumen Informativo de Estados */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
            <Video className="w-4 h-4" />
          </div>
          <div>
            <span className="text-lg font-bold text-slate-900 block font-mono leading-none">
              {publishedVideos.length}
            </span>
            <span className="text-[11px] text-slate-500 font-medium">Videos Publicados</span>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="text-lg font-bold text-slate-900 block font-mono leading-none">
              {inPreparationList.length}
            </span>
            <span className="text-[11px] text-slate-500 font-medium">Cápsulas en Preparación</span>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-900 block">Privacidad Protegida</span>
            <span className="text-[11px] text-slate-500 font-medium">Sugerencias anónimas</span>
          </div>
        </div>
      </div>

      {/* 3. Panel Informativo: Ideas en Preparación (si existen) */}
      {inPreparationList.length > 0 && (
        <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-2">
          <div className="flex items-center gap-2 text-amber-900">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
            <span className="text-xs font-bold">
              Temas de la comunidad actualmente en preparación editorial:
            </span>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {inPreparationList.map((item) => (
              <span
                key={item.id}
                className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white border border-amber-300/80 text-amber-950 shadow-2xs flex items-center gap-1.5"
              >
                <Clock className="w-3 h-3 text-amber-600" />
                <span>{item.topic}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 4. Listado de Videos Publicados o Estado Vacío Profesional */}
      {isLoading ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
          <RefreshCw className="w-7 h-7 text-teal-600 animate-spin mx-auto" />
          <p className="text-xs text-slate-600 font-medium">Cargando videos educativos comunitarios...</p>
        </div>
      ) : publishedVideos.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-8 sm:p-10 text-center space-y-4 shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-600 border border-teal-100 flex items-center justify-center mx-auto shadow-2xs">
            <Film className="w-7 h-7" />
          </div>

          <div className="space-y-2 max-w-md mx-auto">
            <h4 className="text-base font-bold text-slate-900 font-display">
              Estamos preparando videos a partir de las ideas de nuestra comunidad
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              ¡Pronto encontrarás nuevas cápsulas educativas aquí en YouTube, Facebook e Instagram! Puedes enviar tus dudas o sugerencias a través del buzón de sugerencias comunitarias.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap justify-center items-center gap-3 text-[11px] text-slate-500">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
              <span>Contenido revisado con rigor clínico</span>
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
              <span>Apegado a normativa ISP y D.S. 466</span>
            </span>
          </div>
        </div>
      ) : (
        /* Tarjetas de Videos Publicados */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {publishedVideos.map((video) => {
            const preview = parseVideoEmbedOrDirectUrl(video.videoUrl);
            const platformInfo = getPlatformDetails(video.externalPlatform);
            const isYouTube = video.externalPlatform === 'youtube';

            return (
              <div
                key={video.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs hover:border-teal-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">
                  {/* Encabezado: Tema, Plataforma y Fecha */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 truncate">
                        {video.topic || 'Farmacia Asistencial'}
                      </span>
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${platformInfo.badgeBg}`}>
                        {platformInfo.name}
                      </span>
                    </div>

                    {video.publishedAt && (
                      <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1 shrink-0">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        <span>{new Date(video.publishedAt).toLocaleDateString()}</span>
                      </span>
                    )}
                  </div>

                  {/* 1. Título */}
                  <h4 className="text-base font-bold text-slate-900 font-display leading-snug">
                    {video.title}
                  </h4>

                  {/* 2. Reproductor integrado seguro o tarjeta de enlace oficial */}
                  <div className="rounded-xl overflow-hidden bg-slate-950 border border-slate-200 aspect-video flex items-center justify-center relative">
                    {isYouTube && preview.isValid && preview.embedUrl ? (
                      <iframe
                        src={preview.embedUrl}
                        title={video.title}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <div className="text-center p-6 space-y-3 text-white max-w-sm mx-auto">
                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mx-auto border border-white/20">
                          <Video className="w-6 h-6 text-teal-400" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-white">
                            Video en {platformInfo.name}
                          </p>
                          <p className="text-[11px] text-slate-300">
                            Cápsula oficial alojada en la plataforma oficial de {platformInfo.name}.
                          </p>
                        </div>
                        <a
                          href={video.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-transform active:scale-95 shadow-md cursor-pointer ${platformInfo.btnBg}`}
                        >
                          <span>Abrir en {platformInfo.name}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>

                  {/* 3. Comentario del Fundador (Distinguido y Prominente) */}
                  {video.founderComment && (
                    <div className="p-3.5 rounded-xl bg-gradient-to-br from-teal-50/90 to-emerald-50/60 border border-teal-200/80 space-y-1.5 shadow-2xs">
                      <div className="flex items-center gap-1.5 text-teal-900 font-bold text-xs">
                        <MessageSquareQuote className="w-4 h-4 text-teal-600 shrink-0" />
                        <span>Comentario Editorial del Fundador</span>
                      </div>
                      <p className="text-xs text-teal-950 italic leading-relaxed pl-2 border-l-2 border-teal-500">
                        «{video.founderComment}»
                      </p>
                    </div>
                  )}

                  {/* 4. Descripción o Resumen Educativo (si existe) */}
                  {video.description && (
                    <div className="space-y-1 text-xs text-slate-600 leading-relaxed">
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-700">
                        <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                        <span>Resumen Pedagógico:</span>
                      </div>
                      <p className="text-slate-600">{video.description}</p>
                    </div>
                  )}

                  {/* 5. Referencia anónima a la idea comunitaria que originó el video (si existe) */}
                  {(video.publicSuggestionContext || video.originSuggestionText) && (
                    <div className="p-2.5 rounded-xl bg-amber-50/60 border border-amber-200/60 text-[11px] text-amber-950 space-y-1">
                      <div className="flex items-center gap-1.5 text-amber-800 font-semibold text-[10px]">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                        <span>Idea comunitaria que inspiró esta cápsula:</span>
                      </div>
                      <p className="italic leading-relaxed text-amber-900/90 pl-1.5 border-l-2 border-amber-400">
                        «{video.publicSuggestionContext || video.originSuggestionText}»
                      </p>
                    </div>
                  )}
                </div>

                {/* Acciones del Video: Enlace oficial, Copiar enlace y Compartir */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    {/* Botón Abrir Enlace Oficial */}
                    {video.videoUrl && (
                      <a
                        href={video.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-teal-700 hover:text-teal-800 font-bold hover:underline"
                        title={`Abrir en ${platformInfo.name}`}
                      >
                        <span>Abrir en {platformInfo.name}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {/* Botón Copiar Enlace */}
                    <button
                      type="button"
                      onClick={() => handleCopyLink(video)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                        copiedVideoId === video.id
                          ? 'border-teal-500 bg-teal-50 text-teal-700'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                      title="Copiar enlace directo del video"
                    >
                      {copiedVideoId === video.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-teal-600" />
                          <span>¡Copiado!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-slate-500" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>

                    {/* Botón Compartir (Web Share API) */}
                    <button
                      type="button"
                      onClick={() => handleShare(video)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                      title="Compartir enlace del video"
                    >
                      <Share2 className="w-3.5 h-3.5 text-slate-500" />
                      <span>Compartir</span>
                    </button>

                    {/* Botón Reproducción a Pantalla Completa (para videos con embed disponible) */}
                    {isYouTube && preview.isValid && preview.embedUrl && (
                      <button
                        onClick={() => setActivePlayingVideo(video)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold transition-colors cursor-pointer shadow-2xs"
                        title="Ver en pantalla completa"
                      >
                        <Play className="w-3 h-3 fill-white" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal de Reproducción a Pantalla Completa (YouTube) */}
      {activePlayingVideo && activeEmbedData && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200 flex flex-col">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2 truncate pr-2">
                <Video className="w-4 h-4 text-teal-400 shrink-0" />
                <span className="text-xs font-bold truncate">{activePlayingVideo.title}</span>
              </div>
              <button
                onClick={() => setActivePlayingVideo(null)}
                className="text-slate-400 hover:text-white p-1 rounded cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video bg-black flex items-center justify-center">
              {activeEmbedData.isValid && activeEmbedData.embedUrl ? (
                <iframe
                  src={activeEmbedData.embedUrl}
                  title={activePlayingVideo.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="text-center p-6 text-slate-400 text-xs space-y-2">
                  <p>Reproducción embebida no disponible.</p>
                  {activePlayingVideo.videoUrl && (
                    <a
                      href={activePlayingVideo.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-teal-400 font-bold hover:underline"
                    >
                      <span>Abrir en plataforma oficial</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="p-4 bg-slate-50 space-y-3 max-h-60 overflow-y-auto">
              {activePlayingVideo.founderComment && (
                <div className="p-3 rounded-xl bg-teal-100/70 text-xs text-teal-950 space-y-1">
                  <span className="font-bold block text-teal-900">Comentario del Fundador:</span>
                  <p className="italic">«{activePlayingVideo.founderComment}»</p>
                </div>
              )}
              {activePlayingVideo.description && (
                <p className="text-xs text-slate-600 leading-relaxed">
                  {activePlayingVideo.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Administración para el Fundador */}
      <FounderVideoAdminModal
        isOpen={isFounderModalOpen}
        onClose={() => setIsFounderModalOpen(false)}
        onVideoPublishedOrUpdated={() => {
          loadData();
        }}
      />
    </div>
  );
};
