import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getLastPush } from "./github";

const repository = {
  name: "portfolio",
  html_url: "https://github.com/pedro-sls/portfolio",
  pushed_at: "2026-03-10T15:30:00Z",
};

function stubFetch(implementation: typeof fetch) {
  const fetchMock = vi.fn(implementation);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

const respondWith = (body: string, status = 200) =>
  stubFetch(async () => new Response(body, { status }));

beforeEach(() => {
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("getLastPush", () => {
  it("devolve o último envio, com cache de 30 minutos e limite de tempo", async () => {
    const fetchMock = respondWith(JSON.stringify([repository]));

    await expect(getLastPush("pedro-sls")).resolves.toEqual({
      name: "portfolio",
      url: repository.html_url,
      pushedAt: repository.pushed_at,
    });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.github.com/users/pedro-sls/repos?sort=pushed&per_page=1");
    expect(init).toMatchObject({ next: { revalidate: 1800 } });
    expect(init?.signal).toBeInstanceOf(AbortSignal);
  });

  it.each([
    ["erro HTTP", JSON.stringify([repository]), 403],
    ["corpo que não é JSON", "<html>", 200],
    ["lista vazia", "[]", 200],
    ["objeto no lugar da lista", JSON.stringify(repository), 200],
    ["item nulo", "[null]", 200],
    ["data ausente", JSON.stringify([{ ...repository, pushed_at: null }]), 200],
    ["data inválida", JSON.stringify([{ ...repository, pushed_at: "ontem" }]), 200],
    ["link fora do GitHub", JSON.stringify([{ ...repository, html_url: "javascript:alert(1)" }]), 200],
  ])("devolve null com %s", async (_, body, status) => {
    respondWith(body, status);

    await expect(getLastPush("pedro-sls")).resolves.toBeNull();
  });

  it("devolve null quando a rede falha ou estoura o tempo", async () => {
    stubFetch(async () => {
      throw new DOMException("tempo esgotado", "TimeoutError");
    });

    await expect(getLastPush("pedro-sls")).resolves.toBeNull();
    expect(console.warn).toHaveBeenCalledOnce();
  });
});
