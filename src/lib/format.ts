import { localTimeZone } from "@/lib/day";
import { languageTags, type Locale } from "@/lib/i18n";

export function formatMoney(
  value: number,
  locale: Locale,
  fractionDigits = 0,
): string {
  return new Intl.NumberFormat(languageTags[locale], {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

/** Dia e mês por extenso, em America/Fortaleza. */
export function formatDayMonth(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(languageTags[locale], {
    day: "numeric",
    month: "long",
    timeZone: localTimeZone,
  }).format(new Date(isoDate));
}
