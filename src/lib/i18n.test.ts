import { describe, expect, it } from "vitest";
import { getHtmlLang, parsePreferredLocale } from "./i18n";

describe("parsePreferredLocale", () => {
  it.each(["pt-BR,pt;q=0.9,en;q=0.8", "pt", " PT-pt ;q=1"])("lê %j como português", (header) => {
    expect(parsePreferredLocale(header)).toBe("pt");
  });

  it.each([null, "", "*", "en-US,pt-BR;q=0.9", "es-ES"])("usa inglês para %j", (header) => {
    expect(parsePreferredLocale(header)).toBe("en");
  });

  it("define o atributo lang da página", () => {
    expect(getHtmlLang("pt")).toBe("pt-BR");
    expect(getHtmlLang("en")).toBe("en");
  });
});
