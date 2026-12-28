// ============================================================================
// Atelier Cinzia Bertolucci — Configurazione Vitest (Unit Tests)
// @author Vasile Chifeac
// ============================================================================

import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      src: fileURLToPath(new URL("./src", import.meta.url))
    }
  },
  test: {
    environment: "happy-dom",
    globals: false,
    include: ["test/unit/**/*.test.ts"]
  }
});
/*end vitest.config.ts*/
