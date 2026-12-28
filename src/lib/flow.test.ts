import { describe, expect, it } from "vitest";
import {
  clampPosition,
  flowEdges,
  flowNodeIds,
  flowPositions,
  flowStages,
  getEdgePath,
  getFlowLayout,
  getThreadPath,
} from "./flow";

const size = { width: 1000, height: 500 };

describe("grafo do fluxo", () => {
  it("executa cada bloco uma vez, sempre depois de quem o alimenta", () => {
    const order = flowStages.flat();
    const stageOf = (id: string) => flowStages.findIndex((stage) => stage.some((node) => node === id));

    expect([...order].sort()).toEqual([...flowNodeIds].sort());
    for (const { from, to } of flowEdges) {
      expect(stageOf(from)).toBeLessThan(stageOf(to));
    }
  });
});

describe("getFlowLayout", () => {
  it("é estreito abaixo de 820 px", () => {
    expect(getFlowLayout(819)).toBe("narrow");
    expect(getFlowLayout(820)).toBe("wide");
  });
});

describe("clampPosition", () => {
  it("segura o bloco dentro da área nos dois eixos", () => {
    expect(clampPosition({ x: -1, y: 2 })).toEqual({ x: 0.06, y: 0.95 });
    expect(clampPosition({ x: 0.5, y: 0.5 })).toEqual({ x: 0.5, y: 0.5 });
  });
});

describe("getEdgePath", () => {
  const { wide, narrow } = flowPositions;

  it("na disposição larga liga a lateral direita à esquerda", () => {
    expect(getEdgePath(wide.visit, wide.pedro, size, "wide")).toBe(
      "M150 360 C225 360 225 360 300 360",
    );
  });

  it("mantém a curva mínima quando os blocos estão colados", () => {
    expect(getEdgePath({ x: 0.5, y: 0.5 }, { x: 0.5, y: 0.5 }, size, "wide")).toBe(
      "M540 250 C590 250 410 250 460 250",
    );
  });

  it("na disposição estreita sai por baixo do rótulo e entra por cima", () => {
    expect(getEdgePath(narrow.choice, narrow.projects, { width: 400, height: 1000 }, "narrow")).toBe(
      "M200 666 C200 741 52 741 52 816",
    );
  });
});

describe("getThreadPath", () => {
  it("vai do topo ao pé do viewBox entre as duas colunas", () => {
    expect(getThreadPath(20, 80)).toBe("M20 0 C20 50 80 50 80 100");
  });
});
