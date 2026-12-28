import { describe, expect, it } from "vitest";
import { getWeatherFromCode, isNearJoaoPessoa, isOvercast } from "./weather";

describe("getWeatherFromCode", () => {
  it.each([
    [0, "clear"],
    [1, "clear"],
    [2, "partly"],
    [3, "cloudy"],
    [45, "fog"],
    [51, "rain"],
    [67, "rain"],
    [71, "snow"],
    [77, "snow"],
    [80, "rain"],
    [82, "rain"],
    [86, "snow"],
    [95, "storm"],
    [99, "storm"],
  ])("lê o código %i como %s", (code, weather) => {
    expect(getWeatherFromCode(code)).toBe(weather);
  });

  it("não inventa tempo para código desconhecido", () => {
    expect(getWeatherFromCode(42)).toBeNull();
    expect(getWeatherFromCode(Number.NaN)).toBeNull();
  });
});

describe("isOvercast", () => {
  it("mantém o céu aberto sem dado, limpo ou com poucas nuvens", () => {
    expect([null, "clear", "partly"].map((w) => isOvercast(w as never))).toEqual([false, false, false]);
    expect(isOvercast("rain")).toBe(true);
  });
});

describe("isNearJoaoPessoa", () => {
  it("inclui a região metropolitana e exclui Recife", () => {
    expect(isNearJoaoPessoa({ latitude: -6.98, longitude: -34.83 })).toBe(true);
    expect(isNearJoaoPessoa({ latitude: -8.05, longitude: -34.9 })).toBe(false);
  });
});
