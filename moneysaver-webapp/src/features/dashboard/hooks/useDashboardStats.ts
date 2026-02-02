// src/features/dashboard/hooks/useDashboardStats.ts
import { useTotalBalanceStats } from "@/features/wallets/hooks/useTotalBalanceStats";
import { useCurrentMonthCashFlowStats } from "@/features/reports/hooks/useCurrentMonthCashFlowStats";
import { useActiveBudgetStats } from "@/features/budgets/hooks/useActiveBudgetStats";

/**
 * Aggregates all financial metrics required for the dashboard view.
 * Provides consistent StatMetric objects for UI components.
 */
export const useDashboardStats = () => {
  const { stats: balance, isLoading: isBalanceLoading } = useTotalBalanceStats();
  const { stats: cashFlow, isLoading: isCashFlowLoading } = useCurrentMonthCashFlowStats();
  const { stats: budget, isLoading: isBudgetsLoading } = useActiveBudgetStats();

  return {
    balance,
    cashFlow,
    budget,
    isLoading: isBalanceLoading || isCashFlowLoading || isBudgetsLoading,
  };
};