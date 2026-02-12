"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";

// Hooks
import { useTotalBalanceStats } from "@/features/wallets/hooks/api/useTotalBalanceStats";
import { useCurrentMonthCashFlowStats } from "@/features/reports/hooks/useCurrentMonthCashFlowStats";
import { useActiveBudgetStats } from "@/features/budgets/hooks/api/useActiveBudgetStats";
import { useTransactions } from "@/features/transactions/hooks/api/useTransactions";
import { useTransactionFilters } from "@/features/transactions/hooks/useTransactionFilters";

// Utils & Types
import { resolveDateRange, DateRangePreset } from "@/utils";
import { mapToGlobalParams } from "@/features/transactions/utils/filter-mappers";
import { TransactionType } from "@/api/generated/models";

export const useDashboardOverview = () => {
  const { t } = useTranslation(["common", "dashboard"]);
  
  // --- UI State ---
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingParams, setEditingParams] = useState<{ 
    transactionId: string; 
    walletId: string 
  } | null>(null);

  // --- Filters ---
  const { filters: reportFilters, setFilters: setReportFilters } = useTransactionFilters("report");
  const { filters: recentFilters, setFilters: setRecentFilters } = useTransactionFilters("recent");

  const defaultDates = useMemo(() => resolveDateRange(DateRangePreset.Last30Days), []);

  // 1. Initialize default filters
  useEffect(() => {
    if (!reportFilters.range && !reportFilters.dateMode && !reportFilters.fromDate) {
      setReportFilters({
        dateMode: "presets",
        range: DateRangePreset.Last30Days,
        fromDate: defaultDates.fromDate,
        toDate: defaultDates.toDate,
        transactionType: TransactionType.Expense,
      });
    }

    if (!recentFilters.range && !recentFilters.dateMode && !recentFilters.fromDate) {
      setRecentFilters({
        dateMode: "presets",
        range: DateRangePreset.Last30Days,
        fromDate: defaultDates.fromDate,
        toDate: defaultDates.toDate,
      });
    }
  }, [reportFilters, recentFilters, defaultDates, setReportFilters, setRecentFilters]);

  // 2. Prepare API Params
  const recentTransactionsParams = useMemo(() => {
    const mapped = mapToGlobalParams(recentFilters);
    return {
      ...mapped,
      pageNumber: 1,
      pageSize: 50,
      fromDate: mapped.fromDate || defaultDates.fromDate,
      toDate: mapped.toDate || defaultDates.toDate,
    };
  }, [recentFilters, defaultDates]);

  const chartParams = useMemo(() => ({
    fromDate: reportFilters.fromDate || defaultDates.fromDate,
    toDate: reportFilters.toDate || defaultDates.toDate,
    walletIds: reportFilters.walletIds,
  }), [reportFilters, defaultDates]);

  // 3. Data Fetching
  const { stats: balance, isLoading: isBalanceLoading } = useTotalBalanceStats();
  const { stats: cashFlow, isLoading: isCashFlowLoading } = useCurrentMonthCashFlowStats();
  const { stats: budget, isLoading: isBudgetsLoading } = useActiveBudgetStats();

  const { 
    data: transactionsData, 
    isLoading: isTransactionsLoading, 
    refetch: refetchTransactions 
  } = useTransactions(recentTransactionsParams);

  // --- Helpers ---
  const getDateLabel = useCallback((f: typeof reportFilters) => {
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
  }, [t]);

  const chartTitle = useMemo(() => {
    return reportFilters.transactionType === TransactionType.Income
      ? t("dashboard:charts.structure.income_title")
      : t("dashboard:charts.structure.expense_title");
  }, [reportFilters.transactionType, t]);

  // --- Actions ---
  const handleEdit = (params: { transactionId: string; walletId: string }) => {
    setEditingParams(params);
  };

  const handleEditSuccess = () => {
    setEditingParams(null);
    refetchTransactions();
    // Tutaj można dodać odświeżanie statystyk (balance/cashflow) jeśli React Query nie zrobi tego automatycznie
  };

  // NAPRAWA BŁĘDU: Funkcja musi być zdefiniowana i zwrócona
  const handleAddSuccess = () => {
    setIsDialogOpen(false);
    refetchTransactions();
  };

  return {
    // Data
    balance,
    cashFlow,
    budget,
    transactions: transactionsData?.transactions ?? [],
    
    // Loading States
    isLoading: isBalanceLoading || isCashFlowLoading || isBudgetsLoading,
    isTransactionsLoading,

    // Chart Props
    chartType: reportFilters.transactionType ?? TransactionType.Expense,
    chartTitle,
    chartParams,
    reportDateLabel: getDateLabel(reportFilters),
    recentDateLabel: getDateLabel(recentFilters),
    
    // UI Actions
    isDialogOpen,
    setIsDialogOpen,
    handleAddSuccess, // <-- Teraz jest poprawnie zwracana
    
    // Edit Actions
    editingParams,
    setEditingParams,
    handleEdit,
    handleEditSuccess,
  };
};