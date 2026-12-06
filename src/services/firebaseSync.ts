import { doc, setDoc, getDoc, collection, addDoc, serverTimestamp, getCountFromServer, query, where } from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import { GoogleUser } from '../types/auth';

export async function syncUserProfileToFirestore(
  user: GoogleUser,
  stats?: {
    studyMinutes?: number;
    completedCases?: string[];
    completedLessons?: string[];
    examScore?: number;
  }
) {
  // Solo sincroniza con Firestore cuando existe sesión auténtica de Firebase/Google
  if (!user || user.provider !== 'google' || !user.verified || !auth.currentUser || auth.currentUser.uid !== user.id) {
    return;
  }
  try {
    const userRef = doc(db, 'users', user.id);
    const dataToSave = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role || 'Estudiante / Participante',
      institution: user.institution || 'Sin institución asignada',
      studyMinutes: stats?.studyMinutes ?? 15,
      completedCases: stats?.completedCases ?? [],
      completedLessons: stats?.completedLessons ?? [],
      examScore: stats?.examScore ?? 0,
      lastLoginAt: new Date().toISOString(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(userRef, dataToSave, { merge: true });
  } catch (err) {
    console.warn('Error syncing profile to Firestore:', err);
  }
}

export async function logAIConsultationToFirestore(
  userId: string,
  queryType: 'preceptor' | 'drug_interaction' | 'prescription_audit' | 'scientific_deepdive',
  query: string,
  response: string
) {
  if (!userId || !auth.currentUser || auth.currentUser.uid !== userId) {
    return;
  }
  try {
    const consultRef = collection(db, 'aiConsultations');
    await addDoc(consultRef, {
      userId,
      queryType,
      query,
      response,
      createdAt: new Date().toISOString(),
      timestamp: serverTimestamp(),
    });
  } catch (err) {
    console.warn('Error saving AI consultation to Firestore:', err);
  }
}

export async function saveEvaluationToFirestore(
  userId: string,
  type: 'case_simulation' | 'student_exam' | 'clinical_decision',
  title: string,
  score: number,
  verdict: string,
  feedback: string
) {
  if (!userId || !auth.currentUser || auth.currentUser.uid !== userId) {
    return;
  }
  try {
    const evalRef = collection(db, 'evaluations');
    await addDoc(evalRef, {
      userId,
      type,
      title,
      score,
      verdict,
      feedback,
      createdAt: new Date().toISOString(),
      timestamp: serverTimestamp(),
    });
  } catch (err) {
    console.warn('Error saving evaluation to Firestore:', err);
  }
}

/**
 * Conteo seguro de cuentas registradas en la colección users.
 * Devuelve null si no hay conexión o no hay permisos.
 */
export async function getVerifiedRegisteredUsersCount(): Promise<number | null> {
  try {
    const coll = collection(db, 'users');
    const snapshot = await getCountFromServer(coll);
    return snapshot.data().count;
  } catch (err) {
    console.info('Consulta conteo usuarios (nota informativa):', err);
    return null;
  }
}

/**
 * Conteo seguro de usuarios con login en los últimos 30 días basándose en lastLoginAt (ISO 8601).
 * Devuelve null si no hay conexión o no hay permisos.
 */
export async function getVerifiedActiveUsersCount30Days(): Promise<number | null> {
  try {
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    const coll = collection(db, 'users');
    const q = query(coll, where('lastLoginAt', '>=', thirtyDaysAgo));
    const snapshot = await getCountFromServer(q);
    return snapshot.data().count;
  } catch (err) {
    console.info('Consulta usuarios activos 30d (nota informativa):', err);
    return null;
  }
}

/**
 * Conteo verificado de visitas registradas en la colección siteVisits.
 * Devuelve la cantidad de documentos válidos de visita almacenados.
 * Requiere permisos de Administrador Maestro en Firestore (allow read: if isMasterAdmin()).
 * Devuelve null si no hay conexión o si el usuario carece de permisos autorizados.
 *
 * NOTA TÉCNICA OBLIGATORIA:
 * Representa registros de sesión almacenados en la base de datos,
 * no necesariamente personas físicas únicas ni visitas humanas verificadas (no infalible contra bots).
 */
export async function getVerifiedSiteVisitsCount(): Promise<number | null> {
  try {
    const coll = collection(db, 'siteVisits');
    const snapshot = await getCountFromServer(coll);
    return snapshot.data().count;
  } catch (err) {
    console.info('Consulta conteo siteVisits (nota informativa):', err);
    return null;
  }
}


