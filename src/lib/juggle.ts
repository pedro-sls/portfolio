/** Bola em pixels: `x` parte do ponto de descanso e `height` parte da areia. */
export type Ball = { x: number; height: number; vx: number; vy: number };

/** Espaço livre a partir do ponto de descanso. */
export type Limits = { left: number; right: number; top: number };

const gravity = 1500; // px/s²
const kickSpeed = 800; // px/s
const sideSpeed = 240;
const driftKept = 0.3; // parte do embalo lateral que sobrevive ao chute
const wallBounce = 0.7;
const ceilingBounce = 0.3;
const groundBounce = 0.55;
const groundGrip = 0.7;
const restSpeed = 70;

export const restingBall: Ball = { x: 0, height: 0, vx: 0, vy: 0 };

export function isResting(ball: Ball): boolean {
  return ball.height === 0 && ball.vy === 0;
}

/** `offset` vai de -1 a 1: tocar de um lado manda a bola para o outro. */
export function kickBall(ball: Ball, offset: number): Ball {
  return { ...ball, vx: ball.vx * driftKept - offset * sideSpeed, vy: kickSpeed };
}

/** Avança a bola no tempo e informa se ela tocou a areia nesse passo. */
export function stepBall(
  ball: Ball,
  seconds: number,
  { left, right, top }: Limits,
): { ball: Ball; landed: boolean } {
  let { vx } = ball;
  let vy = ball.vy - gravity * seconds;
  let x = ball.x + vx * seconds;
  let height = ball.height + vy * seconds;

  if (x < -left || x > right) {
    x = Math.min(right, Math.max(-left, x));
    vx *= -wallBounce;
  }
  if (height > top) {
    height = top;
    vy = -Math.abs(vy) * ceilingBounce;
  }

  // Subindo, a bola ainda pode estar rente à areia: isso não é queda.
  const landed = height <= 0 && vy < 0;
  if (landed) {
    height = 0;
    vy = Math.abs(vy) * groundBounce;
    vx *= groundGrip;
    if (vy < restSpeed) {
      vy = 0;
      vx = 0;
    }
  }

  return { ball: { x, height, vx, vy }, landed };
}
