import { describe, expect, it } from "vitest";
import { isResting, kickBall, restingBall, stepBall, type Ball } from "./juggle";

const limits = { left: 200, right: 100, top: 300 };
const frame = 1 / 60;

function play(ball: Ball, frames: number) {
  let current = ball;
  let highest = 0;
  let landings = 0;

  for (let index = 0; index < frames; index += 1) {
    const step = stepBall(current, frame, limits);
    current = step.ball;
    highest = Math.max(highest, current.height);
    if (step.landed) landings += 1;
  }

  return { ball: current, highest, landings };
}

describe("kickBall", () => {
  it("manda a bola para o lado oposto ao toque", () => {
    expect(kickBall(restingBall, 1).vx).toBeLessThan(0);
    expect(kickBall(restingBall, -1).vx).toBeGreaterThan(0);
  });
});

describe("stepBall", () => {
  it("dá pelo menos meio segundo para o próximo toque", () => {
    const { highest, landings } = play(kickBall(restingBall, 0), 30);

    expect(highest).toBeGreaterThan(150);
    expect(landings).toBe(0);
  });

  it("não conta como queda o quadro em que o chute sai da areia", () => {
    expect(stepBall(kickBall(restingBall, 0), 0, limits).landed).toBe(false);
  });

  it("volta para a areia e para", () => {
    const { ball, landings } = play(kickBall(restingBall, 0.5), 600);

    expect(landings).toBeGreaterThan(0);
    expect(isResting(ball)).toBe(true);
  });

  it("não atravessa as laterais nem o teto", () => {
    const wall = stepBall({ x: 99, height: 50, vx: 600, vy: 0 }, frame, limits).ball;
    const ceiling = stepBall({ x: 0, height: 299, vx: 0, vy: 800 }, frame, limits).ball;

    expect(wall.x).toBe(100);
    expect(wall.vx).toBeLessThan(0);
    expect(ceiling.height).toBe(300);
    expect(ceiling.vy).toBeLessThan(0);
  });
});
