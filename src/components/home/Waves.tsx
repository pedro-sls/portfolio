"use client";

import { useRef } from "react";
import { useInView } from "./use-in-view";
import styles from "./Waves.module.css";

// Uma crista a cada 150 unidades: deslocar metade do desenho repete sem emenda.
const crest = `M0 14Q37.5 0 75 14${"t75 0".repeat(31)}V40H0Z`;

export function Waves({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);

  return (
    <span
      ref={ref}
      className={`${styles.waves} ${className ?? ""}`}
      data-inview={inView}
      aria-hidden="true"
    >
      <svg viewBox="0 0 2400 40" preserveAspectRatio="none">
        <path d={crest} />
      </svg>
    </span>
  );
}
