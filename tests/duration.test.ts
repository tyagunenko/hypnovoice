import { describe, expect, it } from "vitest";

import { formatDuration } from "@/utils/duration";

describe("formatDuration", () => {
  it("formats milliseconds as m:ss", () => {
    expect(formatDuration(185000)).toBe("3:05");
  });

  it("does not return negative durations", () => {
    expect(formatDuration(-1000)).toBe("0:00");
  });
});
