import { describe, expect, it } from "vitest";

import { parseScriptDraft } from "@/services/scriptParser";

describe("parseScriptDraft", () => {
  it("preserves draft text in the Phase 0 placeholder", () => {
    expect(parseScriptDraft("Breathe in.\n\nBreathe out.")).toBe("Breathe in.\n\nBreathe out.");
  });
});
