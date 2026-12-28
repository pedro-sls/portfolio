export const weatherKinds = [
  "clear",
  "partly",
  "cloudy",
  "fog",
  "rain",
  "snow",
  "storm",
] as const;
export type Weather = (typeof weatherKinds)[number];

export type Coordinates = { latitude: number; longitude: number };

/** Resposta de /api/weather. Sem dado confiável, cada parte vem nula. */
export type WeatherReport = {
  local: Weather | null;
  visitor: { city: string; weather: Weather; nearby: boolean } | null;
};

export const joaoPessoa: Coordinates = { latitude: -7.1, longitude: -34.9 };

const nearbyDegrees = 0.3; // cerca de 30 km: a Grande João Pessoa

/** Converte o código WMO usado pelo Open-Meteo. */
export function getWeatherFromCode(code: number): Weather | null {
  if (code === 0 || code === 1) return "clear";
  if (code === 2) return "partly";
  if (code === 3) return "cloudy";
  if (code === 45 || code === 48) return "fog";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  if (code >= 95 && code <= 99) return "storm";
  return null;
}

/** Tempo que cobre o céu inteiro. */
export function isOvercast(weather: Weather | null): boolean {
  return weather !== null && weather !== "clear" && weather !== "partly";
}

export function isNearJoaoPessoa({ latitude, longitude }: Coordinates): boolean {
  return (
    Math.abs(latitude - joaoPessoa.latitude) <= nearbyDegrees &&
    Math.abs(longitude - joaoPessoa.longitude) <= nearbyDegrees
  );
}
