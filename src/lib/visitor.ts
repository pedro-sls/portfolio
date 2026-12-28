import type { Coordinates } from "@/lib/weather";

export type VisitorPlace = Coordinates & { city: string };

const maxCityLength = 60;

function readCoordinate(value: string | null, limit: number): number | null {
  if (!value?.trim()) return null;
  const number = Number(value);
  if (!Number.isFinite(number) || Math.abs(number) > limit) return null;
  // Uma casa decimal (cerca de 11 km) basta para o clima e não expõe o endereço.
  return Math.round(number * 10) / 10;
}

function readCity(value: string | null): string | null {
  try {
    const city = decodeURIComponent(value ?? "").trim();
    return city && city.length <= maxCityLength ? city : null;
  } catch {
    return null;
  }
}

/** Lugar aproximado, estimado pela Vercel a partir da conexão. */
export function readVisitorPlace(headers: Headers): VisitorPlace | null {
  const city = readCity(headers.get("x-vercel-ip-city"));
  const latitude = readCoordinate(headers.get("x-vercel-ip-latitude"), 90);
  const longitude = readCoordinate(headers.get("x-vercel-ip-longitude"), 180);

  if (city === null || latitude === null || longitude === null) return null;
  return { city, latitude, longitude };
}
