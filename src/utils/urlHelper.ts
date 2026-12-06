/**
 * Utilidades para resolución y generación de enlaces universales de PharmaTech Pro.
 * Garantiza que los enlaces compartidos y códigos QR funcionen en cualquier celular,
 * tablet o computador sin generar errores de "Página no encontrada".
 */

export const APP_NAME = 'PharmaTech Pro';
export const APP_SLUG = 'pharmatech-pro';
export const APP_FULL_TITLE = 'PharmaTech Pro — Capacitación y Práctica en Farmacia';

// URL activa del contenedor donde el servidor Node/Vite está corriendo y respondiendo
export const ACTIVE_DEV_URL = 'https://ais-dev-bzvq5xhiyi5ubd7hfgh3qo-438710794308.us-east1.run.app';
// URL de previsualización compartida pública de AI Studio
export const PUBLIC_SHARED_URL = 'https://ais-pre-bzvq5xhiyi5ubd7hfgh3qo-438710794308.us-east1.run.app';

/**
 * Obtiene el enlace operativo de la aplicación.
 * Utiliza prioritariamente el origin real donde está cargada la app (window.location.origin).
 * No fuerza el reemplazo ciego por ais-pre-... para evitar el error 404 (página no encontrada)
 * antes de que la versión compartida sea publicada formalmente en la plataforma.
 */
export function getShareableAppUrl(hashTab?: string): string {
  let origin = '';

  if (typeof window !== 'undefined' && window.location.origin && window.location.origin !== 'null') {
    origin = window.location.origin;
  } else {
    origin = ACTIVE_DEV_URL;
  }

  const cleanHash = hashTab
    ? hashTab.startsWith('#')
      ? hashTab
      : `#${hashTab}`
    : typeof window !== 'undefined' && window.location.hash
    ? window.location.hash
    : '';

  return `${origin}/${cleanHash}`.replace(/\/+$/, '');
}

/**
 * Retorna el enlace amigable que incluye el slug/título de la app en la ruta.
 * Ejemplo: https://.../pharmatech-pro
 */
export function getNamedAppUrl(slug: string = APP_SLUG): string {
  const base = getShareableAppUrl().split('#')[0].replace(/\/+$/, '');
  return `${base}/${slug}`;
}

/**
 * Retorna el texto oficial para compartir con el título completo de la aplicación y su enlace directo.
 */
export function getShareableTextWithTitle(hashTab?: string): string {
  const url = getNamedAppUrl();
  const hash = hashTab ? (hashTab.startsWith('#') ? hashTab : `#${hashTab}`) : '';
  return `💊 ${APP_FULL_TITLE}\n🔗 ${url}${hash}\n\n📚 Plataforma educativa de práctica clínica, simulación de dispensación y simulacros de estudio en Farmacia.`;
}

/**
 * Retorna la URL directa del servidor activo.
 */
export function getLiveAppUrl(): string {
  if (typeof window !== 'undefined' && window.location.origin) {
    return window.location.origin;
  }
  return ACTIVE_DEV_URL;
}

/**
 * Comprueba si el entorno actual es el enlace privado de desarrollo.
 */
export function isDevEnvironment(): boolean {
  if (typeof window === 'undefined') return false;
  return window.location.hostname.includes('ais-dev-');
}

/**
 * Obtiene la URL de descarga del paquete base de configuración Android (.zip).
 * No existe un binario .apk compilado en el servidor; usar WebAPK/PWA o Android Studio.
 */
export function getAndroidProjectDownloadUrl(): string {
  const base = getShareableAppUrl().split('#')[0].replace(/\/+$/, '');
  return `${base}/api/download/android-project`;
}
