// ============================================================================
// Atelier Cinzia Bertolucci — Servizio Messaggi Contatto (Firestore + Mock)
// Lettura one-shot limit(100) ordinata per sentAt desc (ZERO onSnapshot §5)
// @author Vasile Chifeac
// ============================================================================

import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  updateDoc
} from "firebase/firestore";
import type { ContactMessage } from "@/types";
import { db, isFirebaseConfigured } from "@/services/firebase";
import { useSecureLogger } from "@/composables/useSecureLogger";

export const MOCK_MESSAGES_STORAGE_KEY = "atelier_cb_mock_messages";

const { log, error } = useSecureLogger();

const SEED_MOCK_MESSAGES: ContactMessage[] = [
  {
    id: "msg-demo-001",
    name: "Elena Rossi",
    email: "elena.rossi@example.com",
    message:
      "Buongiorno Cinzia, ho ammirato la borsa Seta e Rugiada. Sarebbe possibile ricevere maggiori dettagli sulle dimensioni e sulla lavorazione?",
    productSlug: "borsa-seta-e-rugiada",
    lang: "it",
    sentAt: "2026-12-27T16:40:00Z",
    read: false,
    archived: false
  },
  {
    id: "msg-demo-002",
    name: "Sophie Laurent",
    email: "sophie.laurent@example.com",
    message:
      "Hello Cinzia, I love your Evening Shadow clutch. Could you let me know the lead time for a made-to-order creation?",
    productSlug: "clutch-ombra-di-sera",
    lang: "en",
    sentAt: "2026-12-26T11:15:00Z",
    read: true,
    archived: false
  },
  {
    id: "msg-demo-003",
    name: "Anna Volkova",
    email: "anna.volkova@example.com",
    message:
      "Добрый день, Cinzia! Очень понравилась коллекция. Хотела бы узнать больше о ваших изделиях из кожи растительного дубления.",
    lang: "ru",
    sentAt: "2026-12-24T09:30:00Z",
    read: true,
    archived: true
  }
];

function readMockMessages(): ContactMessage[] {
  try {
    const raw = localStorage.getItem(MOCK_MESSAGES_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(
        MOCK_MESSAGES_STORAGE_KEY,
        JSON.stringify(SEED_MOCK_MESSAGES)
      );
      return [...SEED_MOCK_MESSAGES];
    }
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? (parsed as ContactMessage[])
      : [...SEED_MOCK_MESSAGES];
  } catch {
    return [...SEED_MOCK_MESSAGES];
  }
}
/*end readMockMessages*/

function writeMockMessages(items: ContactMessage[]): void {
  try {
    localStorage.setItem(MOCK_MESSAGES_STORAGE_KEY, JSON.stringify(items));
  } catch (err) {
    error("MessageService: errore scrittura Mock messages", err);
  }
}
/*end writeMockMessages*/

/**
 * Aggiunge un messaggio sanitizzato alla coda Mock locale (usato da useEmailContact).
 */
export function appendMockContactMessage(
  data: Omit<ContactMessage, "id" | "sentAt" | "read" | "archived">
): ContactMessage {
  const created: ContactMessage = {
    ...data,
    id: `msg-${Date.now()}`,
    sentAt: new Date().toISOString(),
    read: false,
    archived: false
  };
  const list = readMockMessages();
  list.unshift(created);
  writeMockMessages(list.slice(0, 100));
  return created;
}
/*end appendMockContactMessage*/

/**
 * Recupera i messaggi ricevuti (Firestore limit(100) desc o Mock Mode).
 */
export async function getContactMessages(): Promise<ContactMessage[]> {
  if (isFirebaseConfigured() && db) {
    try {
      const q = query(
        collection(db, "messages"),
        orderBy("sentAt", "desc"),
        limit(100)
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map(docSnap => {
        const data = docSnap.data() as Partial<ContactMessage>;
        const msg: ContactMessage = {
          id: docSnap.id,
          name: data.name ?? "",
          email: data.email ?? "",
          message: data.message ?? "",
          lang: data.lang ?? "it",
          sentAt: data.sentAt ?? new Date().toISOString(),
          read: data.read === true,
          archived: data.archived === true
        };
        if (data.productSlug) msg.productSlug = data.productSlug;
        return msg;
      });
    } catch (err) {
      error("MessageService: errore lettura Firestore messages", err);
    }
  }

  log("MessageService: lettura inbox in Mock Mode");
  return readMockMessages().sort((a, b) => b.sentAt.localeCompare(a.sentAt));
}
/*end getContactMessages*/

/**
 * Aggiorna stato read/archived di un messaggio.
 */
export async function updateContactMessage(
  id: string,
  patch: Partial<Pick<ContactMessage, "read" | "archived">>
): Promise<void> {
  if (isFirebaseConfigured() && db) {
    await updateDoc(doc(db, "messages", id), patch);
    return;
  }

  const list = readMockMessages().map(item =>
    item.id === id ? { ...item, ...patch } : item
  );
  writeMockMessages(list);
}
/*end updateContactMessage*/

/**
 * Elimina definitivamente un messaggio.
 */
export async function deleteContactMessage(id: string): Promise<void> {
  if (isFirebaseConfigured() && db) {
    await deleteDoc(doc(db, "messages", id));
    return;
  }

  const list = readMockMessages().filter(item => item.id !== id);
  writeMockMessages(list);
}
/*end deleteContactMessage*/
