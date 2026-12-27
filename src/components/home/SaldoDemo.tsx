"use client";

import { useState, type CSSProperties } from "react";
import type { Copy } from "@/data/copy";
import { calculateDailyBudget, type BudgetInput } from "@/lib/budget";
import { formatMoney } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import { fillTemplate } from "@/lib/text";
import frame from "./demo.module.css";
import styles from "./SaldoDemo.module.css";
import { useDemoIntro } from "./use-demo-intro";

const controls = [
  { key: "income", min: 0, max: 6000, step: 50 },
  { key: "spent", min: 0, max: 6000, step: 50 },
  { key: "bills", min: 0, max: 3000, step: 50 },
  { key: "days", min: 1, max: 31, step: 1 },
] as const;

const initial: BudgetInput = { income: 2400, spent: 1000, bills: 640, days: 12 };

// Gasta até zerar o dia, volta, e mostra o que muda perto do fim do mês.
const intro: Partial<BudgetInput>[] = [
  { spent: 1200 },
  { spent: 1450 },
  { spent: 1650 },
  { spent: 1800 },
  { spent: 1450 },
  { spent: 1000 },
  { days: 8 },
  { days: 5 },
  { days: 9 },
  { days: 12 },
];

const shareKeys = ["spent", "bills", "free"] as const;

export function SaldoDemo({ copy, locale }: { copy: Copy["projects"]["saldo"]; locale: Locale }) {
  const [values, setValues] = useState(initial);
  const change = (patch: Partial<BudgetInput>) =>
    setValues((current) => ({ ...current, ...patch }));
  const { ref, playing } = useDemoIntro(
    intro.map((patch) => () => change(patch)),
    450,
  );
  const { free, daily, shares } = calculateDailyBudget(values);
  const left = values.days === 1 ? copy.leftOneDay : copy.leftManyDays;

  return (
    <div ref={ref} className={`${frame.demo} ${styles.saldo}`}>
      <p>{copy.perDay}</p>
      <output
        className={styles.value}
        data-empty={free === 0}
        aria-live={playing ? "off" : "polite"}
      >
        {formatMoney(daily, locale, 2)}
      </output>
      <p className={styles.summary}>
        {free === 0
          ? copy.empty
          : fillTemplate(left, { free: formatMoney(free, locale), days: values.days })}
      </p>

      <div className={styles.bar} aria-hidden="true">
        {shareKeys.map((key) => (
          <span key={key} data-share={key} style={{ "--share": `${shares[key]}%` } as CSSProperties} />
        ))}
      </div>
      <div className={styles.key} aria-hidden="true">
        {shareKeys.map((key) => (
          <span key={key} data-share={key}>
            {copy.shares[key]}
          </span>
        ))}
      </div>

      <div className={styles.controls}>
        {controls.map(({ key, ...range }) => (
          <div key={key}>
            <label htmlFor={`saldo-${key}`}>
              {copy.controls[key]}
              <span>{key === "days" ? values.days : formatMoney(values[key], locale)}</span>
            </label>
            <input
              id={`saldo-${key}`}
              type="range"
              {...range}
              value={values[key]}
              onChange={(event) => change({ [key]: Number(event.target.value) })}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
