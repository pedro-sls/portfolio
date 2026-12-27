export type BudgetInput = {
  income: number;
  spent: number;
  bills: number;
  days: number;
};

export type DailyBudget = {
  free: number; // nunca negativo
  daily: number;
  shares: { spent: number; bills: number; free: number }; // 0 a 100
};

/** Mesma regra do MeuSaldo: receitas - despesas pagas - contas comprometidas. */
export function calculateDailyBudget({
  income,
  spent,
  bills,
  days,
}: BudgetInput): DailyBudget {
  const free = Math.max(0, income - spent - bills);
  const total = Math.max(income, spent + bills, 1);
  const share = (value: number) => (value / total) * 100;

  return {
    free,
    daily: free / Math.max(1, days),
    shares: { spent: share(spent), bills: share(bills), free: share(free) },
  };
}
