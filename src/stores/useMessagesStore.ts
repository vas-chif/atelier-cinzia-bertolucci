// ============================================================================
// Atelier Cinzia Bertolucci — Messages Store (Pinia)
// @author Vasile Chifeac
// ============================================================================

import { computed, ref } from "vue";
import { acceptHMRUpdate, defineStore } from "pinia";
import type { ContactMessage } from "@/types";
import {
  deleteContactMessage,
  getContactMessages,
  updateContactMessage
} from "@/services/messageService";
import { useSecureLogger } from "@/composables/useSecureLogger";

const { log, error } = useSecureLogger();

export const useMessagesStore = defineStore("messages", () => {
  const messages = ref<ContactMessage[]>([]);
  const loading = ref(false);
  const err = ref<string | null>(null);

  const unreadCount = computed(
    () => messages.value.filter(m => !m.read && !m.archived).length
  );

  async function loadMessages(): Promise<void> {
    loading.value = true;
    err.value = null;
    try {
      messages.value = await getContactMessages();
    } catch (e) {
      error("MessagesStore: errore caricamento inbox", e);
      err.value = "Impossibile caricare i messaggi";
    } finally {
      loading.value = false;
    }
  }
  /*end loadMessages*/

  async function markAsRead(id: string, read: boolean = true): Promise<void> {
    await updateContactMessage(id, { read });
    const target = messages.value.find(item => item.id === id);
    if (target) target.read = read;
  }
  /*end markAsRead*/

  async function toggleArchive(id: string): Promise<void> {
    const target = messages.value.find(item => item.id === id);
    if (!target) return;
    const nextArchived = !target.archived;
    await updateContactMessage(id, { archived: nextArchived, read: true });
    target.archived = nextArchived;
    target.read = true;
  }
  /*end toggleArchive*/

  async function removeMessage(id: string): Promise<void> {
    await deleteContactMessage(id);
    messages.value = messages.value.filter(item => item.id !== id);
    log("MessagesStore: messaggio eliminato");
  }
  /*end removeMessage*/

  return {
    messages,
    unreadCount,
    loading,
    err,
    loadMessages,
    markAsRead,
    toggleArchive,
    removeMessage
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useMessagesStore, import.meta.hot));
}
/*end useMessagesStore*/
