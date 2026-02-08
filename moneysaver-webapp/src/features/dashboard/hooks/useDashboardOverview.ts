"use client";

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

  // Pobieramy filtry z URL
  const { filters: reportFilters, setFilters: setReportFilters } = useTransactionFilters("report");
  const { filters: recentFilters, setFilters: setRecentFilters } = useTransactionFilters("recent");

  const defaultDates = useMemo(() => resolveDateRange(DateRangePreset.Last30Days), []);

  useEffect(() => {
    // 1. Inicjalizacja filtrów dla WYKRESU (Report)
    // Sprawdzamy czy brakuje kluczowych danych, jeśli tak - ustawiamy domyślne
    if (!reportFilters.range && !reportFilters.dateMode) {
      setReportFilters({
        dateMode: "presets",
        range: DateRangePreset.Last30Days,
        fromDate: defaultDates.fromDate,
        toDate: defaultDates.toDate,
        transactionType: TransactionType.Expense,
      });
    }

    // 2. Inicjalizacja filtrów dla LISTY (Recent)
    if (!recentFilters.range && !recentFilters.dateMode) {
      setRecentFilters({
        dateMode: "presets",
        range: DateRangePreset.Last30Days,
        fromDate: defaultDates.fromDate,
        toDate: defaultDates.toDate,
        transactionType: undefined, // Wszystkie
      });
    }
  }, [
    // Zależności ograniczone do minimum, aby uniknąć pętli
    reportFilters.dateMode, 
    reportFilters.range,
    recentFilters.dateMode, 
    recentFilters.range,
    defaultDates, 
    setReportFilters, 
    setRecentFilters
  ]);

  // --- Reszta logiki bez zmian ---

  const getDateLabel = (f: typeof reportFilters) => {
    if (f.dateMode === "month" && f.fromDate) {
      return new Date(f.fromDate).toLocaleDateString(undefined, { month: "long", year: "numeric" });
    }

    if (f.range) {
      const translationKey = f.range.toLowerCase();
      const translation = t(`common:date_ranges.${translationKey}`);
      return translation.includes("date_ranges.") ? f.range : translation;
    }

    return f.fromDate && f.toDate
      ? `${f.fromDate} - ${f.toDate}`
      : t("common:date_ranges.last30days");
  };

  const reportDateLabel = useMemo(() => getDateLabel(reportFilters), [reportFilters, t]);
  const recentDateLabel = useMemo(() => getDateLabel(recentFilters), [recentFilters, t]);

  const chartTitle = useMemo(() => {
    return reportFilters.transactionType === TransactionType.Income
      ? t("dashboard:charts.structure.income_title")
      : t("dashboard:charts.structure.expense_title");
  }, [reportFilters.transactionType, t]);

  const { stats: balance, isLoading: isBalanceLoading } = useTotalBalanceStats();
  const { stats: cashFlow, isLoading: isCashFlowLoading } = useCurrentMonthCashFlowStats();
  const { stats: budget, isLoading: isBudgetsLoading } = useActiveBudgetStats();

  const { data: transactionsData, isLoading: isTransactionsLoading } = useTransactions({
    fromDate: recentFilters.fromDate || defaultDates.fromDate,
    toDate: recentFilters.toDate || defaultDates.toDate,
    transactionType: recentFilters.transactionType,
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
    chartType: reportFilters.transactionType ?? TransactionType.Expense,
    chartTitle,
    reportDateLabel,
    recentDateLabel,
    chartParams: {
      fromDate: reportFilters.fromDate || defaultDates.fromDate,
      toDate: reportFilters.toDate || defaultDates.toDate,
    },
  };
};