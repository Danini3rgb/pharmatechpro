import React, { useState, useEffect } from 'react';
import {
  X,
  Video,
  Film,
  Sparkles,
  Link2,
  CheckCircle2,
  AlertCircle,
  Eye,
  Trash2,
  Lock,
  Layers,
  Clock,
  ExternalLink,
  RefreshCw,
  Info,
  MessageSquare,
  HelpCircle,
  Edit3,
} from 'lucide-react';
import { useSubscription, MASTER_ADMIN_EMAIL } from '../../context/SubscriptionContext';
import { useAuth } from '../../context/AuthContext';
import {
  SuggestionVideo,
  SuggestionVideoStatus,
  StudentSuggestionSummary,
} from '../../types/communityVideos';
import {
  fetchStudentSuggestionsForAdmin,
  fetchAllSuggestionVideosForAdmin,
  saveSuggestionVideoToFirestore,
  updateVideoStatusInFirestore,
  deleteSuggestionVideoFromFirestore,
  validateExternalVideoUrl,
  parseVideoEmbedOrDirectUrl,
  SaveSuggestionVideoInput,
  AdminSuggestionVideoItem,
} from '../../services/communityVideosService';

interface FounderVideoAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVideoPublishedOrUpdated?: () => void;
}

export const FounderVideoAdminModal: React.FC<FounderVideoAdminModalProps> = ({
  isOpen,
  onClose,
  onVideoPublishedOrUpdated,
}) => {
  const { isMasterAdmin } = useSubscription();
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState<'manage' | 'editor'>('manage');
  const [existingVideos, setExistingVideos] = useState<AdminSuggestionVideoItem[]>([]);
  const [studentSuggestions, setStudentSuggestions] = useState<StudentSuggestionSummary[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Form states
  const [editingVideoId, setEditingVideoId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [founderComment, setFounderComment] = useState('');
  const [description, setDescription] = useState('');
  const [topic, setTopic] = useState('');

  // Sugerencia de origen y síntesis anónima editable
  const [selectedSuggestionId, setSelectedSuggestionId] = useState<string | null>(null);
  const [originSuggestionRawText, setOriginSuggestionRawText] = useState('');
  const [publicSuggestionContext, setPublicSuggestionContext] = useState('');

  const [videoStatus, setVideoStatus] = useState<SuggestionVideoStatus>('draft');
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Cargar datos al abrir modal
  useEffect(() => {
    if (!isOpen) return;
    if (!isMasterAdmin) return;

    loadData();
  }, [isOpen, isMasterAdmin]);

  const loadData = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const [videos, suggestions] = await Promise.all([
        fetchAllSuggestionVideosForAdmin(),
        fetchStudentSuggestionsForAdmin(),
      ]);
      setExistingVideos(videos);
      setStudentSuggestions(suggestions);
    } catch (err: any) {
      setErrorMessage(`Error al cargar datos administrativos: ${err?.message || 'Error de permisos'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setEditingVideoId(null);
    setTitle('');
    setVideoUrl('');
    setFounderComment('');
    setDescription('');
    setTopic('');
    setSelectedSuggestionId(null);
    setOriginSuggestionRawText('');
    setPublicSuggestionContext('');
    setVideoStatus('draft');
    setShowPreviewModal(false);
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  const handleStartCreate = () => {
    resetForm();
    setActiveTab('editor');
  };

  const handleStartEdit = (video: AdminSuggestionVideoItem) => {
    resetForm();
    setEditingVideoId(video.id);
    setTitle(video.title);
    setVideoUrl(video.videoUrl || '');
    setFounderComment(video.founderComment || '');
    setDescription(video.description || '');
    setTopic(video.topic || '');
    setSelectedSuggestionId(video.originSuggestionId || null);
    setOriginSuggestionRawText(video.originSuggestionRawText || '');
    setPublicSuggestionContext(video.publicSuggestionContext || video.originSuggestionText || '');
    setVideoStatus(video.status);
    setActiveTab('editor');
  };

  const handleSelectSuggestion = (suggestion: StudentSuggestionSummary) => {
    setSelectedSuggestionId(suggestion.id);
    setOriginSuggestionRawText(suggestion.suggestion);

    // Sugerir un tema general si está vacío
    if (!topic) {
      const words = suggestion.suggestion.split(' ').slice(0, 4).join(' ');
      setTopic(`Consulta: ${words}...`);
    }

    // Inicializar síntesis anónima sugerida para que el fundador la edite
    if (!publicSuggestionContext) {
      const cleanBrief = suggestion.suggestion.slice(0, 120);
      setPublicSuggestionContext(`Consulta sobre ${cleanBrief}...`);
    }
  };

  // Validación de enlace en tiempo real
  const urlValidation = videoUrl.trim()
    ? validateExternalVideoUrl(videoUrl.trim())
    : null;

  const previewEmbedData = videoUrl.trim()
    ? parseVideoEmbedOrDirectUrl(videoUrl.trim())
    : null;

  const handleSaveVideo = async (targetStatus: SuggestionVideoStatus) => {
    // 1. Validaciones obligatorias de título y enlace
    if (!title.trim()) {
      setErrorMessage('El título del video es obligatorio.');
      return;
    }
    if (!videoUrl.trim()) {
      setErrorMessage('El enlace externo del video (YouTube, Facebook o Instagram) es obligatorio.');
      return;
    }
    const checkUrl = validateExternalVideoUrl(videoUrl.trim());
    if (!checkUrl.valid) {
      setErrorMessage(checkUrl.error || 'El enlace del video no es válido o proviene de una plataforma no permitida.');
      return;
    }

    // 2. Comentario del fundador: OBLIGATORIO al publicar, OPCIONAL en borradores
    if (targetStatus === 'published' && !founderComment.trim()) {
      setErrorMessage('El comentario del fundador para la comunidad es obligatorio para publicar el video.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const payload: SaveSuggestionVideoInput = {
        title: title.trim(),
        videoUrl: checkUrl.cleanUrl || videoUrl.trim(),
        founderComment: founderComment.trim(),
        description: description.trim(),
        topic: topic.trim() || 'Farmacia Asistencial y Comunitaria',
        status: targetStatus,
        publicSuggestionContext: publicSuggestionContext.trim() || null,
        // Metadatos privados que se guardan en suggestionVideosAdmin
        originSuggestionId: selectedSuggestionId || null,
        originSuggestionRawText: originSuggestionRawText.trim() || null,
        createdByUserEmail: user?.email || MASTER_ADMIN_EMAIL,
        publishedAt: targetStatus === 'published' ? new Date().toISOString() : null,
      };

      await saveSuggestionVideoToFirestore(payload, editingVideoId || undefined);

      setSuccessMessage(
        targetStatus === 'published'
          ? '¡Video publicado exitosamente en la sección Comunidad!'
          : targetStatus === 'in_preparation'
          ? 'Video guardado en estado "En preparación" (tema agregado al panel informativo).'
          : 'Borrador guardado exitosamente (puedes completarlo más tarde).'
      );

      await loadData();
      if (onVideoPublishedOrUpdated) onVideoPublishedOrUpdated();

      setTimeout(() => {
        setActiveTab('manage');
        resetForm();
      }, 1400);
    } catch (err: any) {
      console.error('Error saving video:', err);
      setErrorMessage(`Error al guardar en Firestore: ${err?.message || 'Error de red'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTogglePublish = async (video: AdminSuggestionVideoItem) => {
    const nextStatus: SuggestionVideoStatus = video.status === 'published' ? 'draft' : 'published';

    // Para publicar desde el catálogo rápido, validar que tenga comentario
    if (nextStatus === 'published' && !video.founderComment?.trim()) {
      alert('Para publicar este video debes agregar un comentario del fundador. Haz clic en "Editar" primero.');
      return;
    }

    try {
      await updateVideoStatusInFirestore(video.id, nextStatus);
      await loadData();
      if (onVideoPublishedOrUpdated) onVideoPublishedOrUpdated();
    } catch (err: any) {
      alert(`Error al actualizar estado: ${err?.message || 'Error'}`);
    }
  };

  const handleDelete = async (video: AdminSuggestionVideoItem) => {
    if (!window.confirm(`¿Seguro que deseas eliminar el video "${video.title}"? Esta acción no se puede deshacer.`)) {
      return;
    }
    try {
      await deleteSuggestionVideoFromFirestore(video.id);
      await loadData();
      if (onVideoPublishedOrUpdated) onVideoPublishedOrUpdated();
    } catch (err: any) {
      alert(`Error al eliminar: ${err?.message || 'Error'}`);
    }
  };

  if (!isOpen) return null;

  // Verificación estricta de seguridad: si no es el Administrador Maestro, bloquear acceso
  if (!isMasterAdmin) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 text-center border border-slate-200 shadow-2xl">
          <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Acceso Privado Restringido</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Este panel administrativo es de uso exclusivo para el Fundador de PharmaTech Pro ({MASTER_ADMIN_EMAIL}). Requiere sesión oficial autenticada en Firebase.
          </p>
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
          >
            Entendido y Cerrar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Header del Panel */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center">
              <Film className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-white font-display">
                  Administrar videos de sugerencias
                </h3>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30">
                  Fundador
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Publicación de cápsulas educativas con privacidad protegida y comentario editorial.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Barra de pestañas */}
        <div className="flex items-center justify-between px-5 pt-3 border-b border-slate-200 bg-slate-50 shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('manage')}
              className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                activeTab === 'manage'
                  ? 'border-teal-600 text-teal-700 bg-white rounded-t-lg'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Videos Registrados ({existingVideos.length})
            </button>
            <button
              onClick={handleStartCreate}
              className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                activeTab === 'editor'
                  ? 'border-teal-600 text-teal-700 bg-white rounded-t-lg'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {editingVideoId ? 'Editar Video' : '+ Publicar por Enlace Externo'}
            </button>
          </div>

          <button
            onClick={loadData}
            disabled={isLoading}
            className="text-[11px] text-slate-600 hover:text-teal-700 flex items-center gap-1 cursor-pointer font-medium"
            title="Recargar datos"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Actualizar</span>
          </button>
        </div>

        {/* Mensajes de Alerta */}
        {errorMessage && (
          <div className="mx-5 mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <span className="font-semibold block">Aviso técnico:</span>
              <span>{errorMessage}</span>
            </div>
            <button onClick={() => setErrorMessage(null)} className="text-rose-500 hover:text-rose-700">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {successMessage && (
          <div className="mx-5 mt-4 p-3 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
            <span className="font-semibold">{successMessage}</span>
          </div>
        )}

        {/* Contenido según pestaña */}
        <div className="p-5 overflow-y-auto flex-1 space-y-5">
          {activeTab === 'manage' ? (
            /* TAB 1: LISTADO DE VIDEOS */
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Catálogo de Videos de Sugerencias</h4>
                  <p className="text-xs text-slate-500">
                    Videos publicados para estudiantes, en preparación o guardados como borrador.
                  </p>
                </div>
                <button
                  onClick={handleStartCreate}
                  className="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs flex items-center gap-1.5"
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Nuevo Video por Enlace</span>
                </button>
              </div>

              {isLoading ? (
                <div className="text-center py-12 text-slate-400 text-xs flex flex-col items-center gap-2">
                  <RefreshCw className="w-6 h-6 animate-spin text-teal-600" />
                  <span>Cargando videos de Firestore...</span>
                </div>
              ) : existingVideos.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50 p-6 space-y-3">
                  <Film className="w-10 h-10 text-slate-400 mx-auto" />
                  <p className="text-xs font-bold text-slate-700">Aún no hay videos registrados</p>
                  <p className="text-[11px] text-slate-500 max-w-sm mx-auto">
                    Publica un video ingresando el enlace de YouTube, Facebook o Instagram, tu comentario del fundador y una síntesis anónima.
                  </p>
                  <button
                    onClick={handleStartCreate}
                    className="mt-2 px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 transition-colors cursor-pointer"
                  >
                    Publicar Primer Video
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {existingVideos.map((vid) => (
                    <div
                      key={vid.id}
                      className="p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 shadow-xs flex flex-col justify-between space-y-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase ${
                              vid.status === 'published'
                                ? 'bg-teal-100 text-teal-800 border border-teal-200'
                                : vid.status === 'in_preparation'
                                ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                : 'bg-slate-100 text-slate-700 border border-slate-200'
                            }`}
                          >
                            {vid.status === 'published'
                              ? 'Publicado'
                              : vid.status === 'in_preparation'
                              ? 'En preparación'
                              : 'Borrador'}
                          </span>

                          <span className="text-[10px] text-slate-400 font-mono">
                            {vid.updatedAt ? new Date(vid.updatedAt).toLocaleDateString() : 'Borrador'}
                          </span>
                        </div>

                        <h5 className="text-xs font-bold text-slate-900 line-clamp-1">{vid.title}</h5>

                        {/* Comentario del fundador */}
                        {vid.founderComment && (
                          <div className="p-2.5 rounded-lg bg-teal-50/70 border border-teal-200/60 text-[11px] text-teal-950 space-y-1">
                            <span className="text-[10px] font-bold text-teal-800 block">
                              💬 Comentario del Fundador:
                            </span>
                            <p className="line-clamp-2 italic leading-relaxed">
                              «{vid.founderComment}»
                            </p>
                          </div>
                        )}

                        {vid.description && (
                          <p className="text-[11px] text-slate-600 line-clamp-2">{vid.description}</p>
                        )}

                        {/* Síntesis anónima pública */}
                        {(vid.publicSuggestionContext || vid.originSuggestionText) && (
                          <div className="p-2 rounded bg-slate-50 border border-slate-100 text-[10px] text-slate-600 italic line-clamp-2">
                            💡 Síntesis pública: "{vid.publicSuggestionContext || vid.originSuggestionText}"
                          </div>
                        )}
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleStartEdit(vid)}
                            className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-[11px] font-semibold transition-colors cursor-pointer"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => handleTogglePublish(vid)}
                            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                              vid.status === 'published'
                                ? 'border border-amber-200 text-amber-700 bg-amber-50 hover:bg-amber-100'
                                : 'border border-teal-200 text-teal-700 bg-teal-50 hover:bg-teal-100'
                            }`}
                          >
                            {vid.status === 'published' ? 'Despublicar' : 'Publicar'}
                          </button>
                        </div>

                        <button
                          onClick={() => handleDelete(vid)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Eliminar video"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* TAB 2: EDITOR / CREACIÓN DE VIDEO POR ENLACE EXTERNO */
            <div className="space-y-6">
              {/* 1. Vinculación y Anonimización Editable de Sugerencias */}
              <div className="p-4 rounded-xl bg-teal-50/50 border border-teal-100 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-teal-600" />
                    <span className="text-xs font-bold text-slate-900">
                      Sugerencia de origen (Opcional & Editable)
                    </span>
                  </div>
                  {selectedSuggestionId && (
                    <button
                      onClick={() => {
                        setSelectedSuggestionId(null);
                        setOriginSuggestionRawText('');
                        setPublicSuggestionContext('');
                      }}
                      className="text-[10px] text-teal-700 font-semibold hover:underline cursor-pointer"
                    >
                      Desvincular
                    </button>
                  )}
                </div>

                {studentSuggestions.length > 0 ? (
                  <div className="space-y-2">
                    <p className="text-[11px] text-slate-600">
                      Puedes seleccionar una sugerencia real enviada por los estudiantes para vincularla internamente:
                    </p>
                    <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1">
                      {studentSuggestions.slice(0, 10).map((sug) => (
                        <div
                          key={sug.id}
                          onClick={() => handleSelectSuggestion(sug)}
                          className={`p-2.5 rounded-lg text-xs border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                            selectedSuggestionId === sug.id
                              ? 'border-teal-500 bg-teal-100/70 text-teal-950 font-medium'
                              : 'border-slate-200 bg-white hover:bg-teal-50/40 text-slate-700'
                          }`}
                        >
                          <div className="flex items-start gap-2 flex-1 min-w-0">
                            <span className="text-[10px] text-teal-700 font-bold shrink-0">💡</span>
                            <span className="line-clamp-2 leading-relaxed text-[11px]">"{sug.suggestion}"</span>
                          </div>
                          <span className="text-[10px] font-mono text-slate-400 shrink-0">
                            {new Date(sug.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-500 italic">
                    No hay sugerencias registradas en Firestore todavía. Puedes ingresar una síntesis conceptual manualmente abajo.
                  </p>
                )}

                {/* Área de Redacción y Anonimización por el Fundador */}
                <div className="space-y-2 pt-2 border-t border-teal-200/60">
                  {originSuggestionRawText && (
                    <div className="p-2.5 rounded-lg bg-white border border-teal-200 text-[11px] text-slate-600 space-y-1">
                      <span className="text-[10px] font-bold text-teal-800 uppercase block">
                        Texto original recibido (Privado para el Fundador):
                      </span>
                      <p className="italic">"{originSuggestionRawText}"</p>
                    </div>
                  )}

                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        <Edit3 className="w-3.5 h-3.5 text-teal-600" />
                        <span>Síntesis anónima editable para mostrar al público (Opcional)</span>
                      </label>
                      <span className="text-[10px] text-slate-400">{publicSuggestionContext.length}/400</span>
                    </div>
                    <textarea
                      rows={2}
                      value={publicSuggestionContext}
                      onChange={(e) => setPublicSuggestionContext(e.target.value)}
                      placeholder="Redacta o sintetiza la duda de forma anónima y conceptual (ej: 'Duda sobre cálculo de dosis en infusión continua...'). Si dejas este campo vacío, no se mostrará ninguna sugerencia en la tarjeta pública."
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white focus:outline-hidden focus:ring-1 focus:ring-teal-500 leading-relaxed"
                      maxLength={400}
                    />
                    <p className="text-[10px] text-slate-500">
                      Garantía de privacidad: Nunca publiques nombres, sedes, hospitales o datos que identifiquen al estudiante.
                    </p>
                  </div>
                </div>
              </div>

              {/* 2. Formulario de Campos Obligatorios y Opcionales */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Título del Video (Obligatorio) */}
                <div className="sm:col-span-2 space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-800">
                      Título del video *
                    </label>
                    <span className="text-[10px] text-slate-400">{title.length}/150</span>
                  </div>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ej. Reconstitución de Ceftriaxona y D.S. 466"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-teal-500 font-medium"
                    maxLength={150}
                  />
                </div>

                {/* Enlace del Video (Obligatorio) con Detección Automática de Plataforma */}
                <div className="sm:col-span-2 space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <Link2 className="w-3.5 h-3.5 text-teal-600" />
                      <span>Enlace externo del video (YouTube, Facebook o Instagram) *</span>
                    </label>
                    {urlValidation && (
                      <span
                        className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 ${
                          urlValidation.valid && urlValidation.platform === 'youtube'
                            ? 'bg-red-600 text-white'
                            : urlValidation.valid && urlValidation.platform === 'facebook'
                            ? 'bg-blue-600 text-white'
                            : urlValidation.valid && urlValidation.platform === 'instagram'
                            ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 text-white'
                            : urlValidation.valid
                            ? 'bg-teal-700 text-white'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {urlValidation.valid ? (
                          <>
                            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                            <span>
                              {urlValidation.platform === 'youtube'
                                ? 'YouTube'
                                : urlValidation.platform === 'facebook'
                                ? 'Facebook'
                                : urlValidation.platform === 'instagram'
                                ? 'Instagram'
                                : 'Detectado'}
                            </span>
                          </>
                        ) : (
                          'ENLACE NO VÁLIDO'
                        )}
                      </span>
                    )}
                  </div>
                  <input
                    type="url"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://www.youtube.com/... o https://www.facebook.com/... o https://www.instagram.com/..."
                    className={`w-full px-3 py-2 text-xs border rounded-xl focus:outline-hidden focus:ring-1 ${
                      urlValidation && !urlValidation.valid
                        ? 'border-rose-400 focus:ring-rose-500'
                        : 'border-slate-300 focus:ring-teal-500'
                    }`}
                  />
                  {urlValidation && !urlValidation.valid && (
                    <p className="text-[11px] text-rose-600 font-medium mt-1">
                      {urlValidation.error}
                    </p>
                  )}
                  <div className="pt-1 flex flex-wrap items-center gap-2 text-[10px] text-slate-500">
                    <span className="font-semibold text-slate-700">Plataformas autorizadas:</span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-red-700 font-semibold">
                      YouTube (videos, Shorts, compartir)
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-blue-700 font-semibold">
                      Facebook (videos, reels, publicaciones)
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-pink-700 font-semibold">
                      Instagram (reels, publicaciones)
                    </span>
                  </div>
                </div>

                {/* Comentario del Fundador (Obligatorio al publicar, Opcional al guardar borrador) */}
                <div className="sm:col-span-2 space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-teal-600" />
                      <span>
                        Comentario del fundador para la comunidad{' '}
                        {videoStatus === 'published' ? '*' : '(Obligatorio para publicar)'}
                      </span>
                    </label>
                    <span className="text-[10px] text-slate-400">{founderComment.length}/2000</span>
                  </div>
                  <textarea
                    rows={3}
                    value={founderComment}
                    onChange={(e) => setFounderComment(e.target.value)}
                    placeholder="Escribe tu mensaje directo a los estudiantes: fundamentación clínica, alertas sanitarias y buenas prácticas. (Puedes guardar como borrador y completarlo después)..."
                    className="w-full px-3 py-2 text-xs border border-teal-300/80 bg-teal-50/20 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-teal-500 leading-relaxed"
                    maxLength={2000}
                  />
                  <p className="text-[10px] text-slate-500">
                    Se mostrará con formato destacado en la tarjeta del video publicado. Se almacena como texto plano seguro.
                  </p>
                </div>

                {/* Tema de Farmacia (Opcional) */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    Tema de farmacia (Opcional)
                  </label>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Ej. Dosificación y Cálculos, Cadena de Frío, D.S. 466"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-teal-500"
                    maxLength={80}
                  />
                </div>

                {/* Estado */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Estado del video</label>
                  <select
                    value={videoStatus}
                    onChange={(e) => setVideoStatus(e.target.value as SuggestionVideoStatus)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white focus:outline-hidden focus:ring-1 focus:ring-teal-500"
                  >
                    <option value="draft">Borrador (Privado, solo visible para el Fundador)</option>
                    <option value="in_preparation">En preparación (Tema visible en resumen comunitario)</option>
                    <option value="published">Publicado (Visible y reproducible para estudiantes)</option>
                  </select>
                </div>

                {/* Descripción o Resumen Educativo (Opcional) */}
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    Descripción o resumen educativo (Opcional)
                  </label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Resumen pedagógico o puntos clave del video..."
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-teal-500"
                    maxLength={1000}
                  />
                </div>
              </div>

              {/* 3. Panel de Previsualización */}
              {showPreviewModal && previewEmbedData && (
                <div className="p-4 rounded-xl border border-slate-300 bg-slate-950 text-white space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4 text-teal-400" />
                      <span className="text-xs font-bold">Previsualización del Reproductor Integrado</span>
                    </div>
                    <span className="text-[10px] font-mono uppercase text-slate-400">
                      {previewEmbedData.type}
                    </span>
                  </div>

                  <div className="aspect-video max-h-72 mx-auto rounded-lg overflow-hidden bg-black flex items-center justify-center">
                    {previewEmbedData.isValid && previewEmbedData.embedUrl ? (
                      <iframe
                        src={previewEmbedData.embedUrl}
                        title={title || 'Previsualización'}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <div className="text-center p-6 space-y-2 text-slate-400 text-xs">
                        <AlertCircle className="w-6 h-6 text-amber-400 mx-auto" />
                        <p>No se pudo generar un reproductor integrado para esta dirección.</p>
                        {videoUrl.trim() && (
                          <a
                            href={videoUrl.trim()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-teal-400 font-bold hover:underline text-[11px]"
                          >
                            <span>Probar abrir en plataforma original</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 4. Botones de Acción */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('manage')}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!videoUrl.trim()) {
                        setErrorMessage('Ingresa primero el enlace del video para previsualizarlo.');
                        return;
                      }
                      setShowPreviewModal(!showPreviewModal);
                    }}
                    className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5 text-teal-600" />
                    <span>{showPreviewModal ? 'Ocultar Previsualización' : 'Previsualizar'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => handleSaveVideo('draft')}
                    className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
                    title="Guarda como borrador sin necesidad de comentario definitivo"
                  >
                    Guardar borrador
                  </button>

                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => handleSaveVideo('published')}
                    className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{editingVideoId ? 'Actualizar y Publicar' : 'Publicar video'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
