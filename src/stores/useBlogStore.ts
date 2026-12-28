// ============================================================================
// Atelier Cinzia Bertolucci — Blog Store (Pinia)
// @author Vasile Chifeac
// ============================================================================

import { ref } from "vue";
import { acceptHMRUpdate, defineStore } from "pinia";
import type { BlogPost, BlogPostInput } from "@/types";
import {
  createBlogPostRecord,
  deleteBlogPostRecord,
  getBlogPostBySlug,
  getBlogPosts,
  invalidateBlogCache,
  updateBlogPostRecord
} from "@/services/blogService";
import { useSecureLogger } from "@/composables/useSecureLogger";

const { log, error } = useSecureLogger();

export const useBlogStore = defineStore("blog", () => {
  const posts = ref<BlogPost[]>([]);
  const adminPosts = ref<BlogPost[]>([]);
  const selected = ref<BlogPost | null>(null);
  const loading = ref(false);
  const saving = ref(false);
  const err = ref<string | null>(null);

  async function loadPosts(): Promise<void> {
    loading.value = true;
    err.value = null;
    try {
      posts.value = await getBlogPosts({ published: true });
    } catch (e) {
      error("Errore caricamento blog", e);
      err.value = "Impossibile caricare gli articoli";
    } finally {
      loading.value = false;
    }
  }
  /*end loadPosts*/

  async function loadAdminPosts(): Promise<void> {
    loading.value = true;
    err.value = null;
    try {
      adminPosts.value = await getBlogPosts({}, true);
    } catch (e) {
      error("Errore caricamento blog admin", e);
      err.value = "Impossibile caricare gli articoli";
    } finally {
      loading.value = false;
    }
  }
  /*end loadAdminPosts*/

  async function loadPost(slug: string): Promise<void> {
    loading.value = true;
    err.value = null;
    try {
      selected.value = await getBlogPostBySlug(slug);
      if (!selected.value) err.value = "Articolo non trovato";
    } catch (e) {
      error("Errore caricamento articolo", e);
      err.value = "Impossibile caricare l'articolo";
    } finally {
      loading.value = false;
    }
  }
  /*end loadPost*/

  async function createPost(input: BlogPostInput): Promise<BlogPost> {
    saving.value = true;
    try {
      const created = await createBlogPostRecord(input);
      adminPosts.value.unshift(created);
      await loadPosts();
      log("BlogStore: articolo creato");
      return created;
    } finally {
      saving.value = false;
    }
  }
  /*end createPost*/

  async function updatePost(
    id: string,
    patch: Partial<BlogPostInput>
  ): Promise<BlogPost | null> {
    saving.value = true;
    try {
      const updated = await updateBlogPostRecord(id, patch);
      if (updated) {
        const idx = adminPosts.value.findIndex(item => item.id === id);
        if (idx !== -1) adminPosts.value[idx] = updated;
        await loadPosts();
      }
      return updated;
    } finally {
      saving.value = false;
    }
  }
  /*end updatePost*/

  async function togglePublish(post: BlogPost): Promise<void> {
    await updatePost(post.id, { published: !post.published });
  }
  /*end togglePublish*/

  async function removePost(id: string): Promise<void> {
    saving.value = true;
    try {
      await deleteBlogPostRecord(id);
      adminPosts.value = adminPosts.value.filter(item => item.id !== id);
      await loadPosts();
      log("BlogStore: articolo eliminato");
    } finally {
      saving.value = false;
    }
  }
  /*end removePost*/

  function refreshCache(): void {
    invalidateBlogCache();
    posts.value = [];
    log("BlogStore: cache invalidata");
  }
  /*end refreshCache*/

  return {
    posts,
    adminPosts,
    selected,
    loading,
    saving,
    err,
    loadPosts,
    loadAdminPosts,
    loadPost,
    createPost,
    updatePost,
    togglePublish,
    removePost,
    refreshCache
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useBlogStore, import.meta.hot));
}
/*end useBlogStore*/
