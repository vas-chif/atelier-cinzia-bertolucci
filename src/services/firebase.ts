// ============================================================================
// Atelier Cinzia Bertolucci — Firebase Bootstrap
// @author Vasile Chifeac
// ============================================================================

import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getAuth, type Auth } from "firebase/auth";
import { useSecureLogger } from "@/composables/useSecureLogger";

const { log, error } = useSecureLogger();

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let auth: Auth | null = null;

/**
 * Verifica se Firebase è configurato tramite variabili d'ambiente.
 * Se mancante, l'app opera in Mock Mode.
 *
 * @returns {boolean} true se Firebase è configurato
 * @author Vasile Chifeac
 */
export function isFirebaseConfigured(): boolean {
  const hasKey = !!import.meta.env.VITE_FIREBASE_API_KEY;
  const hasProjectId = !!import.meta.env.VITE_FIREBASE_PROJECT_ID;
  return hasKey && hasProjectId;
}

/**
 * Inizializza Firebase App, Firestore e Auth.
 * Restituisce null se Firebase non è configurato (Mock Mode).
 *
 * @returns {{ app: FirebaseApp | null; db: Firestore | null; auth: Auth | null }}
 * @author Vasile Chifeac
 */
export function initFirebase(): {
  app: FirebaseApp | null;
  db: Firestore | null;
  auth: Auth | null;
} {
  if (app) {
    return { app, db, auth };
  }

  if (!isFirebaseConfigured()) {
    log("Firebase non configurato: attiva Mock Mode locale");
    return { app: null, db: null, auth: null };
  }

  try {
    const existingApp = getApps()[0];
    const initializedApp =
      existingApp ??
      initializeApp({
        apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
        authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
        projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
        storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
        appId: import.meta.env.VITE_FIREBASE_APP_ID
      });

    app = initializedApp;
    db = getFirestore(initializedApp);
    auth = getAuth(initializedApp);

    log("Firebase inizializzato con successo");
    return { app, db, auth };
  } catch (err) {
    error("Errore inizializzazione Firebase", err);
    return { app: null, db: null, auth: null };
  }
}
/*end initFirebase*/

export { app, db, auth };
