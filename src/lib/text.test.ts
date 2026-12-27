import { describe, expect, it } from "vitest";
import { fillTemplate } from "./text";

describe("fillTemplate", () => {
  it("preenche marcadores repetidos, inclusive com zero", () => {
    expect(fillTemplate("{a} e {a}: {b}", { a: "x", b: 0 })).toBe("x e x: 0");
  });

  it("mantém visível o marcador sem valor", () => {
    expect(fillTemplate("{start} {constructor}", {})).toBe("{start} {constructor}");
  });
});
