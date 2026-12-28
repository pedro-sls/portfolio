"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Copy } from "@/data/copy";
import {
  flowEdges,
  flowNodeIds,
  flowPositions,
  getEdgePath,
  getFlowLayout,
  type FlowNodeId,
  type Size,
} from "@/lib/flow";
import styles from "./Flow.module.css";
import { FlowNode } from "./FlowNode";
import { FlowWires } from "./FlowWires";
import { flowTimings, type FlowRun } from "./use-flow-run";
import { useNodeDrag } from "./use-node-drag";

const timingVariables = {
  "--travel-time": `${flowTimings.travel}ms`,
  "--step-time": `${flowTimings.step}ms`,
} as CSSProperties;

function useElementSize() {
  const ref = useRef<HTMLElement>(null);
  const [size, setSize] = useState<Size>({ width: 0, height: 0 });

  useEffect(() => {
    if (!ref.current) return;
    const observer = new ResizeObserver(([entry]) =>
      setSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      }),
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, size };
}

type FlowProps = { copy: Copy["hero"]["flow"]; run: FlowRun; visit: string };

export function Flow({ copy, run, visit }: FlowProps) {
  const { ref, size } = useElementSize();
  const layout = getFlowLayout(size.width);
  const { moved, getHandlers } = useNodeDrag(ref, flowPositions[layout]);
  const positionOf = (id: FlowNodeId) => moved[id] ?? flowPositions[layout][id];
  const outputs = { ...copy.outputs, visit };

  const edges = flowEdges.map((edge) => ({
    ...edge,
    d: getEdgePath(
      positionOf(edge.from),
      positionOf(edge.to),
      size,
      layout,
    ),
  }));

  return (
    <nav className={styles.canvas} ref={ref} style={timingVariables} aria-label={copy.label}>
      {/* As ligações dependem da área medida; os blocos existem sem JavaScript. */}
      {size.width > 0 ? <FlowWires edges={edges} size={size} run={run} /> : null}

      {flowNodeIds.map((id) => (
        <FlowNode
          key={id}
          id={id}
          label={copy.labels[id]}
          output={outputs[id]}
          status={run.statuses[id]}
          movedTo={moved[id]}
          handlers={getHandlers(id)}
        />
      ))}
    </nav>
  );
}
