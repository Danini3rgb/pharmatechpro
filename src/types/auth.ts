export type AuthProviderType = 'google' | 'demo';

export interface GoogleUser {
  id: string;
  email: string;
  name: string;
  givenName?: string;
  familyName?: string;
  avatarUrl?: string;
  role: string;
  institution: string;
  verified: boolean;
  isDemo?: boolean;
  loggedInAt: string;
  provider: AuthProviderType;
}

export interface AuthContextType {
  user: GoogleUser | null;
  isAuthenticated: boolean;
  isGoogleSession: boolean;
  isLoginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  loginDemoProfile: (email: string, name?: string, role?: string, institution?: string, avatarUrl?: string) => void;
  logout: () => void;
  switchAccount: () => void;
  updateUserProfile: (data: Partial<GoogleUser>) => void;
}
