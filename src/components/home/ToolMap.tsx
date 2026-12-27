"use client";

import { useRef, useState, type CSSProperties } from "react";
import type { Copy } from "@/data/copy";
import { toolAreas, toolSourceIds, type ToolSourceId } from "@/data/portfolio";
import { Thread } from "./Thread";
import styles from "./ToolMap.module.css";
import ui from "./ui.module.css";
import { useInView } from "./use-in-view";

/** As ferramentas sobem como numa onda, ao aparecer e ao serem destacadas. */
export function ToolMap({ copy }: { copy: Copy["tools"] }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, threshold: 0.2 });
  const [source, setSource] = useState<ToolSourceId | null>(null);

  return (
    <section ref={ref} className={`${ui.section} ${styles.tools}`} data-seen={seen}>
      <Thread from={97.5} to={2.5} color="cliff" />
      <div className={ui.content}>
        <h2 className={ui.heading}>{copy.heading}</h2>

        <div className={styles.filter} role="group" aria-label={copy.filterLabel}>
          <span>{copy.filterPrompt}</span>
          {toolSourceIds.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={source === id}
              onClick={() => setSource(source === id ? null : id)}
            >
              {copy.sources[id]}
            </button>
          ))}
        </div>

        <dl>
          {toolAreas.map(({ id, tools }) => (
            <div key={id} className={styles.area}>
              <dt>{copy.areas[id]}</dt>
              <dd>
                {tools.map((tool, index) => {
                  const name = "name" in tool ? tool.name : copy.names[tool.key];
                  return (
                    <span
                      key={name}
                      style={{ "--order": index } as CSSProperties}
                      data-lit={source ? Boolean(tool.in?.includes(source)) : undefined}
                    >
                      {name}
                    </span>
                  );
                })}
              </dd>
            </div>
          ))}
          <div className={styles.area}>
            <dt>{copy.learningTitle}</dt>
            <dd className={styles.learning}>{copy.learning}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
