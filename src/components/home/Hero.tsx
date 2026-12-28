"use client";

import { Play } from "lucide-react";
import { useRef, useState } from "react";
import type { Copy } from "@/data/copy";
import { getCelestialBody, getClockHour, getDayMoment, getLocalHour } from "@/lib/day";
import type { Locale } from "@/lib/i18n";
import { fillTemplate } from "@/lib/text";
import { Flow } from "./Flow";
import styles from "./Hero.module.css";
import { HeroTitle } from "./HeroTitle";
import { HourControl } from "./HourControl";
import { SkyScene } from "./SkyScene";
import ui from "./ui.module.css";
import { useFlowRun } from "./use-flow-run";
import { useInView } from "./use-in-view";
import { useWeather } from "./use-weather";
import { Waves } from "./Waves";

type HeroProps = { copy: Copy["hero"]; locale: Locale; initialHour: number };

export function Hero({ copy, locale, initialHour }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  const [hour, setHour] = useState(initialHour);
  const moment = getDayMoment(hour);
  const { local, visitor } = useWeather();
  const [awaySky, setAwaySky] = useState(false);
  const away = awaySky ? visitor : null;
  const weather = away ? away.weather : local;
  const run = useFlowRun(copy.flow, locale);
  const running = run.phase === "running";

  // Quem está em João Pessoa já vê o próprio céu.
  const canSwapSky = visitor !== null && !visitor.nearby;
  const swapSky = () => {
    setAwaySky(!awaySky);
    setHour(awaySky ? getLocalHour() : getClockHour(new Date()));
  };

  const visit =
    run.visit && visitor
      ? fillTemplate(copy.weather.visit, {
          visit: run.visit,
          weather: copy.weather.kinds[visitor.weather],
          city: visitor.city,
        })
      : run.visit;

  return (
    <header
      ref={ref}
      className={styles.hero}
      data-moment={moment}
      data-weather={weather ?? undefined}
      data-inview={inView}
    >
      <div className={styles.intro}>
        <SkyScene moment={moment} body={getCelestialBody(hour)} weather={weather} />
        <div className={styles.copy}>
          <HeroTitle text={copy.title} />
          <p className={styles.text}>{copy.text}</p>
          <div className={styles.actions}>
            <button
              type="button"
              className={ui.button}
              // `disabled` tiraria o foco de quem acabou de acionar o botão.
              aria-disabled={running}
              onClick={running ? undefined : run.start}
            >
              <Play size={18} aria-hidden="true" />
              {running ? copy.running : copy.run}
            </button>
            <span>{copy.dragHint}</span>
          </div>
        </div>
        <HourControl
          copy={copy.hour}
          hour={hour}
          moment={moment}
          weatherCopy={copy.weather}
          weather={weather}
          city={away?.city}
          onChange={setHour}
          onSwapSky={canSwapSky ? swapSky : undefined}
        />
      </div>

      <div className={styles.flow}>
        <div className={styles.depth}>
          <span className={styles.swell}>
            <Waves className={styles.crest} />
          </span>
          <span className={styles.deep}>
            <Waves className={styles.crest} />
          </span>
        </div>
        <Flow copy={copy.flow} run={run} visit={visit} />
      </div>
    </header>
  );
}
