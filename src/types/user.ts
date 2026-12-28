// ============================================================================
// Atelier Cinzia Bertolucci — Tipi Utente & Auth
// @author Vasile Chifeac
// ============================================================================

import type { ID } from "./common";

/**
 * Profilo utente amministratore (solo dashboard /admin).
 */
export interface UserProfile {
  id: ID;
  email: string;
  displayName?: string;
  isAdmin: boolean;
  role: "admin" | "editor";
}

/**
 * Stato autenticazione semplificato per i store.
 */
export interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  loading: boolean;
}

/*end user.ts*/
