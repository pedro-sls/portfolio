import type { Copy } from "@/data/copy";
import type { DayMoment } from "@/lib/day";
import { fillTemplate } from "@/lib/text";
import type { Weather } from "@/lib/weather";
import styles from "./HourControl.module.css";
import ui from "./ui.module.css";

type HourControlProps = {
  copy: Copy["hero"]["hour"];
  weatherCopy: Copy["hero"]["weather"];
  hour: number;
  moment: DayMoment;
  weather: Weather | null;
  /** Cidade cujo céu está em cena; sem ela, é João Pessoa. */
  city: string | undefined;
  onChange: (hour: number) => void;
  /** Ausente quando não há outro céu para mostrar. */
  onSwapSky: (() => void) | undefined;
};

function formatHour(hour: number) {
  const minutes = Math.round(hour * 60);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

export function HourControl({
  copy,
  weatherCopy,
  hour,
  moment,
  weather,
  city,
  onChange,
  onSwapSky,
}: HourControlProps) {
  const value = [
    formatHour(hour),
    copy.moments[moment],
    ...(weather ? [weatherCopy.kinds[weather]] : []),
  ].join(", ");

  return (
    <div className={styles.control}>
      <div className={styles.hour}>
        <label htmlFor="hero-hour">
          {city ? fillTemplate(copy.labelNear, { city }) : copy.label}
        </label>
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
      {weather ? (
        <div>
          {onSwapSky ? (
            <button type="button" className={styles.swap} onClick={onSwapSky}>
              {city ? weatherCopy.backToLocal : weatherCopy.bringMine}
            </button>
          ) : null}
          <p className={styles.source}>
            {onSwapSky ? `${weatherCopy.privacy} ` : ""}
            <a className={ui.link} href="https://open-meteo.com/" target="_blank" rel="noreferrer">
              {weatherCopy.source}
            </a>
          </p>
        </div>
      ) : null}
    </div>
  );
}
