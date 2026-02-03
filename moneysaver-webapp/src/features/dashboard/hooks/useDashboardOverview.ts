// src/features/dashboard/hooks/useDashboardOverview.ts
import { useState, useMemo } from "react";
import { useTotalBalanceStats } from "@/features/wallets/hooks/useTotalBalanceStats";
import { useCurrentMonthCashFlowStats } from "@/features/reports/hooks/useCurrentMonthCashFlowStats";
import { useActiveBudgetStats } from "@/features/budgets/hooks/useActiveBudgetStats";
import { useRecentTransactions } from "@/features/transactions/hooks/useRecentTransactions";
import { DateRangePreset, resolveDateRange, type DateRangePresetType } from "@/features/transactions/constants/date-ranges";

export const useDashboardOverview = () => {
  const [range, setRange] = useState<DateRangePresetType>(DateRangePreset.ThisMonth);
  const dateParams = useMemo(() => resolveDateRange(range), [range]);

  const { stats: balance, isLoading: isBalanceLoading } = useTotalBalanceStats();
  const { stats: cashFlow, isLoading: isCashFlowLoading } = useCurrentMonthCashFlowStats();
  const { stats: budget, isLoading: isBudgetsLoading } = useActiveBudgetStats();
  
  const { data: transactionsData, isLoading: isTransactionsLoading } = useRecentTransactions({ 
    ...dateParams,
    pageSize: 50
  });

  return {
    balance,
    cashFlow,
    budget,
    transactions: transactionsData?.transactions ?? [],
    range,
    setRange,
    isLoading: isBalanceLoading || isCashFlowLoading || isBudgetsLoading,
    isTransactionsLoading,
  };
};