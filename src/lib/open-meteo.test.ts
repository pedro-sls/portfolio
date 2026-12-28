import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getCurrentWeather } from "./open-meteo";

const recife = { latitude: -8.1, longitude: -34.9 };

function stubFetch(implementation: typeof fetch) {
  const fetchMock = vi.fn(implementation);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

beforeEach(() => {
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("getCurrentWeather", () => {
  it("lê o tempo atual, com cache de 15 minutos e limite de tempo", async () => {
    const fetchMock = stubFetch(async () => Response.json({ current: { weather_code: 61 } }));

    await expect(getCurrentWeather(recife)).resolves.toBe("rain");

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(
      "https://api.open-meteo.com/v1/forecast?latitude=-8.1&longitude=-34.9&current=weather_code",
    );
    expect(init).toMatchObject({ next: { revalidate: 900 } });
    expect(init?.signal).toBeInstanceOf(AbortSignal);
  });

  it.each([
    ["limite de uso", "{}", 429],
    ["corpo que não é JSON", "<html>", 200],
    ["corpo nulo", "null", 200],
    ["código ausente", '{"current":{}}', 200],
    ["código em texto", '{"current":{"weather_code":"61"}}', 200],
  ])("devolve null com %s", async (_, body, status) => {
    stubFetch(async () => new Response(body, { status }));
    await expect(getCurrentWeather(recife)).resolves.toBeNull();
  });

  it("devolve null quando a rede falha ou estoura o tempo", async () => {
    stubFetch(async () => {
      throw new DOMException("tempo esgotado", "TimeoutError");
    });
    await expect(getCurrentWeather(recife)).resolves.toBeNull();
  });
});
