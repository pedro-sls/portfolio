"use client";

import { useEffect, type RefObject } from "react";
import { prefersReducedMotion } from "./motion";

const restWidth = 96;
const restWeight = 760;
const sweepDuration = 1800;
const sweepMargin = 4; // letras além de cada ponta, para a onda entrar e sair
const reach = 90; // px
const easing = 0.18; // parte da distância vencida a cada quadro
const stillness = 0.004; // diferença abaixo da qual a letra está parada
const widthGain = 70;
const weightGain = 240;

type Letter = { element: HTMLElement; x: number; y: number; force: number };

/**
 * Uma onda percorre o título ao carregar e depois segue o ponteiro. Escreve
 * direto no DOM para não renderizar o React a cada quadro.
 */
export function useLetterWave(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const title = ref.current;
    if (!title || prefersReducedMotion()) return;

    const words = Array.from(title.querySelectorAll("[data-word]"), (word) =>
      Array.from(
        word.querySelectorAll<HTMLElement>("[data-letter]"),
        (element): Letter => ({ element, x: 0, y: 0, force: 0 }),
      ),
    );
    const letters = words.flat();
    let pointer: { x: number; y: number } | null = null;
    let started: number | null = null;
    let frame = 0;

    function measure() {
      const origin = title!.getBoundingClientRect();
      for (const letter of letters) {
        const box = letter.element.getBoundingClientRect();
        letter.x = box.x - origin.x + box.width / 2;
        letter.y = box.y - origin.y + box.height / 2;
      }
    }

    function targetOf(letter: Letter, index: number, elapsed: number) {
      if (elapsed < sweepDuration) {
        const head = (elapsed / sweepDuration) * (letters.length + 2 * sweepMargin) - sweepMargin;
        return Math.exp(-((index - head) ** 2) / 6);
      }
      if (!pointer) return 0;
      const distance = Math.hypot(letter.x - pointer.x, letter.y - pointer.y);
      return Math.exp(-((distance / reach) ** 2));
    }

    function draw(now: number) {
      started ??= now;
      const elapsed = now - started;
      let moving = elapsed < sweepDuration;

      letters.forEach((letter, index) => {
        const delta = targetOf(letter, index, elapsed) - letter.force;
        letter.force += delta * easing;
        if (Math.abs(delta) > stillness) moving = true;
      });

      for (const word of words) {
        const mean =
          word.reduce((sum, letter) => sum + letter.force, 0) / word.length;
        for (const { element, force } of word) {
          const width = restWidth + (force - mean) * widthGain;
          const weight = restWeight + (force - mean) * weightGain;
          element.style.fontVariationSettings = `"wdth" ${width.toFixed(1)}, "wght" ${weight.toFixed(0)}`;
        }
      }

      frame = moving ? requestAnimationFrame(draw) : 0;
    }

    function wake() {
      frame ||= requestAnimationFrame(draw);
    }

    function onMove(event: PointerEvent) {
      const origin = title!.getBoundingClientRect();
      pointer = { x: event.clientX - origin.x, y: event.clientY - origin.y };
      wake();
    }

    function onLeave() {
      pointer = null;
      wake();
    }

    const resize = new ResizeObserver(measure);
    resize.observe(title);
    title.addEventListener("pointermove", onMove);
    title.addEventListener("pointerleave", onLeave);
    wake();

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      title.removeEventListener("pointermove", onMove);
      title.removeEventListener("pointerleave", onLeave);
    };
  }, [ref]);
}
