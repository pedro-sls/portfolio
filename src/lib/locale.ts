import { headers } from "next/headers";
import { parsePreferredLocale, type Locale } from "@/lib/i18n";

export async function getPreferredLocale(): Promise<Locale> {
  return parsePreferredLocale((await headers()).get("accept-language"));
}
