"use client";

import { Bot, MessageCircle, Send } from "lucide-react";
import { useRef } from "react";
import type { Copy } from "@/data/copy";
import { courseMaterialUrl } from "@/data/portfolio";
import styles from "./Course.module.css";
import { Thread } from "./Thread";
import ui from "./ui.module.css";
import { useInView } from "./use-in-view";

const blocks = [MessageCircle, Bot, Send];

export function Course({ copy }: { copy: Copy["course"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, threshold: 0.8 });

  return (
    <section id="course" className={`${ui.section} ${styles.course}`}>
      <Thread from={2.5} to={97.5} color="ink" />
      <h2 className="sr-only">{copy.heading}</h2>
      <div className={ui.content}>
        {/* Os blocos se encaixam: é o que o minicurso ensina a fazer. */}
        <div ref={ref} className={styles.blocks} data-seen={seen} aria-hidden="true">
          {blocks.map((Icon, index) => (
            <span key={index}>
              <Icon size={32} />
            </span>
          ))}
        </div>
        <div className={styles.grid}>
          <blockquote className={styles.quote}>{copy.quote}</blockquote>
          <div>
            <p className={styles.text}>{copy.text}</p>
            <a className={ui.link} href={courseMaterialUrl} target="_blank" rel="noreferrer">
              {copy.link}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
