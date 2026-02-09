"use client";

import { useState, useMemo, useEffect } from "react";
import { useTransactions } from "./useTransactions"; // Twój hook orval/react-query
import { useTransactionFilters } from "./useTransactionFilters"; // Twój hook do URL
import { resolveDateRange, DateRangePreset } from "@/utils";

export const useTransactionsOverview = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { filters, setFilters } = useTransactionFilters("overview");
  const defaultDates = useMemo(() => resolveDateRange(DateRangePreset.Last30Days), []);

  // 1. Filters default settings
  useEffect(() => {
    if (!filters.fromDate && !filters.toDate && !filters.range) {
        setFilters({
            dateMode: 'presets',
            range: DateRangePreset.Last30Days.toLowerCase(),
            fromDate: defaultDates.fromDate,
            toDate: defaultDates.toDate,
            pageNumber: 1,
            pageSize: 50
        });
    }
  }, [filters, defaultDates, setFilters]);

  // 2. Fetch transactions with applied filters
  const { data, isLoading, isPlaceholderData, refetch } = useTransactions({
    pageNumber: filters.pageNumber || 1,
    pageSize: filters.pageSize || 10,
    fromDate: filters.fromDate || defaultDates.fromDate,
    toDate: filters.toDate || defaultDates.toDate,
    walletIds: filters.walletIds,
    budgetIds: filters.budgetIds,
    categoryIds: filters.categoryIds,
    transactionType: filters.transactionType,
    minAmount: filters.minAmount,
    maxAmount: filters.maxAmount,
  });

  // 3. Pagination handler
  const handlePageChange = (newPage: number) => {
    setFilters({ pageNumber: newPage });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEdit = ({ transactionId }: { transactionId: string }) => {
    console.log("Edit transaction:", transactionId);
    // Tutaj logika otwierania modala edycji
  };

  const handleAddSuccess = () => {
    setIsDialogOpen(false);
    refetch(); 
  };

  return {
    // List of transactions
    transactions: data?.transactions ?? [],
    
    // Stats
    totalAmount: data?.totalAmountInCommonCurrency ?? 0,
    commonCurrency: data?.commonCurrency,
    
    // Pagination & meta
    isLoading,
    isPlaceholderData, 
    pageNumber: data?.pageNumber ?? 1,
    totalPages: data?.totalPages ?? 1,
    totalCount: data?.totalCount ?? 0,
    hasNextPage: data?.hasNextPage ?? false,
    hasPreviousPage: data?.hasPreviousPage ?? false,

    // UI actions
    isDialogOpen,
    setIsDialogOpen,
    handleEdit,
    handleAddSuccess,
    onPageChange: handlePageChange,
  };
};