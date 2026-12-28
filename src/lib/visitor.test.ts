import { describe, expect, it } from "vitest";
import { readVisitorPlace } from "./visitor";

const read = (city: string, latitude: string, longitude: string) =>
  readVisitorPlace(
    new Headers({
      "x-vercel-ip-city": city,
      "x-vercel-ip-latitude": latitude,
      "x-vercel-ip-longitude": longitude,
    }),
  );

describe("readVisitorPlace", () => {
  it("decodifica a cidade e arredonda a posição", () => {
    expect(read("S%C3%A3o%20Paulo", "-23.5475", "-46.6361")).toEqual({
      city: "São Paulo",
      latitude: -23.5,
      longitude: -46.6,
    });
  });

  it("devolve null sem os cabeçalhos, como no ambiente local", () => {
    expect(readVisitorPlace(new Headers())).toBeNull();
  });

  it.each([
    ["cidade mal codificada", "%E0%A4%A", "1", "1"],
    ["cidade longa demais", "a".repeat(61), "1", "1"],
    ["latitude fora da faixa", "Recife", "91", "1"],
    ["longitude que não é número", "Recife", "1", "abc"],
    ["latitude vazia", "Recife", "", "1"],
  ])("devolve null com %s", (_, city, latitude, longitude) => {
    expect(read(city, latitude, longitude)).toBeNull();
  });
});
