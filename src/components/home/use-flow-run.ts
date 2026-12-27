"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Copy } from "@/data/copy";
import {
  flowEdges,
  flowNodeIds,
  flowStages,
  type FlowEdge,
  type FlowNodeId,
} from "@/lib/flow";
import { languageTags, type Locale } from "@/lib/i18n";
import { fillTemplate } from "@/lib/text";
import { prefersReducedMotion } from "./motion";

export type FlowStatus = "idle" | "running" | "done";
export type FlowRun = ReturnType<typeof useFlowRun>;

/** Também viram variáveis CSS, para a animação durar o mesmo que a espera. */
export const flowTimings = { travel: 700, step: 480 };
const autostartDelay = 700;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function statusesFor<Id extends FlowNodeId>(
  ids: readonly Id[],
  status: FlowStatus,
) {
  return Object.fromEntries(ids.map((id) => [id, status])) as Record<
    Id,
    FlowStatus
  >;
}

function describeVisit(copy: Copy["hero"]["flow"], locale: Locale) {
  const now = new Date();
  const tag = languageTags[locale];
  const touch = window.matchMedia("(pointer: coarse)").matches;

  return fillTemplate(copy.visit, {
    day: now.toLocaleDateString(tag, { weekday: "long" }),
    time: now.toLocaleTimeString(tag, { hour: "2-digit", minute: "2-digit" }),
    device: touch ? copy.devices.touch : copy.devices.mouse,
  });
}

/** Executa o fluxo por estágios; uma nova execução cancela a anterior. */
export function useFlowRun(copy: Copy["hero"]["flow"], locale: Locale) {
  const runId = useRef(0);
  const autostartTimer = useRef(0);
  const [statuses, setStatuses] = useState(() =>
    statusesFor(flowNodeIds, "idle"),
  );
  const [activeEdges, setActiveEdges] = useState<readonly FlowEdge[]>([]);
  const [visit, setVisit] = useState("");
  const [phase, setPhase] = useState<FlowStatus>("idle");

  const start = useCallback(async () => {
    const id = ++runId.current;
    const cancelled = () => runId.current !== id;
    // Quem clica antes do início automático não vê o fluxo recomeçar sozinho.
    window.clearTimeout(autostartTimer.current);

    setVisit(describeVisit(copy, locale));

    if (prefersReducedMotion()) {
      setStatuses(statusesFor(flowNodeIds, "done"));
      setPhase("done");
      return;
    }

    setPhase("running");
    setStatuses(statusesFor(flowNodeIds, "idle"));

    for (const stage of flowStages) {
      const incoming = flowEdges.filter((edge) => stage.includes(edge.to));
      const mark = (status: FlowStatus) =>
        setStatuses((current) => ({
          ...current,
          ...statusesFor(stage, status),
        }));

      if (incoming.length > 0) {
        setActiveEdges(incoming);
        await wait(flowTimings.travel);
        if (cancelled()) return;
      }

      setActiveEdges([]);
      mark("running");
      await wait(flowTimings.step);
      if (cancelled()) return;
      mark("done");
    }

    setPhase("done");
  }, [copy, locale]);

  useEffect(() => {
    autostartTimer.current = window.setTimeout(start, autostartDelay);

    return () => {
      window.clearTimeout(autostartTimer.current);
      runId.current += 1;
    };
  }, [start]);

  return { statuses, activeEdges, visit, phase, start };
}
