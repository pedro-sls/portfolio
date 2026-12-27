"use client";

import { useEffect, type RefObject } from "react";
import { prefersReducedMotion } from "./motion";

// Altura da janela em que a ponta do fio acompanha a leitura.
const readingLine = 0.66;
const searchSteps = 12;

function getPathX(path: SVGPathElement, targetY: number) {
  let low = 0;
  let high = path.getTotalLength();

  // O caminho só desce, então a busca binária pela altura é suficiente.
  for (let step = 0; step < searchSteps; step += 1) {
    const middle = (low + high) / 2;
    if (path.getPointAtLength(middle).y < targetY) low = middle;
    else high = middle;
  }

  return path.getPointAtLength(low).x;
}

/**
 * Publica a ponta do fio em variáveis CSS conforme a rolagem. Sem JavaScript
 * ou com movimento reduzido, o fio aparece inteiro e sem pacote.
 */
export function useThreadTip(
  trackRef: RefObject<HTMLDivElement | null>,
  jointRef: RefObject<SVGPathElement | null>,
  endX: number,
) {
  useEffect(() => {
    const track = trackRef.current;
    const joint = jointRef.current;
    const jointBox = joint?.ownerSVGElement;
    if (!track || !joint || !jointBox || prefersReducedMotion()) return;

    let frame = 0;

    function update() {
      frame = 0;
      if (!track || !joint || !jointBox) return;

      const { top, height } = track.getBoundingClientRect();
      const page = document.documentElement;
      const atEnd = window.scrollY + window.innerHeight >= page.scrollHeight - 2;
      const line = window.innerHeight * (atEnd ? 1 : readingLine);
      const tip = Math.min(height, Math.max(0, line - top));
      const jointHeight = jointBox.clientHeight;
      const x =
        tip < jointHeight ? getPathX(joint, (tip / jointHeight) * 100) : endX;

      track.style.setProperty("--tip", `${tip}px`);
      track.style.setProperty("--tip-x", `${x}%`);
      track.dataset.drawing = String(tip > 0 && tip < height);
    }

    function schedule() {
      frame ||= requestAnimationFrame(update);
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    const resize = new ResizeObserver(schedule);
    resize.observe(track);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      resize.disconnect();
    };
  }, [trackRef, jointRef, endX]);
}
