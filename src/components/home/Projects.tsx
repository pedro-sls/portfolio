import type { ReactNode } from "react";
import type { Copy } from "@/data/copy";
import { projectIds, projectLinks, type ProjectId } from "@/data/portfolio";
import type { Locale } from "@/lib/i18n";
import { fillTemplate } from "@/lib/text";
import { AtlasDemo } from "./AtlasDemo";
import styles from "./Projects.module.css";
import { SaldoDemo } from "./SaldoDemo";
import { SiraDemo } from "./SiraDemo";
import { Thread } from "./Thread";
import ui from "./ui.module.css";

// Cada projeto tem seu campo de cor; o fio alterna de lado entre eles.
const threads = {
  meusaldo: { from: 60, to: 2.5, color: "sun" },
  "data-atlas": { from: 2.5, to: 97.5, color: "cliff" },
  sira: { from: 97.5, to: 2.5, color: "sun" },
} as const;

type ProjectsProps = { copy: Copy["projects"]; locale: Locale };

export function Projects({ copy, locale }: ProjectsProps) {
  const demos: Record<ProjectId, ReactNode> = {
    meusaldo: <SaldoDemo copy={copy.saldo} locale={locale} />,
    "data-atlas": <AtlasDemo copy={copy.atlas} />,
    sira: <SiraDemo copy={copy.sira} />,
  };

  return (
    <section id="projects">
      <h2 className="sr-only">{copy.heading}</h2>

      {projectIds.map((id) => {
        const story = copy.stories[id];
        const links = projectLinks[id];

        return (
          <article
            key={id}
            className={`${ui.section} ${styles.project}`}
            data-project={id}
          >
            <Thread {...threads[id]} />
            <div className={ui.content}>
              <p className={styles.name}>{story.name}</p>
              <h3 className={styles.question}>{story.question}</h3>

              <div className={styles.body}>
                <div className={styles.demoColumn}>
                  {demos[id]}
                  <p className={styles.note}>{story.note}</p>
                </div>

                <div>
                  <p>{story.text}</p>
                  <dl className={styles.facts}>
                    <dt>{copy.part}</dt>
                    <dd>{story.part}</dd>
                    <dt>{copy.result}</dt>
                    <dd>{story.proof}</dd>
                  </dl>
                  <div className={ui.links}>
                    <a className={ui.button} href={links.demo} target="_blank" rel="noreferrer">
                      {fillTemplate(copy.open, { name: story.name })}
                    </a>
                    <a className={ui.link} href={links.code} target="_blank" rel="noreferrer">
                      {copy.code}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}

      <article className={`${ui.section} ${styles.brief}`}>
        <Thread from={2.5} to={2.5} color="cliff" />
        <div className={`${ui.content} ${styles.briefGrid}`}>
          <div>
            <p className={styles.name}>{copy.bvapp.name}</p>
            <h3 className={styles.briefTitle}>{copy.bvapp.title}</h3>
          </div>
          <div>
            <p>{copy.bvapp.text}</p>
            <p className={styles.note}>{copy.bvapp.tools}</p>
          </div>
        </div>
      </article>
    </section>
  );
}
