// ============================================================================
// Atelier Cinzia Bertolucci — Media Upload & Compressione WebP/JPEG
// Usa fetch nativo verso Cloudinary Unsigned Preset (ZERO axios §3)
// Fallback automatico Mock Mode (Data URL compressa) se Cloudinary non configurato
// @author Vasile Chifeac
// ============================================================================

import { useSecureLogger } from "@/composables/useSecureLogger";

const { log, error } = useSecureLogger();

const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_LONG_EDGE_PX = 1400;
const MOCK_MAX_LONG_EDGE_PX = 760;
const DEFAULT_QUALITY = 0.82;
const MOCK_QUALITY = 0.72;

export interface UploadedMediaResult {
  url: string;
  isMock: boolean;
}

/**
 * Verifica se Cloudinary è configurato tramite variabili d'ambiente client.
 *
 * @returns {boolean}
 * @author Vasile Chifeac
 */
export function isCloudinaryConfigured(): boolean {
  return Boolean(
    import.meta.env.VITE_CLOUDINARY_CLOUD_NAME &&
    import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
  );
}
/*end isCloudinaryConfigured*/

/**
 * Valida MIME type e peso massimo (10 MB) di un file immagine.
 *
 * @param {File} file - File selezionato dall'utente
 * @returns {string | null} Codice errore o null se valido
 * @author Vasile Chifeac
 */
export function validateImageFile(file: File): string | null {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return "invalid_mime";
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return "file_too_large";
  }
  return null;
}
/*end validateImageFile*/

/**
 * Carica un File in un HTMLImageElement per ridimensionamento su Canvas.
 *
 * @param {File} file - File immagine sorgente
 * @returns {Promise<HTMLImageElement>}
 * @author Vasile Chifeac
 */
function loadImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("image_decode_failed"));
    };
    img.src = objectUrl;
  });
}
/*end loadImageElement*/

/**
 * Comprime e ridimensiona un'immagine client-side via Canvas HTML5
 * (WebP con fallback JPEG, lato lungo max configurabile).
 *
 * @param {File} file - Immagine originale
 * @param {number} maxEdge - Lato lungo massimo in pixel
 * @param {number} quality - Qualità compressione (0..1)
 * @returns {Promise<{ blob: Blob; dataUrl: string }>}
 * @author Vasile Chifeac
 */
export async function compressImageClientSide(
  file: File,
  maxEdge: number = MAX_LONG_EDGE_PX,
  quality: number = DEFAULT_QUALITY
): Promise<{ blob: Blob; dataUrl: string }> {
  const img = await loadImageElement(file);
  const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
  const targetWidth = Math.max(1, Math.round(img.width * scale));
  const targetHeight = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("canvas_unavailable");
  }
  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  let dataUrl = canvas.toDataURL("image/webp", quality);
  let mime = "image/webp";
  if (!dataUrl.startsWith("data:image/webp")) {
    mime = "image/jpeg";
    dataUrl = canvas.toDataURL(mime, quality);
  }

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      result => {
        if (result) resolve(result);
        else reject(new Error("blob_failed"));
      },
      mime,
      quality
    );
  });

  return { blob, dataUrl };
}
/*end compressImageClientSide*/

/**
 * Comprime e carica un'immagine su Cloudinary (via fetch nativo) oppure
 * restituisce una Data URL leggera in Mock Mode locale.
 *
 * @param {File} file - File selezionato
 * @returns {Promise<UploadedMediaResult>}
 * @author Vasile Chifeac
 */
export async function uploadAtelierImage(
  file: File
): Promise<UploadedMediaResult> {
  const validationError = validateImageFile(file);
  if (validationError) {
    throw new Error(validationError);
  }

  if (!isCloudinaryConfigured()) {
    const { dataUrl } = await compressImageClientSide(
      file,
      MOCK_MAX_LONG_EDGE_PX,
      MOCK_QUALITY
    );
    log("MediaUploadService: immagine compressa in Mock Mode locale");
    return { url: dataUrl, isMock: true };
  }

  const { blob } = await compressImageClientSide(
    file,
    MAX_LONG_EDGE_PX,
    DEFAULT_QUALITY
  );

  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string;
  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`;

  const formData = new FormData();
  formData.append("file", blob, "atelier-creation.webp");
  formData.append("upload_preset", uploadPreset);
  formData.append("folder", "atelier-cinzia-bertolucci");

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      body: formData
    });
    if (!response.ok) {
      throw new Error("cloudinary_upload_failed");
    }
    const payload = (await response.json()) as { secure_url?: string };
    if (!payload.secure_url) {
      throw new Error("cloudinary_missing_url");
    }
    log("MediaUploadService: upload Cloudinary completato");
    return { url: payload.secure_url, isMock: false };
  } catch (err) {
    error("MediaUploadService: errore upload Cloudinary", err);
    throw err;
  }
}
/*end uploadAtelierImage*/
