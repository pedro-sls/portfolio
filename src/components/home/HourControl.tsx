import type { Copy } from "@/data/copy";
import type { DayMoment } from "@/lib/day";
import styles from "./HourControl.module.css";

type HourControlProps = {
  copy: Copy["hero"]["hour"];
  hour: number;
  moment: DayMoment;
  onChange: (hour: number) => void;
};

function formatHour(hour: number) {
  const minutes = Math.round(hour * 60);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

export function HourControl({ copy, hour, moment, onChange }: HourControlProps) {
  const value = `${formatHour(hour)}, ${copy.moments[moment]}`;

  return (
    <div className={styles.control}>
      <label htmlFor="hero-hour">{copy.label}</label>
      <output htmlFor="hero-hour">{value}</output>
      <input
        id="hero-hour"
        type="range"
        min={0}
        max={23.75}
        step={0.25}
        value={hour}
        aria-valuetext={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}
