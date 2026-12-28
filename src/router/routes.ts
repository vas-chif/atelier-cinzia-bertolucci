// ============================================================================
// Atelier Cinzia Bertolucci — Definizione Rotte Pubbliche & Admin (Vue Router 5)
// @author Vasile Chifeac
// ============================================================================

import type { RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    component: () => import("@/layouts/PublicLayout.vue"),
    children: [
      {
        path: "",
        name: "home",
        component: () => import("@/pages/HomePage.vue")
      },
      {
        path: "collezione",
        name: "collection",
        component: () => import("@/pages/CollectionPage.vue")
      },
      {
        path: "news",
        name: "blog",
        component: () => import("@/pages/BlogPage.vue")
      },
      {
        path: "news/:slug",
        name: "blog-post",
        component: () => import("@/pages/BlogPostPage.vue")
      },
      {
        path: "privacy",
        name: "privacy",
        component: () => import("@/pages/PrivacyPage.vue")
      },
      {
        path: "cookie-policy",
        name: "cookie-policy",
        component: () => import("@/pages/CookiePolicyPage.vue")
      }
    ]
  },
  {
    path: "/admin/login",
    name: "admin-login",
    component: () => import("@/pages/AdminLoginPage.vue")
  },
  {
    path: "/admin",
    component: () => import("@/layouts/AdminLayout.vue"),
    meta: { requiresAdmin: true },
    children: [
      {
        path: "",
        name: "admin-dashboard",
        component: () => import("@/pages/admin/AdminDashboardPage.vue")
      },
      {
        path: "products",
        name: "admin-products",
        component: () => import("@/pages/admin/AdminProductsPage.vue")
      },
      {
        path: "blog",
        name: "admin-blog",
        component: () => import("@/pages/admin/AdminBlogPage.vue")
      },
      {
        path: "settings",
        name: "admin-settings",
        component: () => import("@/pages/admin/AdminSettingsPage.vue")
      },
      {
        path: "messages",
        name: "admin-messages",
        component: () => import("@/pages/admin/AdminMessagesPage.vue")
      }
    ]
  },
  {
    path: "/:catchAll(.*)*",
    name: "not-found",
    component: () => import("@/pages/[...path].vue")
  }
];

export default routes;
/*end routes.ts*/
