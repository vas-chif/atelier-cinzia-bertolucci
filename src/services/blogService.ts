// ============================================================================
// Atelier Cinzia Bertolucci — Blog Service (Repository + Adapter + CRUD)
// Zero onSnapshot (§5), cache-first atelier_cb_blog_v1, Mock atelier_cb_mock_blog_v1
// @author Vasile Chifeac
// ============================================================================

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  updateDoc,
  where,
  type QueryConstraint
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";
import { MOCK_BLOG_POSTS } from "@/data/mockAtelierData";
import type { BlogFilter, BlogPost, BlogPostInput } from "@/types";
import { useSecureLogger } from "@/composables/useSecureLogger";

const { log, error } = useSecureLogger();

const CACHE_KEY = "atelier_cb_blog_v1";
const MOCK_STORE_KEY = "atelier_cb_mock_blog_v1";
const CACHE_TTL_MS = 10 * 60 * 1000;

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
    error("Errore scrittura cache blogService", err);
  }
}
/*end writeCache*/

function readMockPosts(): BlogPost[] {
  try {
    const raw = localStorage.getItem(MOCK_STORE_KEY);
    if (!raw) {
      localStorage.setItem(MOCK_STORE_KEY, JSON.stringify(MOCK_BLOG_POSTS));
      return [...MOCK_BLOG_POSTS];
    }
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? (parsed as BlogPost[])
      : [...MOCK_BLOG_POSTS];
  } catch {
    return [...MOCK_BLOG_POSTS];
  }
}
/*end readMockPosts*/

function writeMockPosts(posts: BlogPost[]): void {
  try {
    localStorage.setItem(MOCK_STORE_KEY, JSON.stringify(posts));
  } catch (err) {
    error("Errore scrittura Mock blog", err);
  }
}
/*end writeMockPosts*/

/**
 * Invalida selettivamente la cache blog pubblica (`atelier_cb_blog_v1`).
 */
export function invalidateBlogCache(): void {
  try {
    localStorage.removeItem(CACHE_KEY);
  } catch (err) {
    error("Errore invalidazione cache blogService", err);
  }
}
/*end invalidateBlogCache*/

/**
 * Recupera i post del blog (Firebase o Mock persistito).
 */
export async function getBlogPosts(
  filters: BlogFilter = {},
  bypassCache: boolean = false
): Promise<BlogPost[]> {
  const { published, limit: limitCount } = filters;

  if (isFirebaseConfigured() && db) {
    if (!bypassCache) {
      const cached = readCache<BlogPost[]>(CACHE_KEY);
      if (cached) {
        return cached.filter(
          p => published === undefined || p.published === published
        );
      }
    }
    try {
      const constraints: QueryConstraint[] = [limit(limitCount ?? 50)];
      const q = query(collection(db, "blogPosts"), ...constraints);
      const snapshot = await getDocs(q);
      const posts = snapshot.docs.map(docSnap => ({
        ...(docSnap.data() as BlogPost),
        id: docSnap.id
      }));
      writeCache(CACHE_KEY, posts);
      return posts.filter(
        p => published === undefined || p.published === published
      );
    } catch (err) {
      error("Errore lettura blog Firebase", err);
    }
  }

  if (!bypassCache) {
    const cached = readCache<BlogPost[]>(CACHE_KEY);
    if (cached) {
      return cached.filter(
        p => published === undefined || p.published === published
      );
    }
  }

  const mockPosts = readMockPosts();
  log("BlogService: uso dati Mock locali");
  writeCache(CACHE_KEY, mockPosts);
  return mockPosts.filter(
    p => published === undefined || p.published === published
  );
}
/*end getBlogPosts*/

/**
 * Recupera un singolo post per slug.
 */
export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPost | null> {
  if (isFirebaseConfigured() && db) {
    try {
      const q = query(
        collection(db, "blogPosts"),
        where("slug", "==", slug),
        limit(1)
      );
      const snapshot = await getDocs(q);
      const docSnap = snapshot.docs[0];
      if (docSnap) {
        return { ...(docSnap.data() as BlogPost), id: docSnap.id };
      }
      return null;
    } catch (err) {
      error("Errore lettura post Firebase", err);
    }
  }

  return readMockPosts().find(p => p.slug === slug) ?? null;
}
/*end getBlogPostBySlug*/

/**
 * Crea un nuovo articolo Journal e invalida la cache pubblica.
 */
export async function createBlogPostRecord(
  input: BlogPostInput
): Promise<BlogPost> {
  const now = new Date().toISOString();
  const basePayload: BlogPostInput = { ...input };
  if (input.published) {
    basePayload.publishedAt = input.publishedAt ?? now;
  } else {
    delete basePayload.publishedAt;
  }

  if (isFirebaseConfigured() && db) {
    const full = { ...basePayload, createdAt: now, updatedAt: now };
    const ref = await addDoc(collection(db, "blogPosts"), full);
    invalidateBlogCache();
    return { ...full, id: ref.id };
  }

  const created: BlogPost = {
    ...basePayload,
    id: `post-${Date.now()}`,
    createdAt: now,
    updatedAt: now
  };
  const list = readMockPosts();
  list.unshift(created);
  writeMockPosts(list);
  invalidateBlogCache();
  return created;
}
/*end createBlogPostRecord*/

/**
 * Aggiorna un articolo Journal esistente e invalida la cache pubblica.
 */
export async function updateBlogPostRecord(
  id: string,
  patch: Partial<BlogPostInput>
): Promise<BlogPost | null> {
  const updatedAt = new Date().toISOString();

  if (isFirebaseConfigured() && db) {
    await updateDoc(doc(db, "blogPosts", id), { ...patch, updatedAt });
    invalidateBlogCache();
    const all = await getBlogPosts({}, true);
    return all.find(item => item.id === id) ?? null;
  }

  const list = readMockPosts();
  const idx = list.findIndex(item => item.id === id);
  if (idx === -1) return null;
  const existing = list[idx];
  if (!existing) return null;

  const next: BlogPost = { ...existing, ...patch, id, updatedAt };
  if (patch.published === true && !next.publishedAt) {
    next.publishedAt = updatedAt;
  }
  list[idx] = next;
  writeMockPosts(list);
  invalidateBlogCache();
  return next;
}
/*end updateBlogPostRecord*/

/**
 * Elimina un articolo Journal e invalida la cache pubblica.
 */
export async function deleteBlogPostRecord(id: string): Promise<void> {
  if (isFirebaseConfigured() && db) {
    await deleteDoc(doc(db, "blogPosts", id));
    invalidateBlogCache();
    return;
  }

  const list = readMockPosts().filter(item => item.id !== id);
  writeMockPosts(list);
  invalidateBlogCache();
}
/*end deleteBlogPostRecord*/
