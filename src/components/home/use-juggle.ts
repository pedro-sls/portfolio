"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { isResting, kickBall, restingBall, stepBall } from "@/lib/juggle";

const longestStep = 1 / 30; // segundos; evita saltos quando a aba trava

type Score = { count: number; best: number; playing: boolean };

/** Embaixadinhas: a bola é movida direto no DOM e só o placar usa estado. */
export function useJuggle(
  courtRef: RefObject<HTMLElement | null>,
  ballRef: RefObject<HTMLElement | null>,
) {
  const ball = useRef(restingBall);
  const frame = useRef(0);
  const [score, setScore] = useState<Score>({ count: 0, best: 0, playing: false });

  // Girar ou redimensionar a tela devolve a bola ao lugar: a posição antiga
  // poderia ficar fora do campo.
  useEffect(() => {
    const court = courtRef.current;
    if (!court) return;

    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame.current);
      ball.current = restingBall;
      if (ballRef.current) ballRef.current.style.transform = "";
      setScore((current) => ({ ...current, playing: false }));
    });
    observer.observe(court);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [courtRef, ballRef]);

  const launch = useCallback(
    (offset: number) => {
      const court = courtRef.current;
      const element = ballRef.current;
      if (!court || !element) return;

      const size = element.offsetWidth;
      const limits = {
        left: element.offsetLeft,
        right: court.clientWidth - element.offsetLeft - size,
        top: court.clientHeight - size,
      };
      let last = performance.now();

      function draw(now: number) {
        const seconds = Math.min(longestStep, Math.max(0, (now - last) / 1000));
        last = now;
        const step = stepBall(ball.current, seconds, limits);
        ball.current = step.ball;

        const { x, height } = step.ball;
        element!.style.transform = `translate(${x}px, ${-height}px) rotate(${(2 * x) / size}rad)`;

        if (step.landed) {
          setScore((current) => (current.playing ? { ...current, playing: false } : current));
        }
        frame.current = isResting(step.ball) ? 0 : requestAnimationFrame(draw);
      }

      ball.current = kickBall(ball.current, offset);
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(draw);
    },
    [courtRef, ballRef],
  );

  const kick = useCallback(
    (offset: number) => {
      launch(offset);
      setScore(({ count, best, playing }) => {
        const next = playing ? count + 1 : 1;
        return { count: next, best: Math.max(best, next), playing: true };
      });
    },
    [launch],
  );

  return { score, launch, kick };
}
