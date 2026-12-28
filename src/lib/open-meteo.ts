import { getWeatherFromCode, type Coordinates, type Weather } from "@/lib/weather";

const forecastUrl = "https://api.open-meteo.com/v1/forecast";
const cacheSeconds = 900; // o serviço atualiza o tempo atual a cada 15 minutos
const timeoutMs = 3000;

function readCode(payload: unknown): number {
  const current = (payload as { current?: { weather_code?: unknown } } | null)?.current;
  return typeof current?.weather_code === "number" ? current.weather_code : Number.NaN;
}

export async function getCurrentWeather({
  latitude,
  longitude,
}: Coordinates): Promise<Weather | null> {
  try {
    const response = await fetch(
      `${forecastUrl}?latitude=${latitude}&longitude=${longitude}&current=weather_code`,
      {
        next: { revalidate: cacheSeconds },
        signal: AbortSignal.timeout(timeoutMs),
      },
    );
    if (!response.ok) throw new Error(`Open-Meteo request failed: ${response.status}`);

    return getWeatherFromCode(readCode(await response.json()));
  } catch (error) {
    // O clima é opcional: sem resposta confiável, a cena fica como estava.
    console.warn("Could not read the weather from Open-Meteo.", error);
    return null;
  }
}
