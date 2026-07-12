import { describe, expect, it } from "vitest";

import type { ScriptRepository } from "@/repositories/scriptRepository";

describe("repository contracts", () => {
  it("allows typed script repository implementations", async () => {
    const repository: ScriptRepository = {
      async list() {
        return [];
      }
    };

    await expect(repository.list()).resolves.toEqual([]);
  });
});
