// ============================================================================
// Atelier Cinzia Bertolucci — Servizio Autenticazione Admin (Firebase + Mock)
// Verifica JWT Custom Claim `admin === true` (zero letture Firestore §5)
// @author Vasile Chifeac
// ============================================================================

import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User
} from "firebase/auth";
import type { UserProfile } from "@/types";
import { initFirebase, isFirebaseConfigured } from "@/services/firebase";
import { useSecureLogger } from "@/composables/useSecureLogger";

export const MOCK_ADMIN_STORAGE_KEY = "atelier_cb_mock_admin";

const { log, error } = useSecureLogger();

/**
 * Legge la sessione admin Mock da localStorage se presente e valida.
 *
 * @returns {UserProfile | null}
 * @author Vasile Chifeac
 */
export function readMockAdminSession(): UserProfile | null {
  try {
    const raw = localStorage.getItem(MOCK_ADMIN_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    if (parsed.id && parsed.email && parsed.isAdmin === true) {
      return {
        id: parsed.id,
        email: parsed.email,
        displayName: parsed.displayName ?? "Cinzia Bertolucci (Demo)",
        isAdmin: true,
        role: "admin"
      };
    }
    return null;
  } catch {
    return null;
  }
}
/*end readMockAdminSession*/

/**
 * Salva la sessione admin Mock su chiave namespaced dedicata.
 *
 * @param {UserProfile} profile - Profilo demo admin
 * @author Vasile Chifeac
 */
export function writeMockAdminSession(profile: UserProfile): void {
  try {
    localStorage.setItem(MOCK_ADMIN_STORAGE_KEY, JSON.stringify(profile));
  } catch (err) {
    error("AuthService: errore scrittura sessione Mock", err);
  }
}
/*end writeMockAdminSession*/

/**
 * Rimuove esclusivamente la chiave sessione Mock admin (mai clear globale).
 *
 * @author Vasile Chifeac
 */
export function clearMockAdminSession(): void {
  try {
    localStorage.removeItem(MOCK_ADMIN_STORAGE_KEY);
  } catch (err) {
    error("AuthService: errore rimozione sessione Mock", err);
  }
}
/*end clearMockAdminSession*/

/**
 * Verifica il JWT Custom Claim `admin === true` di un utente Firebase.
 * Se il claim non è presente, esegue signOut immediato lato client.
 *
 * @param {User} firebaseUser - Utente autenticato Firebase
 * @returns {Promise<UserProfile | null>} Profilo admin o null se non autorizzato
 * @author Vasile Chifeac
 */
export async function verifyAdminClaim(
  firebaseUser: User
): Promise<UserProfile | null> {
  try {
    const tokenResult = await firebaseUser.getIdTokenResult(true);
    if (tokenResult.claims.admin !== true) {
      const { auth } = initFirebase();
      if (auth) {
        await signOut(auth);
      }
      return null;
    }
    return {
      id: firebaseUser.uid,
      email: firebaseUser.email ?? "",
      displayName: firebaseUser.displayName ?? "Cinzia Bertolucci",
      isAdmin: true,
      role: "admin"
    };
  } catch (err) {
    error("AuthService: errore verifica JWT Custom Claim", err);
    return null;
  }
}
/*end verifyAdminClaim*/

/**
 * Registra il listener iniziale di stato Firebase Auth (one-shot pronto + aggiornamenti).
 *
 * @param {(profile: UserProfile | null, unauthorized?: boolean) => void} onState
 * @returns {() => void} Funzione unsubscribe
 * @author Vasile Chifeac
 */
export function subscribeAuthState(
  onState: (profile: UserProfile | null, unauthorized?: boolean) => void
): () => void {
  if (!isFirebaseConfigured()) {
    onState(readMockAdminSession(), false);
    return () => {};
  }

  const { auth } = initFirebase();
  if (!auth) {
    onState(null, false);
    return () => {};
  }

  return onAuthStateChanged(auth, async firebaseUser => {
    if (!firebaseUser) {
      onState(null, false);
      return;
    }
    const adminProfile = await verifyAdminClaim(firebaseUser);
    if (!adminProfile) {
      onState(null, true);
      return;
    }
    onState(adminProfile, false);
  });
}
/*end subscribeAuthState*/

/**
 * Esegue login con email e password (Firebase reale o Mock Mode locale).
 *
 * @param {string} email - Email amministratore
 * @param {string} password - Password amministratore
 * @returns {Promise<{ profile: UserProfile | null; errorCode: string | null }>}
 * @author Vasile Chifeac
 */
export async function loginAdminWithEmail(
  email: string,
  password: string
): Promise<{ profile: UserProfile | null; errorCode: string | null }> {
  if (!isFirebaseConfigured()) {
    const demoProfile: UserProfile = {
      id: "mock-admin-001",
      email: email.trim() || "admin@ateliercinziabertolucci.it",
      displayName: "Cinzia Bertolucci (Demo)",
      isAdmin: true,
      role: "admin"
    };
    writeMockAdminSession(demoProfile);
    log("AuthService: login Mock Mode completato");
    return { profile: demoProfile, errorCode: null };
  }

  const { auth } = initFirebase();
  if (!auth) {
    return { profile: null, errorCode: "auth_unavailable" };
  }

  try {
    const credential = await signInWithEmailAndPassword(
      auth,
      email.trim(),
      password
    );
    const adminProfile = await verifyAdminClaim(credential.user);
    if (!adminProfile) {
      return { profile: null, errorCode: "not_admin" };
    }
    log("AuthService: login Firebase Admin verificato");
    return { profile: adminProfile, errorCode: null };
  } catch (err) {
    error("AuthService: login Firebase fallito", err);
    return { profile: null, errorCode: "invalid_credentials" };
  }
}
/*end loginAdminWithEmail*/

/**
 * Esegue logout completo (Firebase o Mock Mode).
 *
 * @author Vasile Chifeac
 */
export async function logoutAdmin(): Promise<void> {
  clearMockAdminSession();
  if (!isFirebaseConfigured()) {
    log("AuthService: logout Mock Mode completato");
    return;
  }

  const { auth } = initFirebase();
  if (auth) {
    await signOut(auth);
    log("AuthService: logout Firebase completato");
  }
}
/*end logoutAdmin*/
