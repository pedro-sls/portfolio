"use client";

import { useEffect, useState, type RefObject } from "react";

type Options = {
  /** Depois de aparecer uma vez, continua verdadeiro. */
  once?: boolean;
  threshold?: number;
};

/** `undefined` até o navegador medir, para o HTML inicial não esconder nada. */
export function useInView(
  ref: RefObject<Element | null>,
  { once = false, threshold = 0 }: Options = {},
) {
  const [inView, setInView] = useState<boolean>();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (once && entry.isIntersecting) observer.disconnect();
      },
      { threshold },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, once, threshold]);

  return inView;
}
