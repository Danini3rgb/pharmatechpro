/**
 * Tipos y modelos de datos para la sección
 * "Videos nacidos de tus sugerencias" en PharmaTech Pro.
 * Diseñado con estricta separación entre datos públicos y metadatos administrativos.
 */

export type SuggestionVideoStatus = 'draft' | 'in_preparation' | 'published' | 'archived';

export interface StudentSuggestionSummary {
  id: string;
  suggestion: string;
  rating?: number;
  createdAt: string;
  // NOTA DE PRIVACIDAD: userEmail, userName y userId nunca se exponen al público.
}

export type ExternalVideoPlatform = 'youtube' | 'facebook' | 'instagram' | 'other';

/**
 * Entidad pública expuesta en la colección /suggestionVideos/{videoId}
 * No contiene correos, identificadores de estudiantes ni referencias internas.
 */
export interface SuggestionVideo {
  id: string;
  title: string;
  videoUrl: string; // Enlace obligatorio del video en plataforma externa autorizada
  founderComment: string; // Comentario editorial del Fundador para la comunidad (obligatorio al publicar)
  description?: string; // Descripción o resumen educativo opcional
  topic?: string; // Tema opcional de farmacia
  status: SuggestionVideoStatus;
  externalPlatform?: ExternalVideoPlatform;
  embedUrl?: string | null; // URL oficial de inserción segura (iframe sanitizado)
  
  // Síntesis anónima redactada/editada por el fundador (100% conceptual, sin datos del alumno)
  publicSuggestionContext?: string | null;
  // Compatibilidad con registros previos:
  originSuggestionText?: string | null;

  publishedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * Metadatos administrativos privados almacenados exclusivamente en
 * /suggestionVideosAdmin/{videoId} con acceso restringido al Administrador Maestro.
 */
export interface SuggestionVideoAdminMeta {
  videoId: string;
  originSuggestionId?: string | null;
  originSuggestionRawText?: string | null;
  createdByUserEmail: string;
  updatedAt: string;
  createdAt: string;
}

/**
 * Resumen público de temas en preparación para la comunidad
 * Almacenado en /communityPublicSummaries/inPreparationTopics
 * No contiene enlaces de video, borradores ni datos privados.
 */
export interface InPreparationTopicSummary {
  id: string;
  topic: string;
  updatedAt: string;
}

export interface CommunityInPreparationDocument {
  topics: InPreparationTopicSummary[];
  updatedAt: string;
}
