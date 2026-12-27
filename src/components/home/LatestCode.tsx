import type { Copy } from "@/data/copy";
import { profile } from "@/data/profile";
import { formatDayMonth } from "@/lib/format";
import { getLastPush } from "@/lib/github";
import type { Locale } from "@/lib/i18n";
import { fillTemplate } from "@/lib/text";
import styles from "./Contact.module.css";
import ui from "./ui.module.css";

const githubUsername = new URL(profile.links.github).pathname.slice(1);

type LatestCodeProps = { copy: Copy["contact"]; locale: Locale };

/** Busca o próprio dado, para a página não esperar o GitHub. */
export async function LatestCode({ copy, locale }: LatestCodeProps) {
  const lastPush = await getLastPush(githubUsername);
  if (!lastPush) return null;

  return (
    <p className={styles.push}>
      {fillTemplate(copy.lastPush, {
        date: formatDayMonth(lastPush.pushedAt, locale),
      })}{" "}
      <a className={ui.link} href={lastPush.url} target="_blank" rel="noreferrer">
        {lastPush.name}
      </a>
      .
    </p>
  );
}
