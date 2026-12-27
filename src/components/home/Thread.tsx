"use client";

import { useRef, type CSSProperties } from "react";
import { getThreadPath } from "@/lib/flow";
import styles from "./Thread.module.css";
import { useThreadTip } from "./use-thread-tip";

type ThreadProps = {
  /** Posições horizontais em porcentagem da seção. */
  from: number;
  to: number;
  color: "sun" | "cliff" | "ink";
};

export function Thread({ from, to, color }: ThreadProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const jointRef = useRef<SVGPathElement>(null);
  useThreadTip(trackRef, jointRef, to);

  return (
    <div
      ref={trackRef}
      className={styles.track}
      style={{ "--thread": `var(--${color})` } as CSSProperties}
      aria-hidden="true"
    >
      <div className={styles.line}>
        <svg
          className={styles.joint}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path ref={jointRef} d={getThreadPath(from, to)} />
        </svg>
        <span className={styles.rail} style={{ left: `${to}%` }} />
      </div>
      <span className={styles.packet} />
    </div>
  );
}
