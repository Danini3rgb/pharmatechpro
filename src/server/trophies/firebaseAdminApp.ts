import fs from 'fs';
import path from 'path';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import type { App } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import type { Auth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import type { Firestore } from 'firebase-admin/firestore';

export interface FirebaseAdminConfigStatus {
  readonly configured: boolean;
  readonly projectId: string | null;
  readonly firestoreDatabaseId: string | null;
  readonly storageEnabled: boolean;
  readonly reason: string | null;
}

interface RawFirebaseAppletConfig {
  projectId?: string;
  firestoreDatabaseId?: string;
}

const REMIX_PLACEHOLDERS = new Set([
  'remixed-project-id',
  'remixed-firestore-database-id',
  'your-project-id',
  '',
]);

function readAppletConfigFile(): RawFirebaseAppletConfig | null {
  try {
    const configPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    if (!fs.existsSync(configPath)) {
      return null;
    }
    const raw = fs.readFileSync(configPath, 'utf8');
    return JSON.parse(raw) as RawFirebaseAppletConfig;
  } catch {
    return null;
  }
}

export function getFirebaseAdminConfigStatus(
  env: NodeJS.ProcessEnv = process.env
): FirebaseAdminConfigStatus {
  const fileConfig = readAppletConfigFile();
  const projectId = (env.FIREBASE_PROJECT_ID || fileConfig?.projectId || '').trim();
  const rawDatabaseId = (env.FIREBASE_FIRESTORE_DATABASE_ID || fileConfig?.firestoreDatabaseId || '').trim();

  if (!projectId || REMIX_PLACEHOLDERS.has(projectId)) {
    return {
      configured: false,
      projectId: null,
      firestoreDatabaseId: null,
      storageEnabled: false,
      reason: 'Falta un projectId de Firebase válido (o sigue con valor de plantilla).',
    };
  }

  const firestoreDatabaseId =
    rawDatabaseId && !REMIX_PLACEHOLDERS.has(rawDatabaseId) ? rawDatabaseId : '(default)';

  const storageFlag = env.TROPHY_SERVER_STORAGE_ENABLED === 'true';
  const iamConfirmed = env.TROPHY_FIREBASE_IAM_CONFIRMED === 'true';

  if (!storageFlag) {
    return {
      configured: true,
      projectId,
      firestoreDatabaseId,
      storageEnabled: false,
      reason: 'Almacenamiento de trofeos en servidor deshabilitado explícitamente (TROPHY_SERVER_STORAGE_ENABLED != true).',
    };
  }

  if (!iamConfirmed) {
    return {
      configured: true,
      projectId,
      firestoreDatabaseId,
      storageEnabled: false,
      reason:
        'Almacenamiento Firestore Admin deshabilitado: requiere confirmar proyecto propio con IAM habilitado (roles/datastore.user) mediante TROPHY_FIREBASE_IAM_CONFIRMED=true; no disponible en proyectos Starter Tier administrados.',
    };
  }

  return {
    configured: true,
    projectId,
    firestoreDatabaseId,
    storageEnabled: true,
    reason: null,
  };
}

export function getOrInitFirebaseAdminApp(
  env: NodeJS.ProcessEnv = process.env
): App | null {
  const status = getFirebaseAdminConfigStatus(env);
  if (!status.configured || !status.projectId) {
    return null;
  }

  if (getApps().length > 0) {
    return getApp();
  }

  // Inicializa solo con projectId y Application Default Credentials (sin llaves en código).
  return initializeApp({
    projectId: status.projectId,
  });
}

/**
 * Obtiene Firebase Admin Auth para verificación de ID tokens (`verifyIdToken`).
 * No requiere permisos IAM sobre Firestore y funciona en cualquier proyecto configurado.
 */
export function getFirebaseAdminAuth(
  env: NodeJS.ProcessEnv = process.env
): Auth | null {
  const app = getOrInitFirebaseAdminApp(env);
  if (!app) return null;
  return getAuth(app);
}

/**
 * Obtiene Firestore Admin únicamente si el almacenamiento en servidor e IAM
 * están confirmados explícitamente por configuración de entorno.
 */
export function getFirebaseAdminFirestoreIfEnabled(
  env: NodeJS.ProcessEnv = process.env
): { enabled: true; db: Firestore; databaseId: string } | { enabled: false; db: null; reason: string } {
  const status = getFirebaseAdminConfigStatus(env);
  if (!status.configured || !status.projectId) {
    return {
      enabled: false,
      db: null,
      reason: status.reason ?? 'Configuración de Firebase ausente.',
    };
  }

  if (!status.storageEnabled) {
    return {
      enabled: false,
      db: null,
      reason: status.reason ?? 'Almacenamiento de servidor deshabilitado.',
    };
  }

  const app = getOrInitFirebaseAdminApp(env);
  if (!app) {
    return {
      enabled: false,
      db: null,
      reason: 'No se pudo inicializar la aplicación Firebase Admin.',
    };
  }

  const db =
    status.firestoreDatabaseId && status.firestoreDatabaseId !== '(default)'
      ? getFirestore(app, status.firestoreDatabaseId)
      : getFirestore(app);

  return {
    enabled: true,
    db,
    databaseId: status.firestoreDatabaseId ?? '(default)',
  };
}
