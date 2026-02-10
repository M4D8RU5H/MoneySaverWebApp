"use client";

import { useState, useMemo, useEffect } from "react";
import { useTransactions } from "./useTransactions"; 
import { useTransactionFilters } from "./useTransactionFilters";
import { resolveDateRange, DateRangePreset } from "@/utils";
import { useRemoveTransactions } from "./useRemoveTransactions"; 

export const useTransactionsOverview = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { filters, setFilters } = useTransactionFilters("overview");
  
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  
  const handleClearSelection = () => {
    setSelectedIds([]);
  };

  const { mutate: removeTransactions, isPending: isDeleting } = useRemoveTransactions({
    onSuccess: handleClearSelection
  });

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

  // 2. Fetch transactions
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

  const transactions = data?.transactions ?? [];

  const handleToggleSelection = (transactionId: string) => {
    setSelectedIds((prev) => 
      prev.includes(transactionId) 
        ? prev.filter(id => id !== transactionId) 
        : [...prev, transactionId]
    );
  };

  const handleBulkDelete = () => {
    if (selectedIds.length === 0) return;

    const transactionsToDelete = transactions
      .filter((t) => t.transactionId && t.walletId && selectedIds.includes(t.transactionId))
      .map((t) => ({
        transactionId: t.transactionId as string, // Rzutowanie bezpieczne dzięki filtrowi wyżej
        walletId: t.walletId as string
      }));

    if (transactionsToDelete.length === 0) return;

    removeTransactions(transactionsToDelete);
  };

  const handlePageChange = (newPage: number) => {
    setFilters({ pageNumber: newPage });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEdit = ({ transactionId }: { transactionId: string }) => {
    console.log("Edit transaction:", transactionId);
  };

  const handleAddSuccess = () => {
    setIsDialogOpen(false);
    refetch(); 
  };

  return {
    // List & Data
    transactions,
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

    // Selection actions
    selectedIds,
    isSelectionMode: selectedIds.length > 0,
    handleToggleSelection,
    handleClearSelection,
    handleBulkDelete,
    isDeleting, 
  };
};