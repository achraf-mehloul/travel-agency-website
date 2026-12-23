import { describe, expect, it } from "vitest";

import { formatDZD } from "@/lib/site";

describe("formatDZD", () => {
  it("shows prices in Algerian Dinar, never $ or €", () => {
    const price = formatDZD(185000);
    expect(price).toBe("185,000 DZD");
    expect(price).not.toMatch(/[$€]/);
  });
});
