"use client";

import { useMemo } from "react";
import { parseAsString, useQueryState } from "nuqs";
import { useTransactionFilters } from "@/features/transactions/hooks/useTransactionFilters";
import { resolveDateRange, DateRangePreset } from "@/utils";
import { TransactionType, TrendGranularity } from "@/api/generated/models";

export const useReportsOverview = () => {
  // Zakładka w URL: ?tab=overview lub ?tab=structure
  const [activeTab, setActiveTab] = useQueryState(
    "tab",
    parseAsString.withDefault("overview")
  );

  // Filtry dla "Przeglądu" (Trendy + Podsumowanie) - Prefiks rep_sum
  const { filters: sumF } = useTransactionFilters("rep_sum");
  
  // Filtry dla "Struktury" (Kategorie) - Prefiks rep_str
  const { filters: strF } = useTransactionFilters("rep_str");

  const defaultDates = useMemo(() => resolveDateRange(DateRangePreset.Last30Days), []);

  // --- LOGIKA GRANULARNOŚCI ---
  const summaryGranularity = useMemo(() => {
    // 1. Month Stepper -> Zawsze Daily
    if (sumF.dateMode === "month") {
      return TrendGranularity.Daily;
    }

    // 2. Presety
    if (sumF.dateMode === "presets" && sumF.range) {
      const r = sumF.range.toLowerCase();
      
      const dailyPresets = ["today", "thisweek", "thismonth", "last7days", "last30days"];
      const weeklyPresets = ["last3months", "last6months"];
      const monthlyPresets = ["thisyear", "last12months"];

      if (dailyPresets.some(p => r.includes(p))) return TrendGranularity.Daily;
      if (weeklyPresets.some(p => r.includes(p))) return TrendGranularity.Weekly;
      if (monthlyPresets.some(p => r.includes(p))) return TrendGranularity.Monthly;
    }

    // 3. Custom Date Range
    if (sumF.dateMode === "range" && sumF.fromDate && sumF.toDate) {
      const start = new Date(sumF.fromDate);
      const end = new Date(sumF.toDate);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays <= 30) return TrendGranularity.Daily;
      if (diffDays <= 180) return TrendGranularity.Weekly;
      return TrendGranularity.Monthly;
    }

    // Domyślnie
    return TrendGranularity.Daily;
  }, [sumF]);

  // Parametry dla Przeglądu (z wyliczoną granularnością)
  const summaryParams = useMemo(() => ({
    fromDate: sumF.fromDate || defaultDates.fromDate,
    toDate: sumF.toDate || defaultDates.toDate,
    walletIds: sumF.walletIds?.length ? sumF.walletIds : undefined,
    granularity: summaryGranularity,
  }), [sumF, defaultDates, summaryGranularity]);

  // Parametry dla Struktury
  const structureParams = useMemo(() => ({
    fromDate: strF.fromDate || defaultDates.fromDate,
    toDate: strF.toDate || defaultDates.toDate,
    walletIds: strF.walletIds?.length ? strF.walletIds : undefined,
  }), [strF, defaultDates]);

  return {
    activeTab,
    setActiveTab,
    summaryParams,
    structureParams,
    structureType: (strF.transactionType as TransactionType) || TransactionType.Expense,
  };
};