import { useState, useMemo, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useTotalBalanceStats } from "@/features/wallets/hooks/useTotalBalanceStats";
import { useCurrentMonthCashFlowStats } from "@/features/reports/hooks/useCurrentMonthCashFlowStats";
import { useActiveBudgetStats } from "@/features/budgets/hooks/useActiveBudgetStats";
import { useTransactions } from "@/features/transactions/hooks/useTransactions";
import { useTransactionFilters } from "@/features/transactions/hooks/useTransactionFilters";
import { resolveDateRange, DateRangePreset } from "@/utils";
import { TransactionType } from "@/api/generated/models";

export const useDashboardOverview = () => {
  const { t } = useTranslation(["common", "dashboard"]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const { filters: reportFilters, setFilters: setReportFilters } = useTransactionFilters("report");
  
  const { filters: recentFilters, setFilters: setRecentFilters } = useTransactionFilters("recent");

  useEffect(() => {
    if (!reportFilters.range && !reportFilters.fromDate) {
      const { fromDate, toDate } = resolveDateRange(DateRangePreset.Last30Days);
      setReportFilters({ 
        range: DateRangePreset.Last30Days, 
        fromDate, 
        toDate, 
        transactionType: "EXPENSE",
        dateMode: "presets"
      });
    }

    if (!recentFilters.range && !recentFilters.fromDate) {
      const { fromDate, toDate } = resolveDateRange(DateRangePreset.Last30Days);
      setRecentFilters({ 
        range: DateRangePreset.Last30Days, 
        fromDate, 
        toDate, 
        transactionType: null,
        dateMode: "presets"
      });
    }
  }, []); 

  const getDateLabel = (f: any) => {
    if (f.range) {
      const key = f.range.charAt(0).toLowerCase() + f.range.slice(1);
      return t(`common:date_ranges.${key}`);
    }
    if (f.fromDate && f.toDate) return `${f.fromDate} - ${f.toDate}`;
    return t("common:date_ranges.last30Days");
  };

  const reportDateLabel = useMemo(() => getDateLabel(reportFilters), [reportFilters, t]);
  const recentDateLabel = useMemo(() => getDateLabel(recentFilters), [recentFilters, t]);

  const chartTitle = useMemo(() => {
    return reportFilters.transactionType === "INCOME" 
      ? t("dashboard:charts.structure.income_title") 
      : t("dashboard:charts.structure.expense_title");
  }, [reportFilters.transactionType, t]);

  const chartType = reportFilters.transactionType === "INCOME" ? "Income" : "Expense";

  const { stats: balance, isLoading: isBalanceLoading } = useTotalBalanceStats();
  const { stats: cashFlow, isLoading: isCashFlowLoading } = useCurrentMonthCashFlowStats();
  const { stats: budget, isLoading: isBudgetsLoading } = useActiveBudgetStats();

  const defaultDates = useMemo(() => resolveDateRange(DateRangePreset.Last30Days), []);

  const { data: transactionsData, isLoading: isTransactionsLoading } = useTransactions({
    fromDate: recentFilters.fromDate || defaultDates.fromDate,
    toDate: recentFilters.toDate || defaultDates.toDate,
    transactionType: recentFilters.transactionType as TransactionType | undefined,
    pageSize: 50,
    pageNumber: 1,
  });

  return {
    balance,
    cashFlow,
    budget,
    transactions: transactionsData?.transactions ?? [],
    isDialogOpen,
    setIsDialogOpen,
    isLoading: isBalanceLoading || isCashFlowLoading || isBudgetsLoading,
    isTransactionsLoading,
    reportFilters,
    recentFilters,
    chartType,
    chartTitle,
    reportDateLabel,
    recentDateLabel,
    globalFrom: reportFilters.fromDate || defaultDates.fromDate,
    globalTo: reportFilters.toDate || defaultDates.toDate,
  };
};