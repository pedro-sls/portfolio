"use client";

import { useEffect, useState } from "react";
import type { WeatherReport } from "@/lib/weather";

const noWeather: WeatherReport = { local: null, visitor: null };

/** Carrega depois da página, para o clima nunca atrasar a abertura. */
export function useWeather() {
  const [report, setReport] = useState(noWeather);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/weather", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : noWeather))
      .then((next: WeatherReport) => setReport(next))
      .catch(() => {
        // Sem clima, a cena continua como veio do servidor.
      });

    return () => controller.abort();
  }, []);

  return report;
}
