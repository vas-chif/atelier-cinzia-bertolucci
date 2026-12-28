// ============================================================================
// Atelier Cinzia Bertolucci — Tipi Messaggi Contatto (Inbox Admin)
// @author Vasile Chifeac
// ============================================================================

import type { ID, Timestamp } from "./common";

/**
 * Richiesta informazioni inviata dal modulo pubblico (EmailJS / Firestore messages).
 */
export interface ContactMessage {
  id: ID;
  name: string;
  email: string;
  message: string;
  productSlug?: string;
  lang: string;
  sentAt: Timestamp;
  read: boolean;
  archived: boolean;
}
/*end message.ts*/
