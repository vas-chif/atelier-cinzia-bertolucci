// ============================================================================
// Atelier Cinzia Bertolucci — Composable Upload Immagini Multi-Foto
// @author Vasile Chifeac
// ============================================================================

import { ref } from "vue";
import { uploadAtelierImage } from "@/services/mediaUploadService";
import { useSecureLogger } from "@/composables/useSecureLogger";

/**
 * Gestisce stato, avanzamento ed errori per l'upload multiplo di immagini compresse.
 *
 * @author Vasile Chifeac
 */
export function useImageUpload() {
  const { error } = useSecureLogger();
  const uploading = ref(false);
  const progress = ref(0);
  const errorCode = ref<string | null>(null);

  /**
   * Comprime e carica una lista di file immagine restituendo gli URL risultanti.
   *
   * @param {File[]} files - File selezionati dall'utente
   * @returns {Promise<string[]>} Elenco URL caricati con successo
   * @author Vasile Chifeac
   */
  async function uploadFiles(files: File[]): Promise<string[]> {
    if (files.length === 0) return [];

    uploading.value = true;
    progress.value = 0;
    errorCode.value = null;

    const urls: string[] = [];
    const total = files.length;

    try {
      for (let i = 0; i < total; i += 1) {
        const file = files[i];
        if (!file) continue;
        const result = await uploadAtelierImage(file);
        urls.push(result.url);
        progress.value = Math.round(((i + 1) / total) * 100);
      }
      return urls;
    } catch (err) {
      const code = err instanceof Error ? err.message : "upload_failed";
      errorCode.value = code;
      error("useImageUpload: errore caricamento file", err);
      return urls;
    } finally {
      uploading.value = false;
    }
  }
  /*end uploadFiles*/

  /**
   * Azzera eventuale errore precedente.
   *
   * @author Vasile Chifeac
   */
  function clearError(): void {
    errorCode.value = null;
  }
  /*end clearError*/

  return {
    uploading,
    progress,
    errorCode,
    uploadFiles,
    clearError
  };
}
/*end useImageUpload*/
