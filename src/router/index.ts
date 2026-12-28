// ============================================================================
// Atelier Cinzia Bertolucci — Configurazione Vue Router + Admin Guard
// @author Vasile Chifeac
// ============================================================================

import { defineRouter } from "#q-app";
import {
  createMemoryHistory,
  createRouter,
  createWebHashHistory,
  createWebHistory
} from "vue-router";
import routes from "./routes";
import { requireAdminGuard } from "./guards";

export default defineRouter(() => {
  const createHistory = import.meta.env.QUASAR_SERVER
    ? createMemoryHistory
    : import.meta.env.QUASAR_VUE_ROUTER_MODE === "history"
      ? createWebHistory
      : createWebHashHistory;

  const Router = createRouter({
    scrollBehavior(to) {
      if (to.hash) {
        return { el: to.hash, behavior: "smooth" };
      }
      return { left: 0, top: 0 };
    },
    routes,
    history: createHistory(import.meta.env.QUASAR_VUE_ROUTER_BASE)
  });

  Router.beforeEach(requireAdminGuard);

  return Router;
});
/*end router/index.ts*/
