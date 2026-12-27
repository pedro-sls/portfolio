"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

const clicksToOpen = 10;
const resetDelay = 2500;

type SecretAvatarProps = {
  alt: string;
  src: string;
};

/** Cliques seguidos abrem o painel; uma pausa zera a contagem. */
export function SecretAvatar({ alt, src }: SecretAvatarProps) {
  const router = useRouter();
  const clickCount = useRef(0);
  const resetTimer = useRef(0);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  function handleClick() {
    window.clearTimeout(resetTimer.current);
    clickCount.current += 1;

    if (clickCount.current >= clicksToOpen) {
      clickCount.current = 0;
      router.push("/vault");
      return;
    }

    resetTimer.current = window.setTimeout(() => {
      clickCount.current = 0;
    }, resetDelay);
  }

  return (
    <button
      type="button"
      aria-label={alt}
      onClick={handleClick}
      className="relative block aspect-square w-[min(20rem,calc(100vw-4rem))] overflow-hidden rounded-full border-4 border-(--sun) bg-(--sea) transition sm:w-80"
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="320px"
        className="object-cover"
      />
    </button>
  );
}
