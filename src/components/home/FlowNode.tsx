import {
  Blocks,
  BriefcaseBusiness,
  FolderGit2,
  Mail,
  MousePointerClick,
  Split,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import type { ComponentProps, CSSProperties } from "react";
import { flowPositions, type FlowNodeId, type Point } from "@/lib/flow";
import styles from "./Flow.module.css";
import type { FlowStatus } from "./use-flow-run";
import type { NodeHandlers } from "./use-node-drag";

const nodeIcons: Record<FlowNodeId, LucideIcon> = {
  visit: MousePointerClick,
  pedro: UserRound,
  choice: Split,
  projects: FolderGit2,
  experience: BriefcaseBusiness,
  course: Blocks,
  contact: Mail,
};

const nodeLinks: Partial<Record<FlowNodeId, ComponentProps<"a">["href"]>> = {
  pedro: "#about",
  projects: "#projects",
  experience: "#experience",
  course: "#course",
  contact: "#contact",
};

type FlowNodeProps = {
  id: FlowNodeId;
  label: string;
  output: string;
  status: FlowStatus;
  movedTo: Point | undefined;
  handlers: NodeHandlers;
};

/** Um bloco do fluxo: link quando leva a uma seção, botão quando só se move. */
export function FlowNode({ id, label, output, status, movedTo, handlers }: FlowNodeProps) {
  const Icon = nodeIcons[id];
  const href = nodeLinks[id];
  // As duas disposições vão no HTML; o CSS escolhe pela largura do contêiner.
  const wide = movedTo ?? flowPositions.wide[id];
  const narrow = movedTo ?? flowPositions.narrow[id];
  const props = {
    className: styles.node,
    "data-id": id,
    "data-status": status,
    style: {
      "--x-wide": wide.x,
      "--y-wide": wide.y,
      "--x-narrow": narrow.x,
      "--y-narrow": narrow.y,
    } as CSSProperties,
    ...handlers,
  };
  const content = (
    <>
      <span className={styles.tile}>
        <Icon size={28} strokeWidth={2} aria-hidden="true" />
      </span>
      <span className={styles.label}>{label}</span>
      <span className={styles.output}>{status === "done" ? output : ""}</span>
    </>
  );

  return href ? (
    <a href={href} draggable={false} {...props}>
      {content}
    </a>
  ) : (
    <button type="button" {...props}>
      {content}
    </button>
  );
}
