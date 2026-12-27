import { flowStages, type FlowEdge, type FlowNodeId, type Size } from "@/lib/flow";
import styles from "./Flow.module.css";
import type { FlowRun } from "./use-flow-run";

// Um quarto do ciclo de "circulate": o dado parte quando o anterior chega.
const ambientStageDelay = 1.5; // s

type DrawnEdge = FlowEdge & { d: string };

type FlowWiresProps = { edges: DrawnEdge[]; size: Size; run: FlowRun };

function stageOf(id: FlowNodeId) {
  return flowStages.findIndex((ids) => ids.includes(id));
}

/** Ligações e os pacotes de dados que andam por elas. */
export function FlowWires({ edges, size, run }: FlowWiresProps) {
  const activeIds = new Set(run.activeEdges.map(({ id }) => id));

  return (
    <>
      <svg className={styles.wires} aria-hidden="true" {...size}>
        {edges.map(({ id, to, d }) => (
          <g key={id}>
            <path d={d} className={styles.wire} />
            {activeIds.has(id) || run.statuses[to] !== "idle" ? (
              <>
                <path d={d} pathLength={1} className={styles.casing} />
                <path d={d} pathLength={1} className={styles.live} />
              </>
            ) : null}
          </g>
        ))}
      </svg>

      {edges
        .filter(({ id }) => activeIds.has(id))
        .map(({ id, d }) => (
          <span
            key={id}
            className={styles.packet}
            style={{ offsetPath: `path("${d}")` }}
          />
        ))}

      {run.phase === "done"
        ? edges.map(({ id, from, d }) => (
            <span
              key={id}
              className={styles.ambient}
              style={{
                offsetPath: `path("${d}")`,
                animationDelay: `${stageOf(from) * ambientStageDelay}s`,
              }}
            />
          ))
        : null}
    </>
  );
}
