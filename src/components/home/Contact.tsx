import { Suspense } from "react";
import type { Copy } from "@/data/copy";
import { profile } from "@/data/profile";
import type { Locale } from "@/lib/i18n";
import styles from "./Contact.module.css";
import { LatestCode } from "./LatestCode";
import { Thread } from "./Thread";
import ui from "./ui.module.css";
import { Waves } from "./Waves";

const networks = [
  { name: "LinkedIn", href: profile.links.linkedin },
  { name: "GitHub", href: profile.links.github },
  { name: "Instagram", href: profile.links.instagram },
];

type ContactProps = { copy: Copy["contact"]; locale: Locale };

export function Contact({ copy, locale }: ContactProps) {
  const mail = `mailto:${profile.email}`;

  return (
    <footer id="contact" className={`${ui.section} ${styles.contact}`}>
      <Thread from={2.5} to={97.5} color="sun" />
      <div className={ui.content}>
        <h2 className={`${ui.heading} ${styles.heading}`}>{copy.heading}</h2>
        <p className={styles.text}>
          {copy.text}{" "}
          <a className={ui.link} href={mail}>
            {profile.email}
          </a>
          .
        </p>
        <div className={ui.links}>
          <a className={ui.button} href={mail}>
            {copy.send}
          </a>
          {networks.map(({ name, href }) => (
            <a key={name} className={ui.link} href={href} target="_blank" rel="noreferrer">
              {name}
            </a>
          ))}
        </div>
        <Suspense fallback={null}>
          <LatestCode copy={copy} locale={locale} />
        </Suspense>
      </div>
      <Waves className={styles.waves} />
    </footer>
  );
}
