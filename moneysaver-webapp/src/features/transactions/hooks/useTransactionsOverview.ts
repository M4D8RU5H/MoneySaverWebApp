"use client";

import { useState, useMemo, useEffect } from "react";
import { useTransactions } from "./useTransactions";
import { useTransactionFilters } from "./useTransactionFilters";
import { resolveDateRange, DateRangePreset } from "@/utils";

export const useTransactionsOverview = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { filters, setFilters } = useTransactionFilters("overview");

  // Wyliczamy domyślne daty dla "Ostatnie 30 dni"
  const defaultDates = useMemo(() => resolveDateRange(DateRangePreset.Last30Days), []);

  useEffect(() => {
    if (!filters.fromDate && !filters.toDate && filters.range) {
      const { fromDate, toDate } = resolveDateRange(filters.range as any);
      if (fromDate && toDate) {
        setFilters({ fromDate, toDate });
      }
    } else if (!filters.fromDate && !filters.toDate && !filters.range) {
        setFilters({
            dateMode: 'presets',
            range: DateRangePreset.Last30Days.toLowerCase(),
            fromDate: defaultDates.fromDate,
            toDate: defaultDates.toDate
        });
    }
  }, [filters.range, filters.fromDate, filters.toDate, defaultDates, setFilters]);

  const { data, isLoading, refetch } = useTransactions({
    pageNumber: filters.pageNumber,
    pageSize: filters.pageSize,
    fromDate: filters.fromDate || defaultDates.fromDate,
    toDate: filters.toDate || defaultDates.toDate,
    walletIds: filters.walletIds,
    budgetIds: filters.budgetIds,
    categoryIds: filters.categoryIds,
    transactionType: filters.transactionType,
    minAmount: filters.minAmount,
    maxAmount: filters.maxAmount,
  });

  // --- POPRAWKA TUTAJ ---
  // Zmieniono sygnaturę funkcji, aby przyjmowała obiekt zamiast samego stringa
  const handleEdit = ({ transactionId, walletId }: { transactionId: string; walletId: string }) => {
    console.log("Edit transaction:", transactionId, "Wallet:", walletId);
    // Tutaj logika otwierania dialogu edycji, np.:
    // setEditingTransaction({ id: transactionId, walletId });
    // setIsDialogOpen(true);
  };

  const handleAddSuccess = () => {
    setIsDialogOpen(false);
    refetch();
  };

  return {
    transactions: data?.transactions ?? [],
    isLoading,
    isDialogOpen,
    setIsDialogOpen,
    handleEdit,
    handleAddSuccess,
    pageNumber: data?.pageNumber,
    totalPages: data?.totalPages,
    totalCount: data?.totalCount,
  };
};