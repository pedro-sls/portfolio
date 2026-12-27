"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import type { Copy } from "@/data/copy";
import { fillTemplate } from "@/lib/text";
import styles from "./BeachBall.module.css";
import { prefersReducedMotion } from "./motion";
import { useInView } from "./use-in-view";
import { useJuggle } from "./use-juggle";

export function BeachBall({ copy }: { copy: Copy["about"]["ball"] }) {
  const courtRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLButtonElement>(null);
  const { score, launch, kick } = useJuggle(courtRef, ballRef);
  const seen = useInView(ballRef, { once: true, threshold: 1 });
  const { count, best, playing } = score;

  // Um quique ao aparecer mostra que a bola é de verdade.
  useEffect(() => {
    if (seen && !prefersReducedMotion()) launch(0);
  }, [seen, launch]);

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    kick(((event.clientX - box.left) / box.width) * 2 - 1);
  }

  function getMessage() {
    if (count === 0) return copy.prompt;
    return fillTemplate(playing ? copy.playing : copy.dropped, { count, best });
  }

  return (
    <div ref={courtRef} className={styles.court}>
      <p className={styles.score} aria-live={playing ? "off" : "polite"}>
        {getMessage()}
      </p>
      <button
        ref={ballRef}
        type="button"
        className={styles.ball}
        aria-label={copy.kick}
        onPointerDown={handlePointerDown}
        // Ponteiro já chutou no toque; aqui entram só teclado e leitor de tela.
        onClick={(event) => event.detail === 0 && kick(0)}
      >
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="30" />
          <path d="M32 21 42.5 28.6 38.5 41H25.5L21.5 28.6Z" />
          <path d="M23 3.6 32 9 41 3.6ZM60.5 24 55 33 61 40ZM3.5 24 9 33 3 40ZM46 58 44 50 53 47ZM18 58 20 50 11 47Z" />
          <path d="M32 21V9M42.5 28.6 55 33M38.5 41 44 50M25.5 41 20 50M21.5 28.6 9 33" />
        </svg>
      </button>
    </div>
  );
}
