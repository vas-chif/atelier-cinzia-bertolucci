// ============================================================================
// Atelier Cinzia Bertolucci — Unit Tests: Security & XSS Sanitization
// @author Vasile Chifeac
// ============================================================================

import { describe, expect, it } from "vitest";
import { escapeHTML, sanitizeContactMessage } from "@/utils/security";

describe("security utils (escapeHTML & sanitizeContactMessage)", () => {
  it("escapes HTML special characters and script tags", () => {
    const raw = `<script>alert("xss")</script> & 'quote'`;
    expect(escapeHTML(raw)).toBe(
      "&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#039;quote&#039;"
    );
  });

  it("escapes inline event handler attributes", () => {
    const raw = `<img src=x onerror="fetch('https://evil.test')">`;
    const escaped = escapeHTML(raw);
    expect(escaped).not.toContain("<img");
    expect(escaped).toContain("&lt;img");
    expect(escaped).toContain("&quot;");
  });

  it("handles empty strings safely", () => {
    expect(escapeHTML("")).toBe("");
  });

  it("whitelists allowed contact fields and escapes payload values", () => {
    const sanitized = sanitizeContactMessage({
      name: "  <b>Test User</b>  ",
      email: "user@example.com",
      message: "Info su <script>x</script>",
      productSlug: "borsa-seta-e-rugiada",
      lang: "it",
      isAdmin: "true",
      unexpected: "drop-me"
    });

    expect(sanitized.name).toBe("&lt;b&gt;Test User&lt;/b&gt;");
    expect(sanitized.email).toBe("user@example.com");
    expect(sanitized.message).toBe("Info su &lt;script&gt;x&lt;/script&gt;");
    expect(sanitized.productSlug).toBe("borsa-seta-e-rugiada");
    expect(sanitized.lang).toBe("it");
    expect(sanitized.isAdmin).toBeUndefined();
    expect(sanitized.unexpected).toBeUndefined();
  });
});
/*end security.test.ts*/
