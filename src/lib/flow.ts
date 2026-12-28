export type Point = { x: number; y: number };
export type Size = { width: number; height: number };
export type FlowLayout = "wide" | "narrow";
export const flowNodeIds = [
  "visit",
  "pedro",
  "choice",
  "projects",
  "experience",
  "course",
  "contact",
] as const;
export type FlowNodeId = (typeof flowNodeIds)[number];
export type FlowEdge = {
  id: `${FlowNodeId}-${FlowNodeId}`;
  from: FlowNodeId;
  to: FlowNodeId;
};

function connect(from: FlowNodeId, to: FlowNodeId): FlowEdge {
  return { id: `${from}-${to}`, from, to };
}

export const flowEdges: readonly FlowEdge[] = [
  connect("visit", "pedro"),
  connect("pedro", "choice"),
  connect("choice", "projects"),
  connect("choice", "experience"),
  connect("choice", "course"),
  connect("choice", "contact"),
];

/** Ordem de execução: os blocos de um mesmo estágio rodam juntos. */
export const flowStages: readonly (readonly FlowNodeId[])[] = [
  ["visit"],
  ["pedro"],
  ["choice"],
  ["projects", "experience", "course", "contact"],
];

/** Frações de 0 a 1 da área do fluxo. */
export const flowPositions: Record<FlowLayout, Record<FlowNodeId, Point>> = {
  wide: {
    visit: { x: 0.11, y: 0.72 },
    pedro: { x: 0.34, y: 0.72 },
    choice: { x: 0.6, y: 0.5 },
    projects: { x: 0.87, y: 0.13 },
    experience: { x: 0.87, y: 0.35 },
    course: { x: 0.87, y: 0.57 },
    contact: { x: 0.87, y: 0.79 },
  },
  narrow: {
    visit: { x: 0.25, y: 0.07 },
    pedro: { x: 0.72, y: 0.32 },
    choice: { x: 0.5, y: 0.57 },
    projects: { x: 0.13, y: 0.85 },
    experience: { x: 0.38, y: 0.85 },
    course: { x: 0.63, y: 0.85 },
    contact: { x: 0.87, y: 0.85 },
  },
};

const wideLayoutMinWidth = 820;
const minPosition = 0.06;
const maxPosition = 0.95;

export function getFlowLayout(width: number): FlowLayout {
  return width < wideLayoutMinWidth ? "narrow" : "wide";
}

export function clampPosition({ x, y }: Point): Point {
  const clamp = (value: number) =>
    Math.min(maxPosition, Math.max(minPosition, value));

  return { x: clamp(x), y: clamp(y) };
}

// Distâncias em pixels entre o centro do bloco e o ponto onde a ligação encosta.
const sideAnchor = 40;
const bottomAnchor = 96; // abaixo do rótulo, para a linha não cruzar o texto
const topAnchor = 34;

function toPixels(point: Point, size: Size): Point {
  return { x: point.x * size.width, y: point.y * size.height };
}

function cubicPath(start: Point, first: Point, second: Point, end: Point) {
  return `M${start.x} ${start.y} C${first.x} ${first.y} ${second.x} ${second.y} ${end.x} ${end.y}`;
}

/** Recebe posições em fração e devolve o atributo "d" em pixels. */
export function getEdgePath(
  from: Point,
  to: Point,
  size: Size,
  layout: FlowLayout,
): string {
  const a = toPixels(from, size);
  const b = toPixels(to, size);

  if (layout === "narrow") {
    const start = { x: a.x, y: a.y + bottomAnchor };
    const end = { x: b.x, y: b.y - topAnchor };
    const bend = Math.max(20, Math.abs(end.y - start.y) / 2);

    return cubicPath(
      start,
      { x: start.x, y: start.y + bend },
      { x: end.x, y: end.y - bend },
      end,
    );
  }

  const start = { x: a.x + sideAnchor, y: a.y };
  const end = { x: b.x - sideAnchor, y: b.y };
  const bend = Math.max(50, Math.abs(end.x - start.x) / 2);

  return cubicPath(
    start,
    { x: start.x + bend, y: start.y },
    { x: end.x - bend, y: end.y },
    end,
  );
}

/** Trecho do fio em um viewBox 0 0 100 100, sempre descendo. */
export function getThreadPath(fromX: number, toX: number): string {
  return cubicPath(
    { x: fromX, y: 0 },
    { x: fromX, y: 50 },
    { x: toX, y: 50 },
    { x: toX, y: 100 },
  );
}
