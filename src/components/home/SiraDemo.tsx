"use client";

import { useRef, useState } from "react";
import type { Copy } from "@/data/copy";
import { roomBookings, roomOpeningHours } from "@/data/portfolio";
import { findConflict, fitsOpeningHours } from "@/lib/reservation";
import { fillTemplate } from "@/lib/text";
import frame from "./demo.module.css";
import styles from "./SiraDemo.module.css";
import { useDemoIntro } from "./use-demo-intro";
import ui from "./ui.module.css";

type Stage = "choosing" | "pending" | "approved" | "rejected";

const lengths = [1, 2, 3];
const hours = Array.from(
  { length: roomOpeningHours.end - roomOpeningHours.start },
  (_, index) => roomOpeningHours.start + index,
);

export function SiraDemo({ copy }: { copy: Copy["projects"]["sira"] }) {
  const [start, setStart] = useState(9);
  const [length, setLength] = useState(2);
  const [stage, setStage] = useState<Stage>("choosing");
  const statusRef = useRef<HTMLParagraphElement>(null);

  function choose(nextStart: number, nextLength: number) {
    setStart(nextStart);
    setLength(nextLength);
    setStage("choosing");
  }

  // O botão usado some em seguida; a mensagem recebe o foco no lugar dele.
  function advance(nextStage: Stage) {
    setStage(nextStage);
    statusRef.current?.focus({ preventScroll: true });
  }

  // Um horário ocupado, um livre, o pedido e a aprovação.
  const { ref, playing } = useDemoIntro(
    [
      () => choose(12, 2),
      () => choose(15, 2),
      () => setStage("pending"),
      () => setStage("approved"),
    ],
    1400,
  );

  const request = { start, end: start + length };
  const fits = fitsOpeningHours(request, roomOpeningHours);
  const conflict = findConflict(request, roomBookings);
  const formatSlot = (value: number) =>
    fillTemplate(copy.hour, { hour: String(value).padStart(2, "0") });
  const range = { start: formatSlot(request.start), end: formatSlot(request.end) };

  /** `mine` marca as horas do pedido; um pedido recusado devolve as horas. */
  function getSlot(hour: number) {
    const booking = findConflict({ start: hour, end: hour + 1 }, roomBookings);
    const mine =
      stage !== "rejected" && hour >= request.start && hour < request.end;

    if (!mine) return { booking, mine, state: booking ? "busy" : "free" };
    if (stage !== "choosing") return { booking, mine, state: stage };
    return { booking, mine, state: booking ? "conflict" : "selected" };
  }

  function getMessage() {
    if (stage !== "choosing") return fillTemplate(copy[stage], range);
    if (!fits) return fillTemplate(copy.closed, { end: formatSlot(roomOpeningHours.end) });
    if (!conflict) return fillTemplate(copy.free, range);
    return fillTemplate(copy.conflict, {
      title: copy.bookings[conflict.title].toLowerCase(),
      start: formatSlot(conflict.start),
      end: formatSlot(conflict.end),
    });
  }

  return (
    <div ref={ref} className={`${frame.demo} ${styles.sira}`}>
      <div className={styles.head}>
        <p>{copy.room}</p>
        <div role="group" aria-label={copy.duration} className={styles.lengths}>
          <span>{copy.duration}</span>
          {lengths.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={length === value}
              onClick={() => choose(start, value)}
            >
              {value}h
            </button>
          ))}
        </div>
      </div>

      <div className={styles.grid} role="group" aria-label={copy.startTime}>
        {hours.map((value) => {
          const { booking, mine, state } = getSlot(value);

          return (
            <button
              key={value}
              type="button"
              data-state={state}
              aria-pressed={value === start}
              onClick={() => choose(value, length)}
            >
              {formatSlot(value)}
              <small>{booking ? copy.bookings[booking.title] : mine ? copy.you : ""}</small>
            </button>
          );
        })}
      </div>

      <div className={styles.foot}>
        <p ref={statusRef} tabIndex={-1} role="status" aria-live={playing ? "off" : "polite"}>
          {getMessage()}
        </p>
        <div>
          {stage === "choosing" ? (
            <button
              type="button"
              className={ui.button}
              disabled={Boolean(conflict) || !fits}
              onClick={() => advance("pending")}
            >
              {copy.request}
            </button>
          ) : null}
          {stage === "pending" ? (
            <>
              <button type="button" className={ui.button} onClick={() => advance("approved")}>
                {copy.approve}
              </button>
              <button type="button" className={ui.ghostButton} onClick={() => advance("rejected")}>
                {copy.reject}
              </button>
            </>
          ) : null}
          {stage === "approved" || stage === "rejected" ? (
            <button type="button" className={ui.ghostButton} onClick={() => advance("choosing")}>
              {copy.again}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
