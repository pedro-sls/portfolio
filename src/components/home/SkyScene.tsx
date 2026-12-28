import type { CSSProperties } from "react";
import { dayMoments, type CelestialBody, type DayMoment } from "@/lib/day";
import { isOvercast, type Weather } from "@/lib/weather";
import { Cliff } from "./Cliff";
import styles from "./SkyScene.module.css";
import { Waves } from "./Waves";

const stars = [
  [8, 12], [19, 6], [31, 18], [44, 8], [52, 27], [61, 11],
  [68, 33], [74, 5], [83, 22], [91, 14], [96, 37], [39, 34],
];

type SkySceneProps = {
  moment: DayMoment;
  body: CelestialBody;
  weather: Weather | null;
};

export function SkyScene({ moment, body, weather }: SkySceneProps) {
  const overcast = isOvercast(weather);
  const bodyPosition = {
    "--progress": body.progress,
    "--altitude": body.altitude,
  } as CSSProperties;

  return (
    <div className={styles.scene} data-overcast={overcast} aria-hidden="true">
      {/* Os céus, abertos e fechados, ficam empilhados: a troca é só de opacidade. */}
      {[false, true].flatMap((gray) =>
        dayMoments.map((sky) => (
          <svg
            key={`${sky}-${gray}`}
            className={styles.sky}
            data-sky={sky}
            data-gray={gray}
            data-active={sky === moment && gray === overcast}
            viewBox="0 0 1440 600"
            preserveAspectRatio="none"
          >
            <path d="M0 0H1440V600H0Z" />
            <path d="M0 372C240 336 420 398 720 380S1220 318 1440 352V600H0Z" />
            <path d="M0 520C300 492 520 548 820 528S1240 494 1440 516V600H0Z" />
          </svg>
        )),
      )}

      <div className={styles.stars}>
        {stars.map(([left, top]) => (
          <span key={left} style={{ left: `${left}%`, top: `${top}%` }} />
        ))}
      </div>

      <div className={styles.orbit}>
        <svg
          key={body.kind}
          className={styles.body}
          data-kind={body.kind}
          style={bodyPosition}
          viewBox="0 0 100 100"
        >
          {body.kind === "sun" ? (
            <circle cx="50" cy="50" r="50" />
          ) : (
            <path d="M62 3A48 48 0 1 0 97 66 40 40 0 0 1 62 3Z" />
          )}
        </svg>
      </div>

      <div className={styles.clouds}>
        <span />
        <span />
        {overcast ? (
          <>
            <span />
            <span />
            <span />
          </>
        ) : null}
      </div>

      {weather === "storm" ? (
        <svg className={styles.bolt} viewBox="0 0 60 120">
          <path d="M34 0 4 66H26L14 120 56 46H32L48 0Z" />
        </svg>
      ) : null}

      <div className={styles.sea}>
        <Waves className={styles.far} />
        <Waves className={styles.middle} />
        <svg className={styles.jangada} viewBox="0 0 80 70">
          <path className={styles.sail} d="M38 2C62 18 68 40 62 54L38 52Z" />
          <path className={styles.stripe} d="M38 24C52 28 62 34 65 40L38 38Z" />
          <path className={styles.mast} d="M38 2V60" />
          <path className={styles.raft} d="M4 56H76L66 66H14Z" />
        </svg>
        <Waves className={styles.near} />
      </div>

      <Cliff />

      {weather === "fog" ? (
        <div className={styles.fog}>
          <span />
          <span />
          <span />
        </div>
      ) : null}
      {weather === "rain" || weather === "storm" ? <div className={styles.rain} /> : null}
      {weather === "snow" ? <div className={styles.snow} /> : null}
    </div>
  );
}
