import { describe, expect, it } from "vitest";
import { calculateDailyBudget } from "./budget";

describe("calculateDailyBudget", () => {
  it("divide o que sobra pelos dias restantes", () => {
    const result = calculateDailyBudget({ income: 2400, spent: 1000, bills: 640, days: 12 });

    expect(result.free).toBe(760);
    expect(result.daily).toBeCloseTo(63.33, 2);
    expect(result.shares.spent + result.shares.bills + result.shares.free).toBeCloseTo(100);
  });

  it("não fica negativo e reparte a barra pelo total quando o gasto passa da receita", () => {
    const result = calculateDailyBudget({ income: 1000, spent: 1500, bills: 500, days: 10 });

    expect(result).toEqual({ free: 0, daily: 0, shares: { spent: 75, bills: 25, free: 0 } });
  });

  it("não divide por zero quando tudo é zero", () => {
    const result = calculateDailyBudget({ income: 0, spent: 0, bills: 0, days: 0 });

    expect(result).toEqual({ free: 0, daily: 0, shares: { spent: 0, bills: 0, free: 0 } });
  });

  it("conta zero dias como um", () => {
    expect(calculateDailyBudget({ income: 300, spent: 0, bills: 0, days: 0 }).daily).toBe(300);
  });
});
