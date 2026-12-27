"use client";

import { Play } from "lucide-react";
import { useRef, useState } from "react";
import type { Copy } from "@/data/copy";
import { getCelestialBody, getDayMoment } from "@/lib/day";
import type { Locale } from "@/lib/i18n";
import { Flow } from "./Flow";
import styles from "./Hero.module.css";
import { HeroTitle } from "./HeroTitle";
import { HourControl } from "./HourControl";
import { SkyScene } from "./SkyScene";
import ui from "./ui.module.css";
import { useFlowRun } from "./use-flow-run";
import { useInView } from "./use-in-view";
import { Waves } from "./Waves";

type HeroProps = { copy: Copy["hero"]; locale: Locale; initialHour: number };

export function Hero({ copy, locale, initialHour }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  const [hour, setHour] = useState(initialHour);
  const moment = getDayMoment(hour);
  const run = useFlowRun(copy.flow, locale);
  const running = run.phase === "running";

  return (
    <header
      ref={ref}
      className={styles.hero}
      data-moment={moment}
      data-inview={inView}
    >
      <div className={styles.intro}>
        <SkyScene moment={moment} body={getCelestialBody(hour)} />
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
          onChange={setHour}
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
        <Flow copy={copy.flow} run={run} />
      </div>
    </header>
  );
}
