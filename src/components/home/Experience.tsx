"use client";

import { useRef } from "react";
import type { Copy } from "@/data/copy";
import { jobIds } from "@/data/portfolio";
import styles from "./Experience.module.css";
import { Thread } from "./Thread";
import ui from "./ui.module.css";
import { useInView } from "./use-in-view";

type Job = Copy["experience"]["jobs"][(typeof jobIds)[number]];

/** Cada experiência é uma camada da falésia que desliza até assentar. */
function Stratum({ job }: { job: Job }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, threshold: 0.25 });

  return (
    <article ref={ref} className={styles.job} data-seen={seen}>
      <span className={styles.stratum} aria-hidden="true" />
      <div className={`${ui.content} ${styles.grid}`}>
        <div>
          <h3 className={styles.company}>{job.company}</h3>
          <p>{job.role}</p>
          <p>{job.period}</p>
        </div>
        <div>
          <p className={styles.lead}>{job.text}</p>
          <ul className={styles.items}>
            {job.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function Experience({ copy }: { copy: Copy["experience"] }) {
  return (
    <section id="experience" className={`${ui.section} ${styles.experience}`}>
      <Thread from={97.5} to={2.5} color="sun" />
      <h2 className={`${ui.content} ${ui.heading}`}>{copy.heading}</h2>
      <div className={styles.cliff}>
        {jobIds.map((id) => (
          <Stratum key={id} job={copy.jobs[id]} />
        ))}
      </div>
    </section>
  );
}
