import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
  query,
  where,
  limit,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import {
  SuggestionVideo,
  SuggestionVideoStatus,
  StudentSuggestionSummary,
  SuggestionVideoAdminMeta,
  InPreparationTopicSummary,
  CommunityInPreparationDocument,
  ExternalVideoPlatform,
} from '../types/communityVideos';

/**
 * Anonimiza y limpia el texto de una sugerencia de estudiante.
 * Remueve correos electrónicos, RUTs y números de teléfono para proteger la privacidad.
 */
export function sanitizeSuggestionText(rawText: string): string {
  if (!rawText) return '';
  let sanitized = rawText.trim();
  // Remover correos electrónicos
  sanitized = sanitized.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[correo protegido]');
  // Remover números de teléfono chilenos o generales
  sanitized = sanitized.replace(/(\+?56\s?9?\s?)?\d{8,9}/g, '[teléfono protegido]');
  // Remover posibles RUTs
  sanitized = sanitized.replace(/\b\d{1,2}\.?\d{3}\.?\d{3}-?[\dkK]\b/g, '[identificación protegida]');
  return sanitized;
}

/**
 * Consulta pública para estudiantes: solo videos con status == 'published'.
 * Estrictamente protegido por reglas de Firestore.
 */
export async function fetchPublishedSuggestionVideos(): Promise<SuggestionVideo[]> {
  try {
    const videosRef = collection(db, 'suggestionVideos');
    const q = query(videosRef, where('status', '==', 'published'));
    const snapshot = await getDocs(q);

    const list: SuggestionVideo[] = [];
    snapshot.forEach((docSnap) => {
      const data = docSnap.data() as SuggestionVideo;
      list.push({
        ...data,
        id: docSnap.id,
      });
    });

    // Ordenar por publishedAt descendente
    list.sort((a, b) => {
      const dateA = new Date(a.publishedAt || a.createdAt).getTime();
      const dateB = new Date(b.publishedAt || b.createdAt).getTime();
      return dateB - dateA;
    });

    return list;
  } catch (error) {
    console.error('Error fetching published suggestion videos:', error);
    return [];
  }
}

/**
 * Consulta pública informativa: obtiene los temas de sugerencias que están "En preparación"
 * desde la estructura pública agregada /communityPublicSummaries/inPreparationTopics.
 * Mantiene los documentos administrativos de videos en preparación totalmente privados.
 */
export async function fetchInPreparationTopics(): Promise<InPreparationTopicSummary[]> {
  try {
    const docRef = doc(db, 'communityPublicSummaries', 'inPreparationTopics');
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const data = docSnap.data() as CommunityInPreparationDocument;
      if (Array.isArray(data?.topics)) {
        return data.topics;
      }
    }
  } catch (error) {
    console.warn('In preparation public summary not yet available:', error);
  }
  return [];
}

/**
 * Sincroniza la estructura pública agregada de temas en preparación.
 * Solo almacena { id, topic, updatedAt }, sin URLs ni metadatos privados.
 */
export async function syncInPreparationTopicsPublicSummary(): Promise<void> {
  try {
    const videosRef = collection(db, 'suggestionVideos');
    const q = query(videosRef, where('status', '==', 'in_preparation'), limit(15));
    const snapshot = await getDocs(q);

    const topics: InPreparationTopicSummary[] = [];
    snapshot.forEach((docSnap) => {
      const d = docSnap.data();
      if (d.topic) {
        topics.push({
          id: docSnap.id,
          topic: d.topic,
          updatedAt: d.updatedAt || d.createdAt || new Date().toISOString(),
        });
      }
    });

    const summaryRef = doc(db, 'communityPublicSummaries', 'inPreparationTopics');
    await setDoc(summaryRef, {
      topics,
      updatedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.warn('Failed syncing in-preparation public summary:', err);
  }
}

/**
 * Tipo enriquecido para el panel administrativo del Fundador.
 */
export interface AdminSuggestionVideoItem extends SuggestionVideo {
  originSuggestionId?: string | null;
  originSuggestionRawText?: string | null;
  createdByUserEmail?: string;
}

/**
 * Consulta administrativa exclusiva para el Fundador:
 * Obtiene todos los videos (borradores, en preparación, publicados, archivados)
 * y cruza sus metadatos administrativos privados.
 */
export async function fetchAllSuggestionVideosForAdmin(): Promise<AdminSuggestionVideoItem[]> {
  try {
    const videosRef = collection(db, 'suggestionVideos');
    const snapshot = await getDocs(videosRef);

    // Obtener metadatos administrativos privados de forma paralela
    const adminDocsRef = collection(db, 'suggestionVideosAdmin');
    const adminMap = new Map<string, SuggestionVideoAdminMeta>();
    try {
      const adminSnap = await getDocs(adminDocsRef);
      adminSnap.forEach((d) => {
        adminMap.set(d.id, d.data() as SuggestionVideoAdminMeta);
      });
    } catch {
      // Si la colección administrativa aún no tiene documentos, continuar
    }

    const list: AdminSuggestionVideoItem[] = [];
    snapshot.forEach((docSnap) => {
      const pubData = docSnap.data() as SuggestionVideo;
      const adminMeta = adminMap.get(docSnap.id);

      list.push({
        ...pubData,
        id: docSnap.id,
        // Enlazar metadatos administrativos si existen
        originSuggestionId: adminMeta?.originSuggestionId || (pubData as any).originSuggestionId || null,
        originSuggestionRawText: adminMeta?.originSuggestionRawText || (pubData as any).originSuggestionText || null,
        createdByUserEmail: adminMeta?.createdByUserEmail || (pubData as any).createdByUserEmail || 'dgonzalezcampos03@gmail.com',
      });
    });

    // Ordenar por fecha de actualización o creación más reciente
    list.sort((a, b) => new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime());
    return list;
  } catch (error) {
    console.error('Error fetching all suggestion videos for admin:', error);
    throw error;
  }
}

/**
 * Consulta administrativa exclusiva para el Fundador:
 * Obtiene las sugerencias enviadas por estudiantes para permitir vincularlas con videos.
 * Anonimiza los datos antes de presentarlos.
 */
export async function fetchStudentSuggestionsForAdmin(): Promise<StudentSuggestionSummary[]> {
  try {
    const suggestionsRef = collection(db, 'userSuggestions');
    const snapshot = await getDocs(suggestionsRef);

    const list: StudentSuggestionSummary[] = [];
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      if (data.suggestion) {
        list.push({
          id: docSnap.id,
          suggestion: sanitizeSuggestionText(data.suggestion),
          rating: typeof data.rating === 'number' ? data.rating : undefined,
          createdAt: data.createdAt || new Date().toISOString(),
        });
      }
    });

    list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return list;
  } catch (error) {
    console.error('Error fetching student suggestions for admin:', error);
    return [];
  }
}

/**
 * Lista blanca de dominios autorizados y plataformas permitidas:
 * 1. YouTube: youtube.com, www.youtube.com, youtu.be, www.youtu.be, m.youtube.com, www.youtube-nocookie.com
 * 2. Facebook: facebook.com, www.facebook.com, m.facebook.com, fb.watch
 * 3. Instagram: instagram.com, www.instagram.com
 */
export interface ExternalVideoValidation {
  valid: boolean;
  error?: string;
  platform?: ExternalVideoPlatform;
  embedUrl?: string;
  cleanUrl?: string;
  videoId?: string;
}

/**
 * Validación estricta mediante lista permitida de dominios autorizados.
 * Rechaza: HTTP no seguro, javascript:, data:, file:, blob:, código HTML o iframe, y dominios ajenos.
 */
export function validateExternalVideoUrl(rawUrl: string): ExternalVideoValidation {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return { valid: false, error: 'El enlace del video es obligatorio.' };
  }

  const trimmed = rawUrl.trim();

  // 1. Rechazo de scripts, iframes o inyecciones de código HTML
  if (/<[a-z][\s\S]*>/i.test(trimmed)) {
    return {
      valid: false,
      error: 'No se permite código HTML ni etiquetas iframe. Ingresa únicamente el enlace oficial en formato URL.',
    };
  }

  // 2. Rechazo de protocolos ejecutables o inseguros
  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('file:') ||
    lower.startsWith('blob:') ||
    lower.startsWith('vbscript:')
  ) {
    return {
      valid: false,
      error: 'Protocolo potencialmente peligroso o no autorizado. Solo se permite HTTPS seguro.',
    };
  }

  // 3. Exigencia de HTTPS seguro
  if (!trimmed.startsWith('https://')) {
    return {
      valid: false,
      error: 'El enlace debe utilizar el protocolo cifrado HTTPS (https://). No se admiten enlaces HTTP no seguros.',
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, error: 'El formato de la dirección URL no es válido.' };
  }

  if (parsed.protocol !== 'https:') {
    return { valid: false, error: 'Protocolo no admitido. Solo se permite HTTPS.' };
  }

  const host = parsed.hostname.toLowerCase();

  // --- 1. YOUTUBE ---
  const isYouTubeHost =
    host === 'youtube.com' ||
    host === 'www.youtube.com' ||
    host === 'm.youtube.com' ||
    host === 'youtu.be' ||
    host === 'www.youtu.be' ||
    host === 'www.youtube-nocookie.com';

  if (isYouTubeHost) {
    let videoId: string | null = null;

    if (host === 'youtu.be' || host === 'www.youtu.be') {
      videoId = parsed.pathname.slice(1).split('/')[0].split('?')[0];
    } else if (parsed.pathname.startsWith('/shorts/')) {
      videoId = parsed.pathname.replace('/shorts/', '').split('/')[0].split('?')[0];
    } else if (parsed.pathname.startsWith('/embed/')) {
      videoId = parsed.pathname.replace('/embed/', '').split('/')[0].split('?')[0];
    } else if (parsed.pathname.startsWith('/live/')) {
      videoId = parsed.pathname.replace('/live/', '').split('/')[0].split('?')[0];
    } else {
      videoId = parsed.searchParams.get('v');
    }

    if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return {
        valid: false,
        error: 'El enlace de YouTube debe contener un identificador de video válido (11 caracteres alfanuméricos).',
      };
    }

    const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`;
    return {
      valid: true,
      platform: 'youtube',
      videoId,
      embedUrl,
      cleanUrl: trimmed,
    };
  }

  // --- 2. FACEBOOK ---
  const isFacebookHost =
    host === 'facebook.com' ||
    host === 'www.facebook.com' ||
    host === 'm.facebook.com' ||
    host === 'fb.watch';

  if (isFacebookHost) {
    // Validar rutas típicas de videos, reels o watch
    const path = parsed.pathname;
    const isWatch = path.includes('/watch') || host === 'fb.watch';
    const isVideos = path.includes('/videos/') || path.includes('/video/');
    const isReel = path.includes('/reel/') || path.includes('/reels/');
    const hasVParam = !!parsed.searchParams.get('v');

    if (!isWatch && !isVideos && !isReel && !hasVParam && path.length <= 1) {
      return {
        valid: false,
        error: 'Ingresa un enlace directo al video, reel o publicación con video de Facebook.',
      };
    }

    // URL oficial sanitizada para plugin de video de Facebook
    const safeEncodedHref = encodeURIComponent(trimmed);
    const embedUrl = `https://www.facebook.com/plugins/video.php?href=${safeEncodedHref}&show_text=false&autoplay=false`;

    return {
      valid: true,
      platform: 'facebook',
      embedUrl,
      cleanUrl: trimmed,
    };
  }

  // --- 3. INSTAGRAM ---
  const isInstagramHost = host === 'instagram.com' || host === 'www.instagram.com';
  if (isInstagramHost) {
    const path = parsed.pathname;
    // Extraer identificador de post (/p/ID), reel (/reel/ID) o tv (/tv/ID)
    const match = path.match(/\/(?:reel|reels|p|tv)\/([a-zA-Z0-9_-]+)/);
    const contentId = match ? match[1] : null;

    if (!contentId) {
      return {
        valid: false,
        error: 'El enlace de Instagram debe corresponder a un reel, video o publicación específica (/reel/... o /p/...).',
      };
    }

    // Incrustación oficial segura de Instagram (solo con identificador validado, sin scripts arbitrarios)
    const embedUrl = `https://www.instagram.com/p/${contentId}/embed/captioned/`;

    return {
      valid: true,
      platform: 'instagram',
      videoId: contentId,
      embedUrl,
      cleanUrl: trimmed,
    };
  }

  // Si no pertenece a ninguna de las 3 plataformas autorizadas:
  return {
    valid: false,
    error: `Plataforma no autorizada (${host}). Solo se permiten enlaces oficiales HTTPS de YouTube, Facebook e Instagram.`,
  };
}

/**
 * Parámetros de entrada para guardar un video
 */
export interface SaveSuggestionVideoInput {
  title: string;
  videoUrl: string;
  founderComment?: string;
  description?: string;
  topic?: string;
  status: SuggestionVideoStatus;
  publicSuggestionContext?: string | null;
  // Metadatos administrativos que se guardan en la estructura privada
  originSuggestionId?: string | null;
  originSuggestionRawText?: string | null;
  createdByUserEmail?: string;
  publishedAt?: string | null;
}

/**
 * Guarda o actualiza un video aplicando estricta separación de datos:
 * - Documento público: /suggestionVideos/{videoId} (Sin correos ni identificadores privados).
 * - Documento administrativo: /suggestionVideosAdmin/{videoId} (Solo accesible al Fundador).
 */
export async function saveSuggestionVideoToFirestore(
  videoData: SaveSuggestionVideoInput,
  existingId?: string
): Promise<string> {
  const videoId = existingId || `vid_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  const now = new Date().toISOString();

  // Validaciones obligatorias de datos
  if (!videoData.title || !videoData.title.trim()) {
    throw new Error('El título del video es obligatorio.');
  }

  const urlValidation = validateExternalVideoUrl(videoData.videoUrl);
  if (!urlValidation.valid) {
    throw new Error(urlValidation.error || 'URL de video no válida');
  }

  // founderComment es obligatorio ÚNICAMENTE al publicar
  const cleanComment = (videoData.founderComment || '').trim();
  if (videoData.status === 'published' && !cleanComment) {
    throw new Error('El comentario del fundador para la comunidad es obligatorio para publicar el video.');
  }

  // 1. Guardar documento público en /suggestionVideos/{videoId}
  // NUNCA incluir createdByUserEmail ni originSuggestionId aquí.
  const docRef = doc(db, 'suggestionVideos', videoId);
  const publicPayload: SuggestionVideo = {
    id: videoId,
    title: videoData.title.trim(),
    videoUrl: urlValidation.cleanUrl || videoData.videoUrl.trim(),
    founderComment: cleanComment,
    description: (videoData.description || '').trim(),
    topic: (videoData.topic || 'Farmacia Asistencial y Comunitaria').trim(),
    externalPlatform: urlValidation.platform || 'other',
    embedUrl: urlValidation.embedUrl || null,
    status: videoData.status,
    publicSuggestionContext: videoData.publicSuggestionContext ? videoData.publicSuggestionContext.trim() : null,
    publishedAt:
      videoData.status === 'published'
        ? videoData.publishedAt || now
        : null,
    createdAt: existingId ? (videoData as any).createdAt || now : now,
    updatedAt: now,
  };

  await setDoc(docRef, publicPayload, { merge: true });

  // 2. Guardar metadatos administrativos en /suggestionVideosAdmin/{videoId}
  // Colección privada restringida exclusivamente a isMasterAdmin()
  const adminDocRef = doc(db, 'suggestionVideosAdmin', videoId);
  const adminPayload: SuggestionVideoAdminMeta = {
    videoId,
    originSuggestionId: videoData.originSuggestionId || null,
    originSuggestionRawText: videoData.originSuggestionRawText || null,
    createdByUserEmail: videoData.createdByUserEmail || 'dgonzalezcampos03@gmail.com',
    createdAt: existingId ? (videoData as any).createdAt || now : now,
    updatedAt: now,
  };

  await setDoc(adminDocRef, adminPayload, { merge: true });

  // 3. Sincronizar el resumen público de temas en preparación
  await syncInPreparationTopicsPublicSummary();

  return videoId;
}

/**
 * Actualiza únicamente el estado de publicación de un video.
 */
export async function updateVideoStatusInFirestore(
  videoId: string,
  newStatus: SuggestionVideoStatus
): Promise<void> {
  const docRef = doc(db, 'suggestionVideos', videoId);
  const now = new Date().toISOString();
  const updateData: Partial<SuggestionVideo> = {
    status: newStatus,
    updatedAt: now,
  };
  if (newStatus === 'published') {
    updateData.publishedAt = now;
  }
  await setDoc(docRef, updateData, { merge: true });

  // Sincronizar el resumen público de temas en preparación
  await syncInPreparationTopicsPublicSummary();
}

/**
 * Elimina un video de Firestore tanto público como administrativo.
 */
export async function deleteSuggestionVideoFromFirestore(videoId: string): Promise<void> {
  const docRef = doc(db, 'suggestionVideos', videoId);
  const adminDocRef = doc(db, 'suggestionVideosAdmin', videoId);

  await Promise.all([
    deleteDoc(docRef),
    deleteDoc(adminDocRef).catch(() => {}),
  ]);

  // Sincronizar el resumen público de temas en preparación
  await syncInPreparationTopicsPublicSummary();
}

/**
 * Convierte URLs estándar de YouTube, Facebook o Instagram en especificaciones seguras para iframe o enlace.
 */
export function parseVideoEmbedOrDirectUrl(url: string | null | undefined): {
  type: ExternalVideoPlatform | 'none';
  embedUrl?: string;
  directUrl?: string;
  isValid: boolean;
  error?: string;
} {
  if (!url || typeof url !== 'string') {
    return { type: 'none', isValid: false };
  }

  const validation = validateExternalVideoUrl(url);
  if (!validation.valid) {
    return {
      type: 'none',
      isValid: false,
      error: validation.error,
    };
  }

  return {
    type: validation.platform || 'other',
    embedUrl: validation.embedUrl,
    directUrl: validation.cleanUrl,
    isValid: true,
  };
}
