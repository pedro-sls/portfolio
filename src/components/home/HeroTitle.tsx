"use client";

import { useRef } from "react";
import styles from "./HeroTitle.module.css";
import { useLetterWave } from "./use-letter-wave";

/**
 * Cada palavra reserva a largura de repouso, então as letras mudam de largura
 * entre si sem quebrar linhas de outro jeito nem empurrar a página.
 */
export function HeroTitle({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useLetterWave(ref);

  return (
    <h1 ref={ref} className={styles.title}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, wordIndex) => (
          <span key={`${word}-${wordIndex}`}>
            <span className={styles.word}>
              <span className={styles.ghost}>{word}</span>
              <span className={styles.letters} data-word>
                {Array.from(word, (letter, index) => (
                  <span key={index} data-letter>
                    {letter}
                  </span>
                ))}
              </span>
            </span>{" "}
          </span>
        ))}
      </span>
    </h1>
  );
}
