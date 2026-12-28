// ============================================================================
// Atelier Cinzia Bertolucci — Composable Invio Richieste EmailJS & Firestore
// Sanitizza sempre con escapeHTML() e salva in atelier_cb_mock_messages in Mock Mode
// @author Vasile Chifeac
// ============================================================================

import { ref } from "vue";
import emailjs from "@emailjs/browser";
import { addDoc, collection } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/services/firebase";
import { appendMockContactMessage } from "@/services/messageService";
import { sanitizeContactMessage } from "@/utils/security";
import { useSecureLogger } from "@/composables/useSecureLogger";

export interface ContactFormPayload {
  name: string;
  email: string;
  message: string;
  productSlug?: string;
  lang: string;
  privacyAccepted: boolean;
}

/**
 * Gestisce l'invio sicuro del modulo contatti via EmailJS + salvataggio in Firestore `messages`
 * (con fallback automatico in Mock Mode `atelier_cb_mock_messages`).
 *
 * @author Vasile Chifeac
 */
export function useEmailContact() {
  const { log, error } = useSecureLogger();
  const sending = ref(false);
  const sentSuccess = ref(false);
  const errorMessage = ref<string | null>(null);

  function isEmailJsConfigured(): boolean {
    return Boolean(
      import.meta.env.VITE_EMAILJS_SERVICE_ID &&
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID &&
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );
  }
  /*end isEmailJsConfigured*/

  async function sendContactRequest(
    payload: ContactFormPayload
  ): Promise<boolean> {
    if (!payload.privacyAccepted) {
      errorMessage.value = "privacy_required";
      return false;
    }

    sending.value = true;
    sentSuccess.value = false;
    errorMessage.value = null;

    const sanitized = sanitizeContactMessage({
      name: payload.name,
      email: payload.email,
      message: payload.message,
      productSlug: payload.productSlug ?? "",
      lang: payload.lang
    });

    try {
      if (isEmailJsConfigured()) {
        await emailjs.send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          {
            from_name: sanitized.name ?? "",
            from_email: sanitized.email ?? "",
            message: sanitized.message ?? "",
            product_ref: sanitized.productSlug ?? "-",
            lang: sanitized.lang ?? "it"
          },
          import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        );
      }

      if (isFirebaseConfigured() && db) {
        await addDoc(collection(db, "messages"), {
          ...sanitized,
          sentAt: new Date().toISOString(),
          read: false,
          archived: false
        });
      } else {
        const mockEntry: {
          name: string;
          email: string;
          message: string;
          lang: string;
          productSlug?: string;
        } = {
          name: sanitized.name ?? "",
          email: sanitized.email ?? "",
          message: sanitized.message ?? "",
          lang: sanitized.lang ?? "it"
        };
        if (sanitized.productSlug) {
          mockEntry.productSlug = sanitized.productSlug;
        }
        appendMockContactMessage(mockEntry);
        log("EmailContact: richiesta salvata in atelier_cb_mock_messages");
      }

      sentSuccess.value = true;
      return true;
    } catch (err) {
      error("Errore invio modulo contatti", err);
      errorMessage.value = "send_failed";
      return false;
    } finally {
      sending.value = false;
    }
  }
  /*end sendContactRequest*/

  function resetFeedback(): void {
    sentSuccess.value = false;
    errorMessage.value = null;
  }
  /*end resetFeedback*/

  return {
    sending,
    sentSuccess,
    errorMessage,
    sendContactRequest,
    resetFeedback
  };
}
/*end useEmailContact*/
