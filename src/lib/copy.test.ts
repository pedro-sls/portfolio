import { describe, expect, it } from "vitest";
import { getCopy } from "@/data/copy";
import { atlasStageRoles } from "@/data/portfolio";

/** Cada texto vira um caminho, com os marcadores que ele espera. */
function describeTexts(value: unknown, path = "copy"): string[] {
  if (typeof value === "string") {
    const markers = (value.match(/\{\w+\}/g) ?? []).sort().join("");
    return [`${path} ${markers}`];
  }

  return Object.entries(value as object).flatMap(([key, child]) =>
    describeTexts(child, `${path}.${key}`),
  );
}

function listTexts(value: unknown): string[] {
  return typeof value === "string"
    ? [value]
    : Object.values(value as object).flatMap(listTexts);
}

describe("paridade dos textos", () => {
  it("tem as mesmas chaves, listas do mesmo tamanho e os mesmos marcadores", () => {
    expect(describeTexts(getCopy("en")).sort()).toEqual(describeTexts(getCopy("pt")).sort());
  });

  it.each(["pt", "en"] as const)("tem cargos para cada etapa do Data Atlas em %s", (locale) => {
    expect(getCopy(locale).projects.atlas.stages).toHaveLength(atlasStageRoles.length);
  });

  it.each(["pt", "en"] as const)("não deixa texto vazio em %s", (locale) => {
    expect(listTexts(getCopy(locale)).filter((text) => !text.trim())).toEqual([]);
  });
});
