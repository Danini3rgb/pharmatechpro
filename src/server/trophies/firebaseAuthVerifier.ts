import type { Auth } from 'firebase-admin/auth';
import { getFirebaseAdminAuth } from './firebaseAdminApp.ts';

export interface AuthenticatedTrophyPrincipal {
  readonly uid: string;
  readonly email: string | null;
  readonly emailVerified: boolean;
  readonly isVerifiedAdmin: boolean;
}

export type TokenVerificationErrorCode =
  | 'AUTH_NOT_CONFIGURED'
  | 'MISSING_BEARER_TOKEN'
  | 'INVALID_OR_EXPIRED_TOKEN';

export class TokenVerificationError extends Error {
  readonly code: TokenVerificationErrorCode;
  readonly httpStatus: number;

  constructor(code: TokenVerificationErrorCode, httpStatus: number, message: string) {
    super(message);
    this.name = 'TokenVerificationError';
    this.code = code;
    this.httpStatus = httpStatus;
  }
}

export interface FirebaseTokenVerifier {
  isConfigured(): boolean;
  verifyBearerToken(authorizationHeader: string | undefined): Promise<AuthenticatedTrophyPrincipal>;
}

export function extractBearerToken(authorizationHeader: string | undefined): string {
  if (!authorizationHeader || typeof authorizationHeader !== 'string') {
    throw new TokenVerificationError(
      'MISSING_BEARER_TOKEN',
      401,
      'Se requiere encabezado Authorization: Bearer <token> válido.'
    );
  }
  const match = authorizationHeader.match(/^Bearer\s+([^\s]+)$/i);
  if (!match || !match[1]) {
    throw new TokenVerificationError(
      'MISSING_BEARER_TOKEN',
      401,
      'Formato de token Bearer inválido.'
    );
  }
  return match[1].trim();
}

export interface FirebaseAdminTokenVerifierOptions {
  readonly auth?: Auth | null;
  readonly adminEmail?: string;
}

/**
 * Verificador de ID tokens de Firebase en servidor usando Firebase Admin SDK.
 * Rechaza tokens ausentes, inválidos o vencidos sin registrar tokens ni secretos.
 */
export class FirebaseAdminTokenVerifier implements FirebaseTokenVerifier {
  private readonly auth: Auth | null;
  private readonly normalizedAdminEmail: string;

  constructor(options: FirebaseAdminTokenVerifierOptions = {}) {
    this.auth = options.auth !== undefined ? options.auth : getFirebaseAdminAuth();
    this.normalizedAdminEmail = (options.adminEmail ?? process.env.TROPHY_ADMIN_EMAIL ?? '').trim().toLowerCase();
  }

  isConfigured(): boolean {
    return this.auth !== null;
  }

  async verifyBearerToken(authorizationHeader: string | undefined): Promise<AuthenticatedTrophyPrincipal> {
    const token = extractBearerToken(authorizationHeader);
    if (!this.auth) {
      throw new TokenVerificationError(
        'AUTH_NOT_CONFIGURED',
        503,
        'La verificación de identidad Firebase en servidor no está configurada.'
      );
    }

    try {
      // verifyIdToken(token, false) valida firma RS256, aud, iss, exp y sub sin requerir IAM.
      const decoded = await this.auth.verifyIdToken(token, false);
      if (!decoded || typeof decoded.uid !== 'string' || decoded.uid.trim().length === 0) {
        throw new TokenVerificationError(
          'INVALID_OR_EXPIRED_TOKEN',
          401,
          'El token verificado no contiene un uid válido.'
        );
      }

      const email = typeof decoded.email === 'string' ? decoded.email.trim().toLowerCase() : null;
      const emailVerified = decoded.email_verified === true;
      const hasAdminCustomClaim = decoded.trophyAdmin === true && emailVerified;
      const matchesConfiguredAdminEmail =
        this.normalizedAdminEmail.length > 0 &&
        emailVerified &&
        email === this.normalizedAdminEmail;

      return {
        uid: decoded.uid.trim(),
        email,
        emailVerified,
        isVerifiedAdmin: hasAdminCustomClaim || matchesConfiguredAdminEmail,
      };
    } catch (err) {
      if (err instanceof TokenVerificationError) {
        throw err;
      }
      // Nunca exponer el token ni detalles internos de verificación en el mensaje de error.
      throw new TokenVerificationError(
        'INVALID_OR_EXPIRED_TOKEN',
        401,
        'Token de autenticación inválido o vencido.'
      );
    }
  }
}
