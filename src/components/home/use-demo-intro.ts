"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { prefersReducedMotion } from "./motion";

const stopEvents = ["pointerdown", "keydown", "focusin"] as const;

/**
 * Executa os passos uma vez quando a demonstração entra na tela e desiste
 * na primeira interação do visitante.
 */
export function useDemoIntro(steps: readonly (() => void)[], interval: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const runStep = useEffectEvent((index: number) => steps[index]());
  const stepCount = steps.length;

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;

    let timers: number[] = [];

    function stop() {
      timers.forEach(window.clearTimeout);
      observer.disconnect();
      stopEvents.forEach((name) => element?.removeEventListener(name, stop));
      setPlaying(false);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setPlaying(true);
        timers = Array.from({ length: stepCount }, (_, index) =>
          window.setTimeout(() => {
            runStep(index);
            if (index === stepCount - 1) stop();
          }, interval * (index + 1)),
        );
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    stopEvents.forEach((name) => element.addEventListener(name, stop));

    return stop;
  }, [interval, stepCount]);

  return { ref, playing };
}
