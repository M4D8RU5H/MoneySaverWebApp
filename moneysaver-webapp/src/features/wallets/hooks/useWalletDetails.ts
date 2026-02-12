"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

// API
import { useWallet } from "../hooks/api/useWallet";
import { useWalletTransactions } from "@/features/transactions/hooks/api/useWalletTransactions";
import { useDeleteWallet } from "../hooks/api/useDeleteWallet";
import { useRemoveTransactions } from "@/features/transactions/hooks/api/useRemoveTransactions";

// Filters
import { useTransactionFilters } from "@/features/transactions/hooks/useTransactionFilters";
import { mapToWalletParams } from "@/features/transactions/utils/filter-mappers";
import { resolveDateRange, DateRangePreset } from "@/utils";

export const useWalletDetails = (walletId: string) => {
  const { t } = useTranslation(["wallets", "transactions", "common"]);
  const navigate = useNavigate();

  // --- States ---
  const [isAddTransactionOpen, setIsAddTransactionOpen] = useState(false);
  const [isEditWalletOpen, setIsEditWalletOpen] = useState(false);
  const [editingTransactionParams, setEditingTransactionParams] = useState<{ 
    transactionId: string; 
    walletId: string 
  } | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // --- Filters ---
  const { filters, setFilters } = useTransactionFilters(`wallet_${walletId}`);
  const defaultDates = useMemo(() => resolveDateRange(DateRangePreset.Last30Days), []);

  useEffect(() => {
    if (!filters.fromDate && !filters.toDate && !filters.range) {
      setFilters({
        dateMode: "presets",
        range: DateRangePreset.Last30Days,
        fromDate: defaultDates.fromDate,
        toDate: defaultDates.toDate,
        pageNumber: 1,
        pageSize: 50,
      });
    }
  }, [filters, defaultDates, setFilters]);

  const transactionParams = useMemo(() => {
    const mapped = mapToWalletParams(filters);
    return {
      ...mapped,
      fromDate: mapped.fromDate || defaultDates.fromDate,
      toDate: mapped.toDate || defaultDates.toDate,
    };
  }, [filters, defaultDates]);

  // --- Data ---
  const { data: wallet, isLoading: isWalletLoading } = useWallet(walletId);
  const { 
    data: transactionsData, 
    isLoading: isTransactionsLoading, 
    refetch: refetchTransactions 
  } = useWalletTransactions(walletId, transactionParams);

  // --- Mutations ---
  const { mutate: deleteWallet, isPending: isDeletingWallet } = useDeleteWallet();
  const { mutate: removeTransactions, isPending: isDeletingTransactions } = useRemoveTransactions({
    onSuccess: () => {
      setSelectedIds([]);
      refetchTransactions();
    }
  });

  // --- Handlers ---
  const handleDeleteWallet = useCallback(() => {
    deleteWallet({ id: walletId }, { onSuccess: () => navigate("/wallets") });
  }, [walletId, deleteWallet, navigate]);

  const handleBulkDeleteTransactions = useCallback(() => {
    if (selectedIds.length === 0) return;
    removeTransactions(selectedIds.map(id => ({ transactionId: id, walletId })));
  }, [selectedIds, walletId, removeTransactions]);

  const handleToggleSelection = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return {
    t,
    wallet,
    transactions: transactionsData?.transactions ?? [],
    currency: wallet?.currency,
    pagination: {
      totalCount: transactionsData?.totalCount ?? 0,
      totalPages: transactionsData?.totalPages ?? 1,
      pageNumber: transactionsData?.pageNumber ?? 1,
      hasNextPage: transactionsData?.hasNextPage ?? false,
      hasPreviousPage: transactionsData?.hasPreviousPage ?? false,
    },
    isLoading: isWalletLoading || isTransactionsLoading,
    isDeletingWallet,
    isDeletingTransactions,
    isAddTransactionOpen, setIsAddTransactionOpen,
    isEditWalletOpen, setIsEditWalletOpen,
    editingTransactionParams, setEditingTransactionParams,
    selectedIds,
    isSelectionMode: selectedIds.length > 0,
    handleDeleteWallet,
    handleBulkDeleteTransactions,
    handleToggleSelection,
    handleClearSelection: () => setSelectedIds([]),
    onPageChange: (page: number) => setFilters({ pageNumber: page }),
    refetchTransactions,
  };
};