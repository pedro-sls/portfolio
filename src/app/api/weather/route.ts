import { getCurrentWeather } from "@/lib/open-meteo";
import { readVisitorPlace } from "@/lib/visitor";
import { isNearJoaoPessoa, joaoPessoa, type WeatherReport } from "@/lib/weather";

export async function GET(request: Request) {
  const place = readVisitorPlace(request.headers);
  const nearby = place !== null && isNearJoaoPessoa(place);

  const [local, elsewhere] = await Promise.all([
    getCurrentWeather(joaoPessoa),
    place && !nearby ? getCurrentWeather(place) : null,
  ]);
  const weather = nearby ? local : elsewhere;

  const report: WeatherReport = {
    local,
    visitor: place && weather ? { city: place.city, weather, nearby } : null,
  };

  // A resposta depende de quem visita, então nenhum cache pode dividi-la.
  return Response.json(report, { headers: { "Cache-Control": "private, no-store" } });
}
