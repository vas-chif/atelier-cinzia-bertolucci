// ============================================================================
// Atelier Cinzia Bertolucci — Vue Router Guards per Area Riservata /admin
// @author Vasile Chifeac
// ============================================================================

import type {
  NavigationGuardReturn,
  RouteLocationNormalized
} from "vue-router";
import { useAuthStore } from "@/stores/useAuthStore";

/**
 * Protegge le rotte con `meta.requiresAdmin === true` attendendo `waitUntilReady()`.
 * Se l'utente è già admin e visita `/admin/login`, reindirizza a `/admin`.
 *
 * @param {RouteLocationNormalized} to - Rotta di destinazione
 * @returns {Promise<NavigationGuardReturn>}
 * @author Vasile Chifeac
 */
export async function requireAdminGuard(
  to: RouteLocationNormalized
): Promise<NavigationGuardReturn> {
  const requiresAdmin = to.matched.some(
    record => record.meta.requiresAdmin === true
  );
  const isAdminLogin = to.name === "admin-login";

  if (!requiresAdmin && !isAdminLogin) {
    return true;
  }

  const authStore = useAuthStore();
  await authStore.waitUntilReady();

  if (requiresAdmin && (!authStore.isAuthenticated || !authStore.isAdmin)) {
    return {
      name: "admin-login",
      query: { redirect: to.fullPath }
    };
  }

  if (isAdminLogin && authStore.isAuthenticated && authStore.isAdmin) {
    const redirect =
      typeof to.query.redirect === "string" &&
      to.query.redirect.startsWith("/admin")
        ? to.query.redirect
        : "/admin";
    return redirect;
  }

  return true;
}
/*end requireAdminGuard*/
