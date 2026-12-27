import { describe, expect, it } from "vitest";
import { formatDayMonth, formatMoney } from "./format";

const plainSpaces = (value: string) => value.replace(/\s/g, " ");

describe("formatMoney", () => {
  it("usa reais nos dois idiomas, sem centavos por padrão", () => {
    expect(plainSpaces(formatMoney(1234.56, "pt"))).toBe("R$ 1.235");
    expect(formatMoney(1234.56, "en")).toBe("R$1,235");
  });

  it("mostra as casas pedidas", () => {
    expect(plainSpaces(formatMoney(63.333, "pt", 2))).toBe("R$ 63,33");
  });
});

describe("formatDayMonth", () => {
  it("usa o dia de Fortaleza, não o do UTC", () => {
    expect(formatDayMonth("2026-03-01T02:00:00Z", "pt")).toBe("28 de fevereiro");
    expect(formatDayMonth("2026-03-01T02:00:00Z", "en")).toBe("February 28");
  });
});
