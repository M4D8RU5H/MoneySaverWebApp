"use client";

import { useState, useMemo, useEffect } from "react";
import { useTransactions } from "./useTransactions";
import { useTransactionFilters } from "./useTransactionFilters";
import { resolveDateRange, DateRangePreset } from "@/utils";

export const useTransactionsOverview = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { filters, setFilters } = useTransactionFilters("overview");

  const defaultDates = useMemo(() => resolveDateRange(DateRangePreset.Last30Days), []);

  // Inicjalizacja dat - identycznie jak w Dashboardzie
  useEffect(() => {
    if (!filters.dateMode) {
      setFilters({
        dateMode: "presets",
        range: DateRangePreset.Last30Days,
        fromDate: defaultDates.fromDate,
        toDate: defaultDates.toDate,
      });
    }
  }, [filters.dateMode, setFilters, defaultDates]);

  const queryParams = useMemo(() => {
    // Pomocnicza funkcja: tylko prawidlowe wartosci przechodza dalej
    const valid = (v: any) => (v === null || v === "" || v === undefined) ? undefined : v;
    
    // Tablice muszą być albo pełne, albo undefined (nigdy [])
    const validArr = (a?: string[] | null) => (a && a.length > 0) ? a : undefined;

    return {
      fromDate: valid(filters.fromDate) || defaultDates.fromDate,
      toDate: valid(filters.toDate) || defaultDates.toDate,
      // To jest kluczowe dla przychodów:
      transactionType: valid(filters.transactionType), 
      walletIds: validArr(filters.walletIds),
      budgetIds: validArr(filters.budgetIds),
      categoryIds: validArr(filters.categoryIds),
      minAmount: valid(filters.minAmount),
      maxAmount: valid(filters.maxAmount),
      pageSize: valid(filters.pageSize) || 50,
      pageNumber: valid(filters.pageNumber) || 1,
    };
  }, [filters, defaultDates]);

  const { data, isLoading } = useTransactions(queryParams);

  return {
    transactions: data?.transactions ?? [],
    isLoading,
    isDialogOpen,
    setIsDialogOpen,
    handleEdit: ({ transactionId }: { transactionId: string }) => console.log(transactionId),
    handleAddSuccess: () => setIsDialogOpen(false),
  };
};