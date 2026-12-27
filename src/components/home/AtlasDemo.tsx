"use client";

import { useState, type CSSProperties } from "react";
import type { Copy } from "@/data/copy";
import { atlasStageRoles, getAtlasRoleUrl } from "@/data/portfolio";
import styles from "./AtlasDemo.module.css";
import frame from "./demo.module.css";
import { useDemoIntro } from "./use-demo-intro";

export function AtlasDemo({ copy }: { copy: Copy["projects"]["atlas"] }) {
  const [active, setActive] = useState(0);
  // Percorre o caminho e termina de volta na primeira etapa.
  const { ref, playing } = useDemoIntro(
    copy.stages.map((_, index) => () => setActive((index + 1) % copy.stages.length)),
    1100,
  );
  const travelled = active / (copy.stages.length - 1);

  return (
    <div ref={ref} className={`${frame.demo} ${styles.atlas}`}>
      <div
        className={styles.path}
        role="group"
        aria-label={copy.path}
        style={{ "--travelled": travelled } as CSSProperties}
      >
        {copy.stages.map(({ name }, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={index === active}
            data-passed={index <= active}
            onClick={() => setActive(index)}
          >
            <span className={styles.dot}>{index + 1}</span>
            {name}
          </button>
        ))}
      </div>

      <div className={styles.panel} aria-live={playing ? "off" : "polite"}>
        <p>{copy.stages[active].text}</p>
        <ul>
          {atlasStageRoles[active].map((role) => (
            <li key={role}>
              <a href={getAtlasRoleUrl(role)} target="_blank" rel="noreferrer">
                {copy.roles[role]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
