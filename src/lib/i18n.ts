export type Locale = "en" | "pt";

export const languageTags: Record<Locale, "en-US" | "pt-BR"> = {
  en: "en-US",
  pt: "pt-BR",
};

export function getHtmlLang(locale: Locale): "en" | "pt-BR" {
  return locale === "pt" ? "pt-BR" : "en";
}

/** Usa o primeiro idioma do cabeçalho Accept-Language; o padrão é inglês. */
export function parsePreferredLocale(acceptLanguage: string | null): Locale {
  const primaryLanguage = (acceptLanguage ?? "")
    .split(",")
    .map((language) => language.split(";")[0].trim().toLowerCase())
    .find(Boolean);

  return primaryLanguage?.startsWith("pt") ? "pt" : "en";
}
