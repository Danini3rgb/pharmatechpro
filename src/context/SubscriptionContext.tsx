import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { doc, setDoc, getDoc, onSnapshot } from 'firebase/firestore';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth, db } from '../firebase/config';

export const MASTER_ADMIN_EMAIL = 'dgonzalezcampos03@gmail.com';
export const MONTHLY_PRICE_CLP = 0;
export const MONTHLY_PRICE_USD = 0;

export type SubscriptionTier = 'free' | 'student_free' | 'pro_monthly' | 'founder_master';

export interface SubscriptionContextType {
  isSubscribed: boolean;
  isMasterAdmin: boolean;
  isStudentPlan: boolean;
  tier: SubscriptionTier;
  planName: string;
  expiresAt: string | null;
  daysRemaining: number;
  revocationNotice: string | null;
  clearRevocationNotice: () => void;
  isSubscriptionModalOpen: boolean;
  modalReason: string | null;
  openSubscriptionModal: (reason?: string) => void;
  closeSubscriptionModal: () => void;
  activateStudentPlan: () => Promise<boolean>;
  subscribeMonthly: (
    method?: string,
    details?: {
      proofNumber?: string;
      senderNotes?: string;
      gateway?: string;
      receiptDataUrl?: string;
      receiptFileName?: string;
      receiptFileSize?: number;
    }
  ) => Promise<boolean>;
  cancelSubscription: () => void;
  activateMasterFounderAccount: () => void;
  checkFeatureAccess: (feature: 'cases' | 'lessons' | 'evaluations' | 'ai_tools' | 'students' | 'tools') => boolean;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

const STORAGE_SUB_KEY = 'pharmatech_subscription_active';
const STORAGE_EXPIRES_KEY = 'pharmatech_subscription_expires';
const STORAGE_PLAN_KEY = 'pharmatech_subscription_plan';

export const SubscriptionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user, openLoginModal } = useAuth();

  // Verificación reactiva de la sesión real en Firebase Authentication
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(() => auth.currentUser);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      setFirebaseUser(fbUser);
    });
    return () => unsubscribe();
  }, []);

  // SEGURIDAD CRÍTICA: El privilegio de Administrador Maestro / Fundador requiere:
  // 1. Una sesión activa y verificada criptográficamente en Firebase Authentication (auth.currentUser)
  // 2. Que el correo del usuario en Firebase sea exactamente 'dgonzalezcampos03@gmail.com'
  // 3. Que el usuario en el contexto coincida con la cuenta del fundador.
  // Cualquier intento de falsificar user.email en localStorage sin token real de Firebase es rechazado.
  const isMasterAdmin = Boolean(
    firebaseUser &&
    firebaseUser.email &&
    firebaseUser.email.toLowerCase().trim() === MASTER_ADMIN_EMAIL.toLowerCase().trim() &&
    user?.email &&
    user.email.toLowerCase().trim() === MASTER_ADMIN_EMAIL.toLowerCase().trim()
  );

  const [storedSubscribed, setStoredSubscribed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_SUB_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [storedExpiresAt, setStoredExpiresAt] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_EXPIRES_KEY) || null;
    } catch {
      return null;
    }
  });

  const [storedPlan, setStoredPlan] = useState<SubscriptionTier>(() => {
    try {
      const p = localStorage.getItem(STORAGE_PLAN_KEY);
      if (p === 'pro_monthly' || p === 'founder_master') return p;
      return 'free';
    } catch {
      return 'free';
    }
  });

  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [modalReason, setModalReason] = useState<string | null>(null);
  const [revocationNotice, setRevocationNotice] = useState<string | null>(null);

  const clearRevocationNotice = () => setRevocationNotice(null);

  // Sync with Firestore ONLY for authentic Firebase/Google sessions
  useEffect(() => {
    if (!user || user.provider !== 'google' || !user.verified || !firebaseUser || firebaseUser.uid !== user.id) {
      return;
    }

    if (isMasterAdmin) {
      // Always master founder for dgonzalezcampos03@gmail.com
      setStoredPlan('founder_master');
      setStoredSubscribed(true);
      try {
        localStorage.setItem(STORAGE_SUB_KEY, 'true');
        localStorage.setItem(STORAGE_PLAN_KEY, 'founder_master');
      } catch (e) {
        console.warn(e);
      }
      return;
    }

    // Real-time listener: detects instant revocation or approval from founder dashboard
    let unsubscribe: (() => void) | undefined;
    try {
      unsubscribe = onSnapshot(
        doc(db, 'subscriptions', user.id),
        (subDoc) => {
          if (subDoc.exists()) {
            const data = subDoc.data();
            if (data?.status === 'revoked' || data?.active === false) {
              // Peligro mitigado: Si el fundador rechaza el comprobante o revoca, se desactiva en tiempo real
              setStoredSubscribed(false);
              setStoredPlan('free');
              setStoredExpiresAt(null);
              try {
                localStorage.setItem(STORAGE_SUB_KEY, 'false');
                localStorage.setItem(STORAGE_PLAN_KEY, 'free');
                localStorage.removeItem(STORAGE_EXPIRES_KEY);
              } catch (e) {
                console.warn(e);
              }
              if (data?.revocationReason) {
                setRevocationNotice(data.revocationReason);
              }
            } else if (data?.active) {
              setStoredSubscribed(true);
              setStoredPlan(data?.tier || 'pro_monthly');
              setStoredExpiresAt(data?.expiresAt || null);
              setRevocationNotice(null);
            }
          }
        },
        (err) => {
          console.warn('Subscription remote onSnapshot note:', err);
        }
      );
    } catch (err) {
      console.warn('Subscription listener setup note:', err);
    }

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [user, firebaseUser, isMasterAdmin]);

  // Master Admin always has active subscription
  const isMasterAdminPlan = isMasterAdmin;
  const isStudentPlan = true;
  const isSubscribed = true;
  const tier: SubscriptionTier = isMasterAdminPlan
    ? 'founder_master'
    : 'student_free';

  const planName = isMasterAdmin
    ? 'Cuenta Máster Fundador (Acceso Total Ilimitado)'
    : 'Acceso Educativo Abierto (100% Gratuito · Práctica en Farmacia)';

  // Calculate remaining days (Acceso Abierto permanente)
  const daysRemaining = React.useMemo(() => {
    return 9999;
  }, []);

  const openSubscriptionModal = (reason?: string) => {
    setModalReason(reason || null);
    setIsSubscriptionModalOpen(true);
  };

  const closeSubscriptionModal = () => {
    setIsSubscriptionModalOpen(false);
    setModalReason(null);
  };

  // Activación inmediata del Plan Estudiantil TENS 100% Gratuito
  const activateStudentPlan = async (): Promise<boolean> => {
    try {
      setStoredSubscribed(true);
      setStoredPlan('student_free');
      setStoredExpiresAt('Permanente');

      localStorage.setItem(STORAGE_SUB_KEY, 'true');
      localStorage.setItem(STORAGE_PLAN_KEY, 'student_free');
      localStorage.setItem(STORAGE_EXPIRES_KEY, 'Permanente');
      localStorage.setItem('pharmatech_user_role', 'Participante (Acceso Educativo Gratuito)');

      if (user && user.provider === 'google' && user.verified && firebaseUser && firebaseUser.uid === user.id) {
        try {
          await setDoc(
            doc(db, 'subscriptions', user.id),
            {
              userId: user.id,
              userEmail: user.email,
              userName: user.name,
              active: true,
              tier: 'student_free',
              role: 'Participante (Acceso Educativo Gratuito)',
              priceClp: 0,
              startedAt: new Date().toISOString(),
              expiresAt: 'Permanente',
              updatedAt: new Date().toISOString(),
            },
            { merge: true }
          );
        } catch (e) {
          console.warn('Firestore student sync note:', e);
        }
      }

      setIsSubscriptionModalOpen(false);
      return true;
    } catch (e) {
      console.error('Error activating student plan:', e);
      return false;
    }
  };

  const subscribeMonthly = async (
    _method = 'disabled',
    _details?: {
      proofNumber?: string;
      senderNotes?: string;
      gateway?: string;
      receiptDataUrl?: string;
      receiptFileName?: string;
      receiptFileSize?: number;
    }
  ): Promise<boolean> => {
    // Los cobros y suscripciones pagas están deshabilitados: PharmaTech Pro es 100% gratuito.
    setIsSubscriptionModalOpen(false);
    return false;
  };

  const cancelSubscription = () => {
    setStoredSubscribed(false);
    setStoredPlan('free');
    setStoredExpiresAt(null);
    localStorage.removeItem(STORAGE_SUB_KEY);
    localStorage.removeItem(STORAGE_PLAN_KEY);
    localStorage.removeItem(STORAGE_EXPIRES_KEY);
  };

  // SEGURIDAD: El acceso de Fundador requiere autenticación oficial y verificada con Google y Firebase.
  // Se elimina la simulación de credenciales y se redirecciona al modal oficial de Google.
  const activateMasterFounderAccount = () => {
    console.info('Seguridad: El acceso de Fundador requiere autenticación oficial mediante Google.');
    openLoginModal();
  };

  // FASE 1: Acceso Educativo Abierto y 100% Gratuito para toda la comunidad TENS
  // Todas las herramientas pedagógicas y de simulación están completamente abiertas
  const checkFeatureAccess = (feature: 'cases' | 'lessons' | 'evaluations' | 'ai_tools' | 'students' | 'tools'): boolean => {
    return true; // Acceso formativo abierto y gratuito garantizado
  };

  return (
    <SubscriptionContext.Provider
      value={{
        isSubscribed,
        isMasterAdmin,
        isStudentPlan,
        tier,
        planName,
        expiresAt: isMasterAdmin ? 'Vitalicia / Permanente' : storedExpiresAt,
        daysRemaining,
        revocationNotice,
        clearRevocationNotice,
        isSubscriptionModalOpen,
        modalReason,
        openSubscriptionModal,
        closeSubscriptionModal,
        activateStudentPlan,
        subscribeMonthly,
        cancelSubscription,
        activateMasterFounderAccount,
        checkFeatureAccess,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
};

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};
