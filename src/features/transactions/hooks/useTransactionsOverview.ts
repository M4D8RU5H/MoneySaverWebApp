"use client";

import { useState, useMemo, useEffect } from "react";
import { useTransactions } from "./api/useTransactions"; // Używamy globalnego hooka
import { useTransactionFilters } from "./useTransactionFilters";
import { resolveDateRange, DateRangePreset } from "@/utils";
import { useRemoveTransactions } from "./api/useRemoveTransactions"; // Zakładam, że ten hook istnieje
import { mapToGlobalParams } from "../utils/filter-mappers"; // IMPORTUJEMY MAPER

export const useTransactionsOverview = () => {
  // --- UI State (Modals) ---
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingParams, setEditingParams] = useState<{ 
    transactionId: string; 
    walletId: string 
  } | null>(null);

  // --- Filtering & Selection ---
  const { filters, setFilters } = useTransactionFilters("overview");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  
  const handleClearSelection = () => {
    setSelectedIds([]);
  };

  const { mutate: removeTransactions, isPending: isDeleting } = useRemoveTransactions({
    onSuccess: handleClearSelection
  });

  const defaultDates = useMemo(() => resolveDateRange(DateRangePreset.Last30Days), []);

  // 1. Set default filters in URL if none exist (UX: User sees defaults in URL)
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
  }, [filters.fromDate, filters.toDate, filters.range, defaultDates, setFilters]);

  // 2. Prepare API Params using Mapper (BEST PRACTICE)
  const apiParams = useMemo(() => {
    const mapped = mapToGlobalParams(filters);

    return {
      ...mapped,
      pageNumber: mapped.pageNumber || 1,
      pageSize: mapped.pageSize || 50,
      fromDate: mapped.fromDate || defaultDates.fromDate,
      toDate: mapped.toDate || defaultDates.toDate,
    };
  }, [filters, defaultDates]);

  // 3. Fetch Transactions Data
  const { data, isLoading, isPlaceholderData, refetch } = useTransactions(apiParams);

  const transactions = data?.transactions?? [];

  // --- Action Handlers ---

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
        transactionId: t.transactionId as string,
        walletId: t.walletId as string
      }));

    if (transactionsToDelete.length === 0) return;
    removeTransactions(transactionsToDelete);
  };

  const handlePageChange = (newPage: number) => {
    setFilters({ pageNumber: newPage });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEdit = (params: { transactionId: string; walletId: string }) => {
    setEditingParams(params);
  };

  const handleAddSuccess = () => {
    setIsAddOpen(false);
    refetch(); 
  };

  const handleEditSuccess = () => {
    setEditingParams(null);
    refetch();
  };

  return {
    // List & Data
    transactions,
    totalAmount: data?.totalAmountInCommonCurrency ?? 0, // Dostosuj do nazwy pola z API
    commonCurrency: data?.commonCurrency,
    
    // Pagination & Meta
    isLoading,
    isPlaceholderData, 
    pageNumber: data?.pageNumber ?? 1,
    totalPages: data?.totalPages ?? 1,
    totalCount: data?.totalCount ?? 0,
    hasNextPage: data?.hasNextPage ?? false,
    hasPreviousPage: data?.hasPreviousPage ?? false,

    // UI Actions
    isAddOpen,
    setIsAddOpen,
    editingParams,
    setEditingParams,
    handleEdit,
    handleAddSuccess,
    handleEditSuccess,
    onPageChange: handlePageChange,

    // Selection Actions
    selectedIds,
    isSelectionMode: selectedIds.length > 0,
    handleToggleSelection,
    handleClearSelection,
    handleBulkDelete,
    isDeleting, 
  };
};