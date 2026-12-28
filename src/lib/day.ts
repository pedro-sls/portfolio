export const dayMoments = ["dawn", "day", "dusk", "night"] as const;
export type DayMoment = (typeof dayMoments)[number];

export type CelestialBody = {
  kind: "sun" | "moon";
  progress: number; // 0 ao nascer, 1 ao se pôr
  altitude: number; // 0 no horizonte, 1 no ponto mais alto
};

const dawnStart = 5;
const dayStart = 7;
const duskStart = 16;
const nightStart = 18;

const sunHours = nightStart - dawnStart;
const moonHours = 24 - sunHours;

/** Fuso de João Pessoa. */
export const localTimeZone = "America/Fortaleza";

const localClock = new Intl.DateTimeFormat("en-US", {
  timeZone: localTimeZone,
  hour: "numeric",
  minute: "numeric",
  hourCycle: "h23",
});

/** Hora decimal em America/Fortaleza, de 0 até menos de 24. */
export function getLocalHour(now: Date = new Date()): number {
  const parts = localClock.formatToParts(now);
  const read = (type: "hour" | "minute") =>
    Number(parts.find((part) => part.type === type)?.value);

  return read("hour") + read("minute") / 60;
}

/** Hora decimal do relógio de quem visita, de 0 até menos de 24. */
export function getClockHour(now: Date): number {
  return now.getHours() + now.getMinutes() / 60;
}

export function getDayMoment(hour: number): DayMoment {
  if (hour < dawnStart || hour >= nightStart) return "night";
  if (hour < dayStart) return "dawn";
  if (hour < duskStart) return "day";
  return "dusk";
}

export function getCelestialBody(hour: number): CelestialBody {
  const isSun = hour >= dawnStart && hour < nightStart;
  const progress = isSun
    ? (hour - dawnStart) / sunHours
    : ((hour - nightStart + 24) % 24) / moonHours;

  return {
    kind: isSun ? "sun" : "moon",
    progress,
    altitude: Math.sin(Math.PI * progress),
  };
}
