"use client";

import { useRef } from "react";
import { SecretAvatar } from "@/components/SecretAvatar";
import type { Copy } from "@/data/copy";
import { profile } from "@/data/profile";
import styles from "./About.module.css";
import { BeachBall } from "./BeachBall";
import { Thread } from "./Thread";
import ui from "./ui.module.css";
import { useInView } from "./use-in-view";
import { Waves } from "./Waves";

export function About({ copy }: { copy: Copy["about"] }) {
  const photoRef = useRef<HTMLDivElement>(null);
  const seen = useInView(photoRef, { once: true, threshold: 0.5 });

  return (
    <section id="about" className={`${ui.section} ${styles.about}`}>
      <div className={styles.grid}>
        <div className={ui.content}>
          <h2 className={ui.heading}>{copy.heading}</h2>
          <div className={styles.text}>
            {copy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        {/* A foto nasce do mar, como o sol. */}
        <div ref={photoRef} className={styles.photo} data-seen={seen}>
          <div className={styles.rise}>
            <SecretAvatar src={profile.avatarUrl} alt={copy.avatarAlt} />
          </div>
        </div>
      </div>
      <div className={styles.beach} aria-hidden="true">
        <Waves className={styles.crest} />
        <Waves className={styles.foam} />
        <span className={styles.sand} />
      </div>
      <Thread from={2.5} to={97.5} color="cliff" />
      <BeachBall copy={copy.ball} />
    </section>
  );
}
