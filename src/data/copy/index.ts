import type { Locale } from "@/lib/i18n";
import { en } from "./en";
import { pt, type Copy } from "./pt";

export type { Copy };

export function getCopy(locale: Locale): Copy {
  return locale === "pt" ? pt : en;
}
