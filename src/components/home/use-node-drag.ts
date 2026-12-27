"use client";

import {
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type RefObject,
} from "react";
import { clampPosition, type FlowNodeId, type Point } from "@/lib/flow";

const dragThreshold = 5; // px

type Drag = {
  start: Point;
  /** Distância do ponteiro ao bloco, para ele não saltar ao ser agarrado. */
  grip: Point;
  moved: boolean;
};

export type NodeHandlers = ReturnType<
  ReturnType<typeof useNodeDrag>["getHandlers"]
>;

const keySteps: Record<string, Point> = {
  ArrowLeft: { x: -0.02, y: 0 },
  ArrowRight: { x: 0.02, y: 0 },
  ArrowUp: { x: 0, y: -0.03 },
  ArrowDown: { x: 0, y: 0.03 },
};

/** Move blocos por ponteiro ou setas, em frações da área do fluxo. */
export function useNodeDrag(
  areaRef: RefObject<HTMLElement | null>,
  basePositions: Record<FlowNodeId, Point>,
) {
  const drag = useRef<Drag | null>(null);
  const [moved, setMoved] = useState<Partial<Record<FlowNodeId, Point>>>({});

  const positionOf = (id: FlowNodeId) => moved[id] ?? basePositions[id];
  const place = (id: FlowNodeId, point: Point) =>
    setMoved((current) => ({ ...current, [id]: clampPosition(point) }));

  const getHandlers = (id: FlowNodeId) => ({
    onPointerDown(event: PointerEvent) {
      const area = areaRef.current?.getBoundingClientRect();
      if (event.button !== 0 || !area) return;

      const point = positionOf(id);
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = {
        start: { x: event.clientX, y: event.clientY },
        grip: {
          x: event.clientX - area.left - point.x * area.width,
          y: event.clientY - area.top - point.y * area.height,
        },
        moved: false,
      };
    },
    onPointerMove(event: PointerEvent) {
      const current = drag.current;
      const area = areaRef.current?.getBoundingClientRect();
      if (!current || !area || !event.currentTarget.hasPointerCapture(event.pointerId)) {
        return;
      }

      const distance = Math.hypot(
        event.clientX - current.start.x,
        event.clientY - current.start.y,
      );
      if (!current.moved && distance < dragThreshold) return;

      current.moved = true;
      place(id, {
        x: (event.clientX - current.grip.x - area.left) / area.width,
        y: (event.clientY - current.grip.y - area.top) / area.height,
      });
    },
    onKeyDown(event: KeyboardEvent) {
      // Um arraste por toque não gera clique; sem isto, o Enter seguinte se perderia.
      drag.current = null;

      const step = keySteps[event.key];
      if (!step) return;

      event.preventDefault();
      const point = positionOf(id);
      place(id, { x: point.x + step.x, y: point.y + step.y });
    },
    // Soltar um bloco arrastado não deve seguir o link.
    onClick(event: MouseEvent) {
      if (drag.current?.moved) event.preventDefault();
      drag.current = null;
    },
  });

  return { moved, getHandlers };
}
