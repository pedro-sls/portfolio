import { describe, expect, it } from "vitest";
import { getCelestialBody, getClockHour, getDayMoment, getLocalHour } from "./day";

const justBefore = (hour: number) => hour - 1 / 60;

describe("getLocalHour", () => {
  it("converte para o horário de Fortaleza (UTC-3), com minutos", () => {
    expect(getLocalHour(new Date("2026-03-10T15:30:00Z"))).toBe(12.5);
  });

  it("volta para o dia anterior quando o UTC já virou", () => {
    expect(getLocalHour(new Date("2026-03-11T02:45:00Z"))).toBe(23.75);
  });

  it("devolve 0, e não 24, na meia-noite local", () => {
    expect(getLocalHour(new Date("2026-03-11T03:00:00Z"))).toBe(0);
  });
});

describe("getClockHour", () => {
  it("usa o relógio do aparelho, com minutos", () => {
    expect(getClockHour(new Date(2026, 2, 10, 15, 30))).toBe(15.5);
  });
});

describe("getDayMoment", () => {
  it.each([
    [0, "night"],
    [justBefore(5), "night"],
    [5, "dawn"],
    [justBefore(7), "dawn"],
    [7, "day"],
    [justBefore(16), "day"],
    [16, "dusk"],
    [justBefore(18), "dusk"],
    [18, "night"],
    [justBefore(24), "night"],
  ])("na hora %f é %s", (hour, moment) => {
    expect(getDayMoment(hour)).toBe(moment);
  });
});

describe("getCelestialBody", () => {
  it("nasce o sol às 5h e ele está no alto no meio do percurso", () => {
    expect(getCelestialBody(5)).toEqual({ kind: "sun", progress: 0, altitude: 0 });
    expect(getCelestialBody(11.5)).toEqual({ kind: "sun", progress: 0.5, altitude: 1 });
  });

  it("troca o sol pela lua às 18h", () => {
    expect(getCelestialBody(justBefore(18)).kind).toBe("sun");
    expect(getCelestialBody(justBefore(18)).progress).toBeCloseTo(1, 2);
    expect(getCelestialBody(18)).toEqual({ kind: "moon", progress: 0, altitude: 0 });
  });

  it("atravessa a meia-noite sem a lua voltar no céu", () => {
    const before = getCelestialBody(justBefore(24));
    const after = getCelestialBody(0);

    expect(after.kind).toBe("moon");
    expect(after.progress).toBeCloseTo(6 / 11);
    expect(after.progress).toBeGreaterThan(before.progress);
    expect(getCelestialBody(justBefore(5)).progress).toBeCloseTo(1, 2);
  });
});
