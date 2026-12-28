// ============================================================================
// Atelier Cinzia Bertolucci — Product Service (Repository + Adapter + CRUD)
// Zero onSnapshot (§5), cache-first localStorage atelier_cb_*, Mock fallback
// @author Vasile Chifeac
// ============================================================================

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  updateDoc,
  type QueryConstraint
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";
import { MOCK_PRODUCTS_A, MOCK_PRODUCTS_B } from "@/data/mockAtelierData";
import type { Product, ProductFilter, ProductInput } from "@/types";
import { useSecureLogger } from "@/composables/useSecureLogger";

const { log, error } = useSecureLogger();

const CACHE_KEY = "atelier_cb_products_v1";
const MOCK_STORE_KEY = "atelier_cb_mock_products_v1";
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minuti

const SEED_MOCK_PRODUCTS: Product[] = [...MOCK_PRODUCTS_A, ...MOCK_PRODUCTS_B];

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
    error("Errore scrittura cache productService", err);
  }
}
/*end writeCache*/

function readMockCollection(): Product[] {
  try {
    const raw = localStorage.getItem(MOCK_STORE_KEY);
    if (!raw) {
      localStorage.setItem(MOCK_STORE_KEY, JSON.stringify(SEED_MOCK_PRODUCTS));
      return [...SEED_MOCK_PRODUCTS];
    }
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? (parsed as Product[])
      : [...SEED_MOCK_PRODUCTS];
  } catch {
    return [...SEED_MOCK_PRODUCTS];
  }
}
/*end readMockCollection*/

function writeMockCollection(items: Product[]): void {
  try {
    localStorage.setItem(MOCK_STORE_KEY, JSON.stringify(items));
  } catch (err) {
    error("Errore salvataggio Mock products", err);
  }
}
/*end writeMockCollection*/

/**
 * Invalida la cache prodotti pubblica (rimozione selettiva namespaced atelier_cb_*).
 *
 * @author Vasile Chifeac
 */
export function invalidateProductCache(): void {
  try {
    localStorage.removeItem(CACHE_KEY);
  } catch (err) {
    error("Errore invalidazione cache productService", err);
  }
}
/*end invalidateProductCache*/

/**
 * Applica filtri lato client.
 *
 * @param {Product[]} products - Lista sorgente
 * @param {ProductFilter} filters - Filtri richiesti
 * @returns {Product[]}
 * @author Vasile Chifeac
 */
function applyFilters(products: Product[], filters: ProductFilter): Product[] {
  return products.filter(p => {
    if (filters.search) {
      const term = filters.search.toLowerCase();
      const title = p.title.it.toLowerCase();
      const desc = p.description.it.toLowerCase();
      if (!title.includes(term) && !desc.includes(term)) return false;
    }
    if (filters.category && p.category !== filters.category) return false;
    if (filters.status && p.status !== filters.status) return false;
    return true;
  });
}
/*end applyFilters*/

/**
 * Recupera tutti i prodotti (Firebase se configurato, altrimenti Mock persistito).
 *
 * @param {ProductFilter} filters - Filtri applicati
 * @param {boolean} [bypassCache=false] - Forza lettura fresca (usato da /admin)
 * @returns {Promise<Product[]>}
 * @author Vasile Chifeac
 */
export async function getProducts(
  filters: ProductFilter = {},
  bypassCache: boolean = false
): Promise<Product[]> {
  const { limit: limitCount } = filters;

  if (isFirebaseConfigured() && db) {
    if (!bypassCache) {
      const cached = readCache<Product[]>(CACHE_KEY);
      if (cached) return applyFilters(cached, filters);
    }
    try {
      const constraints: QueryConstraint[] = [limit(limitCount ?? 100)];
      const q = query(collection(db, "products"), ...constraints);
      const snapshot = await getDocs(q);
      const products = snapshot.docs.map(docSnap => ({
        ...(docSnap.data() as Product),
        id: docSnap.id
      }));
      writeCache(CACHE_KEY, products);
      return applyFilters(products, filters);
    } catch (err) {
      error("Errore lettura prodotti Firebase", err);
    }
  }

  if (!bypassCache) {
    const cached = readCache<Product[]>(CACHE_KEY);
    if (cached) return applyFilters(cached, filters);
  }

  const mockItems = readMockCollection();
  log("ProductService: uso dati Mock locali");
  writeCache(CACHE_KEY, mockItems);
  return applyFilters(mockItems, filters);
}
/*end getProducts*/

/**
 * Recupera un singolo prodotto per ID.
 *
 * @param {string} id - ID del prodotto
 * @returns {Promise<Product | null>}
 * @author Vasile Chifeac
 */
export async function getProductById(id: string): Promise<Product | null> {
  if (isFirebaseConfigured() && db) {
    try {
      const docSnap = await getDoc(doc(db, "products", id));
      if (docSnap.exists()) {
        return { ...(docSnap.data() as Product), id: docSnap.id };
      }
      return null;
    } catch (err) {
      error("Errore lettura prodotto Firebase", err);
    }
  }

  return readMockCollection().find(p => p.id === id) ?? null;
}
/*end getProductById*/

/**
 * Crea una nuova creazione nel catalogo e invalida la cache pubblica.
 *
 * @param {ProductInput} input - Dati creazione
 * @returns {Promise<Product>}
 * @author Vasile Chifeac
 */
export async function createProductRecord(
  input: ProductInput
): Promise<Product> {
  const now = new Date().toISOString();

  if (isFirebaseConfigured() && db) {
    const payload = { ...input, createdAt: now, updatedAt: now };
    const ref = await addDoc(collection(db, "products"), payload);
    invalidateProductCache();
    return { ...payload, id: ref.id };
  }

  const created: Product = {
    ...input,
    id: `prod-${Date.now()}`,
    createdAt: now,
    updatedAt: now
  };
  const list = readMockCollection();
  list.unshift(created);
  writeMockCollection(list);
  invalidateProductCache();
  return created;
}
/*end createProductRecord*/

/**
 * Aggiorna una creazione esistente e invalida la cache pubblica.
 *
 * @param {string} id - ID creazione
 * @param {Partial<ProductInput>} patch - Campi aggiornati
 * @returns {Promise<Product | null>}
 * @author Vasile Chifeac
 */
export async function updateProductRecord(
  id: string,
  patch: Partial<ProductInput>
): Promise<Product | null> {
  const updatedAt = new Date().toISOString();

  if (isFirebaseConfigured() && db) {
    const docRef = doc(db, "products", id);
    await updateDoc(docRef, { ...patch, updatedAt });
    invalidateProductCache();
    return getProductById(id);
  }

  const list = readMockCollection();
  const idx = list.findIndex(item => item.id === id);
  if (idx === -1) return null;

  const existing = list[idx];
  if (!existing) return null;

  const next: Product = { ...existing, ...patch, id, updatedAt };
  list[idx] = next;
  writeMockCollection(list);
  invalidateProductCache();
  return next;
}
/*end updateProductRecord*/

/**
 * Elimina una creazione dal catalogo e invalida la cache pubblica.
 *
 * @param {string} id - ID creazione
 * @returns {Promise<void>}
 * @author Vasile Chifeac
 */
export async function deleteProductRecord(id: string): Promise<void> {
  if (isFirebaseConfigured() && db) {
    await deleteDoc(doc(db, "products", id));
    invalidateProductCache();
    return;
  }

  const list = readMockCollection().filter(item => item.id !== id);
  writeMockCollection(list);
  invalidateProductCache();
}
/*end deleteProductRecord*/
