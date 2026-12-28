// ============================================================================
// Atelier Cinzia Bertolucci — Settings Service (Repository + Adapter + Save)
// Normalizzazione fail-closed a portfolio_private + invalidazione cache selettiva
// @author Vasile Chifeac
// ============================================================================

import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  setDoc
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";
import { MOCK_SETTINGS } from "@/data/mockAtelierData";
import type { SiteSettings } from "@/types";
import { useSecureLogger } from "@/composables/useSecureLogger";

const { log, error } = useSecureLogger();

const CACHE_KEY = "atelier_cb_settings_v1";
const MOCK_STORE_KEY = "atelier_cb_mock_settings_v1";
const CACHE_TTL_MS = 15 * 60 * 1000;

function readCache<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { data: T; expiresAt?: number };
    if (parsed.expiresAt && Date.now() > parsed.expiresAt) {
      localStorage.removeItem(key);
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}
/*end readCache*/

function writeCache<T>(key: string, data: T): void {
  try {
    localStorage.setItem(
      key,
      JSON.stringify({ data, expiresAt: Date.now() + CACHE_TTL_MS })
    );
  } catch (err) {
    error("Errore scrittura cache settingsService", err);
  }
}
/*end writeCache*/

/**
 * Normalizza un oggetto parziale di SiteSettings con fail-closed a portfolio_private.
 */
function normalizeSettings(
  raw: Partial<SiteSettings>,
  docId?: string
): SiteSettings {
  const businessMode = raw.businessMode ?? "portfolio_private";
  const hasValidVat = Boolean(raw.vatNumber && raw.vatNumber.trim().length > 0);
  const isCommercial = businessMode === "commercial_vat" && hasValidVat;

  const normalized: SiteSettings = {
    ...MOCK_SETTINGS,
    ...raw,
    id: docId ?? raw.id ?? MOCK_SETTINGS.id,
    businessMode: isCommercial ? "commercial_vat" : "portfolio_private",
    showPublicPrices: isCommercial ? raw.showPublicPrices === true : false,
    showPublicPromotions: isCommercial
      ? raw.showPublicPromotions === true
      : false,
    showAdminFooterLink: raw.showAdminFooterLink ?? true,
    channels: {
      ...MOCK_SETTINGS.channels,
      ...raw.channels
    },
    promoBanner: {
      ...MOCK_SETTINGS.promoBanner,
      ...raw.promoBanner,
      enabled: isCommercial ? raw.promoBanner?.enabled === true : false
    }
  };

  if (!isCommercial) {
    delete normalized.vatNumber;
  }
  return normalized;
}
/*end normalizeSettings*/

function readMockSettings(): SiteSettings {
  try {
    const raw = localStorage.getItem(MOCK_STORE_KEY);
    if (!raw) return MOCK_SETTINGS;
    return normalizeSettings(JSON.parse(raw) as Partial<SiteSettings>);
  } catch {
    return MOCK_SETTINGS;
  }
}
/*end readMockSettings*/

/**
 * Invalida selettivamente la cache impostazioni (`atelier_cb_settings_v1`).
 */
export function invalidateSettingsCache(): void {
  try {
    localStorage.removeItem(CACHE_KEY);
  } catch (err) {
    error("Errore invalidazione cache settingsService", err);
  }
}
/*end invalidateSettingsCache*/

/**
 * Recupera le impostazioni globali del sito con fallback fail-closed.
 */
export async function getSettings(): Promise<SiteSettings> {
  if (isFirebaseConfigured() && db) {
    try {
      const snapshot = await getDocs(
        query(collection(db, "settings"), limit(1))
      );
      const docSnap = snapshot.docs[0];
      if (docSnap) {
        const settings = normalizeSettings(
          docSnap.data() as Partial<SiteSettings>,
          docSnap.id
        );
        writeCache(CACHE_KEY, settings);
        return settings;
      }
    } catch (err) {
      error("Errore lettura settings Firebase", err);
    }
  }

  const cached = readCache<Partial<SiteSettings>>(CACHE_KEY);
  if (cached) {
    return normalizeSettings(cached);
  }

  const mockSettings = readMockSettings();
  log("SettingsService: uso dati Mock locali");
  writeCache(CACHE_KEY, mockSettings);
  return mockSettings;
}
/*end getSettings*/

/**
 * Salva le impostazioni da `/admin/settings` e invalida la cache pubblica.
 */
export async function saveSettings(
  nextInput: Partial<SiteSettings>
): Promise<SiteSettings> {
  const updatedAt = new Date().toISOString();
  const normalized = normalizeSettings({ ...nextInput, updatedAt });

  if (isFirebaseConfigured() && db) {
    await setDoc(doc(db, "settings", normalized.id), normalized, {
      merge: true
    });
    invalidateSettingsCache();
    writeCache(CACHE_KEY, normalized);
    return normalized;
  }

  try {
    localStorage.setItem(MOCK_STORE_KEY, JSON.stringify(normalized));
  } catch (err) {
    error("Errore salvataggio Mock settings", err);
  }
  invalidateSettingsCache();
  writeCache(CACHE_KEY, normalized);
  log("SettingsService: impostazioni salvate in Mock Mode");
  return normalized;
}
/*end saveSettings*/
