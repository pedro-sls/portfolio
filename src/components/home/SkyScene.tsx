import type { CSSProperties } from "react";
import { dayMoments, type CelestialBody, type DayMoment } from "@/lib/day";
import { Cliff } from "./Cliff";
import styles from "./SkyScene.module.css";
import { Waves } from "./Waves";

const stars = [
  [8, 12], [19, 6], [31, 18], [44, 8], [52, 27], [61, 11],
  [68, 33], [74, 5], [83, 22], [91, 14], [96, 37], [39, 34],
];

type SkySceneProps = { moment: DayMoment; body: CelestialBody };

export function SkyScene({ moment, body }: SkySceneProps) {
  const bodyPosition = {
    "--progress": body.progress,
    "--altitude": body.altitude,
  } as CSSProperties;

  return (
    <div className={styles.scene} aria-hidden="true">
      {/* Os quatro céus ficam empilhados para a troca ser só de opacidade. */}
      {dayMoments.map((sky) => (
        <svg
          key={sky}
          className={styles.sky}
          data-sky={sky}
          data-active={sky === moment}
          viewBox="0 0 1440 600"
          preserveAspectRatio="none"
        >
          <path d="M0 0H1440V600H0Z" />
          <path d="M0 372C240 336 420 398 720 380S1220 318 1440 352V600H0Z" />
          <path d="M0 520C300 492 520 548 820 528S1240 494 1440 516V600H0Z" />
        </svg>
      ))}

      <div className={styles.stars}>
        {stars.map(([left, top]) => (
          <span key={left} style={{ left: `${left}%`, top: `${top}%` }} />
        ))}
      </div>

      <div className={styles.clouds}>
        <span />
        <span />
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
    </div>
  );
}
