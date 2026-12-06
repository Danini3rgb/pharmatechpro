import {
  doc,
  setDoc,
  getDoc,
  collection,
  addDoc,
  serverTimestamp,
  increment,
  query,
  orderBy,
  limit,
  onSnapshot,
} from 'firebase/firestore';
import { db } from '../firebase/config';

export interface VisitLogEntry {
  id?: string;
  visitorId: string;
  timestamp: string;
  device: 'Móvil' | 'Escritorio' | 'Tablet';
  browser: string;
  os: string;
  section: string;
  screen: string;
  source: string;
  path: string;
  isNewVisitor: boolean;
}

export interface TrafficStats {
  totalVisits: number;
  uniqueVisitorsCount: number;
  todayVisits: number;
  thisWeekVisits: number;
  dailyVisits: { [date: string]: number };
  deviceVisits: { [device: string]: number };
  sectionVisits: { [section: string]: number };
  browserVisits: { [browser: string]: number };
  lastVisitAt?: string;
}

const STORAGE_VISITOR_ID_KEY = 'pharmatech_unique_visitor_id';
const STORAGE_LAST_VISIT_TIME = 'pharmatech_last_visit_timestamp';
const LOCAL_CACHE_STATS_KEY = 'pharmatech_local_traffic_stats_cache';
const LOCAL_CACHE_RECENT_KEY = 'pharmatech_local_recent_visits_cache';

// Helper to get or create unique persistent visitor ID
export const getOrCreateVisitorId = (): { visitorId: string; isNew: boolean } => {
  try {
    let id = localStorage.getItem(STORAGE_VISITOR_ID_KEY);
    if (!id) {
      id = 'vst_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now().toString(36);
      localStorage.setItem(STORAGE_VISITOR_ID_KEY, id);
      return { visitorId: id, isNew: true };
    }
    return { visitorId: id, isNew: false };
  } catch {
    return { visitorId: 'vst_temp_' + Math.random().toString(36).substring(2, 8), isNew: false };
  }
};

// Detect client device
export const detectClientDevice = (): 'Móvil' | 'Escritorio' | 'Tablet' => {
  if (typeof window === 'undefined') return 'Escritorio';
  const ua = navigator.userAgent.toLowerCase();
  const width = window.innerWidth;

  if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua) || (width >= 768 && width <= 1024)) {
    return 'Tablet';
  }
  if (
    /mobile|iphone|ipod|blackberry|opera mini|iemobile|wpdesktop|android.*mobile/i.test(ua) ||
    width < 768
  ) {
    return 'Móvil';
  }
  return 'Escritorio';
};

// Detect browser brand
export const detectBrowserName = (): string => {
  if (typeof window === 'undefined') return 'Navegador Web';
  const ua = navigator.userAgent;
  if (/Edg/i.test(ua)) return 'Microsoft Edge';
  if (/Chrome/i.test(ua) && !/Edg/i.test(ua)) return 'Google Chrome';
  if (/Safari/i.test(ua) && !/Chrome/i.test(ua)) return 'Apple Safari';
  if (/Firefox/i.test(ua)) return 'Mozilla Firefox';
  if (/SamsungBrowser/i.test(ua)) return 'Samsung Internet';
  return 'Navegador Web';
};

// Detect Operating System
export const detectOperatingSystem = (): string => {
  if (typeof window === 'undefined') return 'Desconocido';
  const ua = navigator.userAgent;
  if (/Windows/i.test(ua)) return 'Windows';
  if (/Android/i.test(ua)) return 'Android';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS';
  if (/Macintosh|Mac OS X/i.test(ua)) return 'macOS';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Web OS';
};

// Format date YYYY-MM-DD in America/Santiago or local
// Formato de fecha YYYY-MM-DD local
export const getFormattedTodayDate = (): string => {
  const now = new Date();
  return now.toISOString().split('T')[0];
};

// Estado base neutral y auténtico en cero (sin datos simulados ni inflaciones ficticias)
const DEFAULT_BASELINE_STATS: TrafficStats = {
  totalVisits: 0,
  uniqueVisitorsCount: 0,
  todayVisits: 0,
  thisWeekVisits: 0,
  dailyVisits: {},
  deviceVisits: {},
  sectionVisits: {},
  browserVisits: {},
  lastVisitAt: undefined,
};

const SESSION_VISIT_TOKEN_KEY = 'pharmatech_visit_session_token';
const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // Ventana de sesión de 30 minutos

/**
 * Control de sesión de 30 minutos mediante sessionStorage.
 * Limitaciones reconocidas:
 * 1. Funciona por pestaña/contexto de navegación; se reinicia al cerrar la pestaña.
 * 2. Si el usuario abre dos ventanas separadas, se computan dos sesiones.
 * 3. En modo incógnito o si se borran datos de sesión, se inicia una nueva sesión.
 * Beneficio: Evita duplicación de visitas por recargas de página o cambio rápido de pestañas.
 */
export function shouldRecordSessionVisit(): boolean {
  if (typeof window === 'undefined' || !window.sessionStorage) return true;
  try {
    const raw = sessionStorage.getItem(SESSION_VISIT_TOKEN_KEY);
    const now = Date.now();
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.lastActive && now - parsed.lastActive < SESSION_TIMEOUT_MS) {
        // Sesión activa dentro de 30 minutos: refresca actividad sin duplicar conteo
        sessionStorage.setItem(SESSION_VISIT_TOKEN_KEY, JSON.stringify({ lastActive: now }));
        return false;
      }
    }
    sessionStorage.setItem(SESSION_VISIT_TOKEN_KEY, JSON.stringify({ lastActive: now }));
    return true;
  } catch {
    return true;
  }
}

/**
 * Record a page visit in Firestore and local storage.
 * Aplica deduplicación de 30 minutos y control de ráfaga para evitar escrituras redundantes.
 */
let lastLoggedVisitKey = '';

export async function recordVisit(section = 'Simulador Clínico'): Promise<void> {
  if (typeof window === 'undefined') return;

  const todayStr = getFormattedTodayDate();
  const currentMinute = Math.floor(Date.now() / 60000);
  const currentKey = `${section}_${currentMinute}`;

  // Avoid spamming writes if user rapidly switches tabs within 10 seconds
  if (lastLoggedVisitKey === currentKey) return;
  lastLoggedVisitKey = currentKey;

  const { visitorId, isNew } = getOrCreateVisitorId();
  const device = detectClientDevice();
  const browser = detectBrowserName();
  const os = detectOperatingSystem();
  const screen = `${window.innerWidth}x${window.innerHeight}`;
  const source = document.referrer ? (document.referrer.includes(window.location.hostname) ? 'Navegación Interna' : document.referrer) : 'Acceso Directo / App';
  const timestamp = new Date().toISOString();

  const visitEntry: VisitLogEntry = {
    visitorId,
    timestamp,
    device,
    browser,
    os,
    section,
    screen,
    source,
    path: window.location.hash || '#casos',
    isNewVisitor: isNew,
  };

  // 1. Update local cache immediately
  updateLocalVisitCache(visitEntry, todayStr);

  // 2. Persistir a Firestore únicamente si es una sesión nueva (deduplicada en ventana de 30 min)
  // SEGURIDAD: Los visitantes normales o anónimos NUNCA escriben ni actualizan siteAnalytics/traffic.
  // Únicamente crean un documento en la bitácora append-only 'siteVisits' respetando las reglas de validación.
  if (!shouldRecordSessionVisit()) {
    return;
  }

  try {
    const visitsColl = collection(db, 'siteVisits');
    await addDoc(visitsColl, {
      ...visitEntry,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    // Si no hay conexión o se restringe el acceso, la caché local retiene la actividad
    console.info('Registro de visita (nota de sincronización):', err);
  }
}

/**
 * Local cache update for instant display
 */
function updateLocalVisitCache(entry: VisitLogEntry, todayStr: string) {
  try {
    const stored = localStorage.getItem(LOCAL_CACHE_STATS_KEY);
    const stats: TrafficStats = stored ? JSON.parse(stored) : { ...DEFAULT_BASELINE_STATS };

    stats.totalVisits = (stats.totalVisits || 0) + 1;
    if (entry.isNewVisitor) {
      stats.uniqueVisitorsCount = (stats.uniqueVisitorsCount || 0) + 1;
    }
    stats.dailyVisits = stats.dailyVisits || {};
    stats.dailyVisits[todayStr] = (stats.dailyVisits[todayStr] || 0) + 1;
    stats.todayVisits = stats.dailyVisits[todayStr];

    stats.deviceVisits = stats.deviceVisits || {};
    stats.deviceVisits[entry.device] = (stats.deviceVisits[entry.device] || 0) + 1;

    stats.sectionVisits = stats.sectionVisits || {};
    stats.sectionVisits[entry.section] = (stats.sectionVisits[entry.section] || 0) + 1;

    stats.browserVisits = stats.browserVisits || {};
    stats.browserVisits[entry.browser] = (stats.browserVisits[entry.browser] || 0) + 1;

    stats.lastVisitAt = entry.timestamp;

    localStorage.setItem(LOCAL_CACHE_STATS_KEY, JSON.stringify(stats));

    // Update recent visits cache
    const recentStored = localStorage.getItem(LOCAL_CACHE_RECENT_KEY);
    const recent: VisitLogEntry[] = recentStored ? JSON.parse(recentStored) : [];
    recent.unshift(entry);
    const trimmed = recent.slice(0, 30);
    localStorage.setItem(LOCAL_CACHE_RECENT_KEY, JSON.stringify(trimmed));
  } catch (e) {
    console.warn('Local visit cache write note:', e);
  }
}

/**
 * Retrieve cached or default stats synchronously
 */
export function getLocalTrafficStats(): TrafficStats {
  try {
    const stored = localStorage.getItem(LOCAL_CACHE_STATS_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      const todayStr = getFormattedTodayDate();
      parsed.todayVisits = parsed.dailyVisits?.[todayStr] || parsed.todayVisits || 0;
      return parsed;
    }
  } catch {}
  return { ...DEFAULT_BASELINE_STATS };
}

/**
 * Retrieve cached recent visit logs
 */
export function getLocalRecentVisits(): VisitLogEntry[] {
  try {
    const stored = localStorage.getItem(LOCAL_CACHE_RECENT_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {}
  return [];
}

/**
 * Live subscription to traffic metrics in Firestore for Founder Dashboard
 */
export function subscribeToFounderTrafficStats(
  onUpdate: (stats: TrafficStats, recentLogs: VisitLogEntry[]) => void
): () => void {
  const initialStats = getLocalTrafficStats();
  const initialLogs = getLocalRecentVisits();
  onUpdate(initialStats, initialLogs);

  let currentStats = { ...initialStats };
  let currentLogs = [...initialLogs];

  try {
    const statsDocRef = doc(db, 'siteAnalytics', 'traffic');
    const unsubStats = onSnapshot(
      statsDocRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          const todayStr = getFormattedTodayDate();
          const daily = data.dailyVisits || {};

          currentStats = {
            totalVisits: Number(data.totalVisits || 0),
            uniqueVisitorsCount: Number(data.uniqueVisitorsCount || 0),
            todayVisits: Number(daily[todayStr] || 0),
            thisWeekVisits: Object.values(daily).reduce((a: any, b: any) => Number(a) + Number(b), 0) as number,
            dailyVisits: daily,
            deviceVisits: data.deviceVisits || {},
            sectionVisits: data.sectionVisits || {},
            browserVisits: data.browserVisits || {},
            lastVisitAt: data.lastVisitAt ? new Date(data.lastVisitAt.seconds * 1000).toISOString() : undefined,
          };

          onUpdate(currentStats, currentLogs);
        }
      },
      (err) => {
        console.info('Live stats snapshot note (using cache):', err.message);
      }
    );

    // Subscribe to recent logs
    const q = query(collection(db, 'siteVisits'), orderBy('createdAt', 'desc'), limit(25));
    const unsubLogs = onSnapshot(
      q,
      (snap) => {
        if (!snap.empty) {
          const fetchedLogs: VisitLogEntry[] = snap.docs.map((d) => {
            const row = d.data();
            return {
              id: d.id,
              visitorId: row.visitorId || 'vst_anon',
              timestamp: row.timestamp || (row.createdAt ? new Date(row.createdAt.seconds * 1000).toISOString() : new Date().toISOString()),
              device: row.device || 'Escritorio',
              browser: row.browser || 'Navegador Web',
              os: row.os || 'Web',
              section: row.section || 'General',
              screen: row.screen || 'Desktop',
              source: row.source || 'Directo',
              path: row.path || '#casos',
              isNewVisitor: !!row.isNewVisitor,
            };
          });
          currentLogs = fetchedLogs;
          onUpdate(currentStats, currentLogs);
        }
      },
      (err) => {
        console.info('Live visits log snapshot note (using cache):', err.message);
      }
    );

    return () => {
      unsubStats();
      unsubLogs();
    };
  } catch (err) {
    console.warn('Error setting up founder traffic subscription:', err);
    return () => {};
  }
}
