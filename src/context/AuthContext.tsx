import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { GoogleUser, AuthContextType } from '../types/auth';
import { signInWithPopup, signOut as fbSignOut, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth, googleProvider } from '../firebase/config';
import { syncUserProfileToFirestore } from '../services/firebaseSync';

const STORAGE_KEY = 'pharmatech_auth_google_user';

// Helper to deduce a clean display name from an email or fallback
export const formatGoogleNameFromEmail = (email: string, fallbackName?: string): string => {
  if (fallbackName && fallbackName.trim().length > 0) return fallbackName;

  const prefix = email.split('@')[0] || '';
  if (email.toLowerCase().includes('dgonzalezcampos')) {
    return 'D. González Campos';
  }

  return (
    prefix
      .split(/[._-]/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ') || 'Usuario'
  );
};

interface ExtendedAuthContextType extends AuthContextType {
  signInWithGooglePopup: () => Promise<void>;
  isFirebaseLoading: boolean;
}

const AuthContext = createContext<ExtendedAuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<GoogleUser | null>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as GoogleUser;
        if (parsed.provider === 'demo') {
          return {
            ...parsed,
            verified: false,
            isDemo: true,
            provider: 'demo',
          };
        }
        if (parsed.provider === 'google' && auth.currentUser && auth.currentUser.uid === parsed.id) {
          return parsed;
        }
      }
      return null;
    } catch (e) {
      console.warn('Error reading auth state from localStorage:', e);
      return null;
    }
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [isFirebaseLoading, setIsFirebaseLoading] = useState<boolean>(false);

  // Sync state with Firebase auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        const email = firebaseUser.email || 'usuario@google.com';
        const name = firebaseUser.displayName || formatGoogleNameFromEmail(email);
        const isFounder = email.toLowerCase().trim() === 'dgonzalezcampos03@gmail.com';
        const storedRole = localStorage.getItem('pharmatech_user_role');
        const storedInst = localStorage.getItem('pharmatech_user_workplace');

        const updatedUser: GoogleUser = {
          id: firebaseUser.uid,
          email,
          name,
          givenName: name.split(' ')[0],
          familyName: name.split(' ').slice(1).join(' '),
          avatarUrl: firebaseUser.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0d9488&color=ffffff&bold=true`,
          role: isFounder
            ? 'Químico Farmacéutico & Fundador PharmaTech Pro'
            : (storedRole || 'Estudiante / Participante'),
          institution: isFounder
            ? 'Administración Central PharmaTech Pro Chile'
            : (storedInst || 'Sin institución asignada'),
          verified: true,
          isDemo: false,
          loggedInAt: new Date().toISOString(),
          provider: 'google',
        };

        setUser(updatedUser);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
        } catch (e) {
          console.warn(e);
        }
        syncUserProfileToFirestore(updatedUser);
      } else {
        setUser((prev) => {
          if (prev && prev.provider === 'demo') {
            return prev;
          }
          try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
              const parsed = JSON.parse(raw) as GoogleUser;
              if (parsed.provider === 'demo') {
                return { ...parsed, verified: false, isDemo: true, provider: 'demo' };
              }
              localStorage.removeItem(STORAGE_KEY);
            }
          } catch {}
          return null;
        });
      }
    });

    return () => unsubscribe();
  }, []);

  // Open access policy: No forced authentication or popups on visit
  // Anyone can explore all modules, lessons, simulations and student zone as guest without logging in

  const loginDemoProfile = (
    email: string,
    customName?: string,
    role = 'Participante (Perfil Demo Local)',
    institution = 'Entorno de demostración local (Ficticio)',
    avatarUrl?: string
  ) => {
    if (email.toLowerCase().trim() === 'dgonzalezcampos03@gmail.com') {
      console.warn('Acceso denegado: La cuenta del fundador requiere autenticación oficial de Google.');
      throw new Error('La cuenta del Fundador requiere autenticación oficial mediante el botón de Google.');
    }

    const formattedName = formatGoogleNameFromEmail(email, customName);

    const demoUser: GoogleUser = {
      id: `demo_${email.replace(/[^a-zA-Z0-9]/g, '_')}`,
      email,
      name: formattedName,
      givenName: formattedName.split(' ')[0],
      familyName: formattedName.split(' ').slice(1).join(' '),
      avatarUrl:
        avatarUrl ||
        `https://ui-avatars.com/api/?name=${encodeURIComponent(formattedName)}&background=475569&color=ffffff&bold=true`,
      role,
      institution,
      verified: false,
      isDemo: true,
      loggedInAt: new Date().toISOString(),
      provider: 'demo',
    };

    setUser(demoUser);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(demoUser));
      localStorage.setItem('pharmatech_user_name', formattedName);
      localStorage.setItem('pharmatech_user_role', role);
      localStorage.setItem('pharmatech_user_workplace', institution);
      localStorage.setItem('pharmatech_user_email', email);
    } catch (e) {
      console.warn('Failed saving demo profile to localStorage:', e);
    }

    setIsLoginModalOpen(false);
  };

  const signInWithGooglePopup = async () => {
    setIsFirebaseLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const fbUser = result.user;
      if (!fbUser.email) {
        throw new Error('No se pudo verificar la dirección de correo con la cuenta de Google.');
      }
      const email = fbUser.email;
      const name = fbUser.displayName || formatGoogleNameFromEmail(email);
      const isFounder = email.toLowerCase().trim() === 'dgonzalezcampos03@gmail.com';

      const newUser: GoogleUser = {
        id: fbUser.uid,
        email,
        name,
        givenName: name.split(' ')[0],
        familyName: name.split(' ').slice(1).join(' '),
        avatarUrl: fbUser.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0d9488&color=ffffff&bold=true`,
        role: isFounder
          ? 'Químico Farmacéutico & Fundador PharmaTech Pro'
          : (localStorage.getItem('pharmatech_user_role') || 'Estudiante / Participante'),
        institution: isFounder
          ? 'Administración Central PharmaTech Pro Chile'
          : (localStorage.getItem('pharmatech_user_workplace') || 'Sin institución asignada'),
        verified: true,
        isDemo: false,
        loggedInAt: new Date().toISOString(),
        provider: 'google',
      };

      setUser(newUser);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
      await syncUserProfileToFirestore(newUser);
      setIsLoginModalOpen(false);
    } catch (error: any) {
      console.warn('Firebase signInWithPopup error:', error?.code || error);
      let userFriendlyMessage = 'No se pudo completar el inicio de sesión con Google.';
      if (error?.code === 'auth/popup-blocked') {
        userFriendlyMessage = 'El navegador bloqueó la ventana emergente de Google. Por favor permite las ventanas emergentes en tu navegador para iniciar sesión.';
      } else if (error?.code === 'auth/popup-closed-by-user') {
        userFriendlyMessage = 'La ventana de inicio de sesión de Google fue cerrada antes de completar la autenticación.';
      } else if (error?.code === 'auth/cancelled-popup-request') {
        userFriendlyMessage = 'Operación cancelada por otra solicitud en curso. Inténtalo de nuevo.';
      } else if (error?.message) {
        userFriendlyMessage = error.message;
      }
      // SEGURIDAD CRÍTICA: NO ejecutar ningún fallback hacia la cuenta del fundador.
      // Se propaga el error con el mensaje comprensible sin conceder privilegios a nadie.
      throw new Error(userFriendlyMessage);
    } finally {
      setIsFirebaseLoading(false);
    }
  };

  const logout = async () => {
    setUser(null);
    try {
      await fbSignOut(auth);
    } catch (e) {
      console.warn('Firebase signout:', e);
    }
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn(e);
    }
  };

  const switchAccount = () => {
    setIsLoginModalOpen(true);
  };

  const updateUserProfile = (data: Partial<GoogleUser>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      if (data.name) localStorage.setItem('pharmatech_user_name', data.name);
      if (data.role) localStorage.setItem('pharmatech_user_role', data.role);
      if (data.institution) localStorage.setItem('pharmatech_user_workplace', data.institution);
    } catch (e) {
      console.warn(e);
    }
    if (updated.provider === 'google' && updated.verified && auth.currentUser?.uid === updated.id) {
      syncUserProfileToFirestore(updated);
    }
  };

  const isGoogleSession = Boolean(
    user && user.provider === 'google' && user.verified && auth.currentUser && auth.currentUser.uid === user.id
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isGoogleSession,
        isLoginModalOpen,
        isFirebaseLoading,
        openLoginModal: () => setIsLoginModalOpen(true),
        closeLoginModal: () => setIsLoginModalOpen(false),
        loginDemoProfile,
        signInWithGooglePopup,
        logout,
        switchAccount,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
