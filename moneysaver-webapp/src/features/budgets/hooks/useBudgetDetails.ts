"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

// API Hooks
import { useGetBudget } from "@/api/generated/budgets/budgets";
import { useBudgetTransactions } from "@/features/transactions/hooks/api/useBudgetTransactions";
import { useDeleteBudget } from "../hooks/api/useDeleteBudget";
import { useRemoveTransactions } from "@/features/transactions/hooks/api/useRemoveTransactions";

// Filters & Utils
import { useTransactionFilters } from "@/features/transactions/hooks/useTransactionFilters";
import { mapToBudgetParams } from "@/features/transactions/utils/filter-mappers";

export const useBudgetDetails = (budgetId: string) => {
  const { t } = useTranslation(["budgets", "transactions", "common"]);
  const navigate = useNavigate();

  // --- UI States ---
  const [isAddTransactionOpen, setIsAddTransactionOpen] = useState(false);
  const [isEditBudgetOpen, setIsEditBudgetOpen] = useState(false);
  const [editingTransactionParams, setEditingTransactionParams] = useState<{ 
    transactionId: string; 
    walletId: string 
  } | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // --- State do kontroli inicjalizacji filtrów ---
  // Przechowujemy ID budżetu, dla którego ostatnio ustawiliśmy filtry.
  // Dzięki temu zrobimy to tylko raz na wejście.
  const [initializedBudgetId, setInitializedBudgetId] = useState<string | null>(null);

  // --- Data Fetching (Budget) ---
  const { data: budget, isLoading: isBudgetLoading, refetch: refetchBudget } = useGetBudget(budgetId);

  // --- Filter Logic ---
  const { filters, setFilters } = useTransactionFilters(`budget_${budgetId}`);

  useEffect(() => {
    // 1. Jeśli budżet się nie załadował, czekamy.
    if (!budget) return;

    // 2. Jeśli już ustawiliśmy filtry dla TEGO budżetu, nie rób tego ponownie.
    // To pozwala użytkownikowi zmieniać daty do woli.
    if (initializedBudgetId === budgetId) return;

    // 3. Ustawiamy filtry startowe (tylko raz)
    setFilters({
      dateMode: "range",
      range: "custom",   
      fromDate: budget.startDate,
      toDate: budget.endDate,
      pageNumber: 1,
      pageSize: 50,
    });

    // 4. Oznaczamy ten budżet jako "zainicjowany"
    setInitializedBudgetId(budgetId);

  }, [budget, budgetId, initializedBudgetId, setFilters]);

  const transactionParams = useMemo(() => {
    return mapToBudgetParams(filters);
  }, [filters]);

  // --- Data Fetching (Transactions) ---
  const { 
    data: transactionsData, 
    isLoading: isTransactionsLoading, 
    refetch: refetchTransactions 
  } = useBudgetTransactions(budgetId, transactionParams);

  // --- Mutations ---
  const { mutate: deleteBudget, isPending: isDeletingBudget } = useDeleteBudget();
  const { mutate: removeTransactions, isPending: isDeletingTransactions } = useRemoveTransactions({
    onSuccess: () => {
      setSelectedIds([]);
      refetchTransactions();
      refetchBudget(); 
    }
  });

  // --- Handlers ---
  const handleDeleteBudget = useCallback(() => {
    deleteBudget({ id: budgetId }, { onSuccess: () => navigate("/budgets") });
  }, [budgetId, deleteBudget, navigate]);

  const handleBulkDeleteTransactions = useCallback(() => {
    if (selectedIds.length === 0) return;
    const toDelete = selectedIds.map(id => ({
      transactionId: id,
      walletId: transactionsData?.transactions?.find(t => t.transactionId === id)?.walletId ?? ""
    }));
    removeTransactions(toDelete);
  }, [selectedIds, transactionsData, removeTransactions]);

  return {
    t,
    budget,
    transactions: transactionsData?.transactions ?? [],
    currency: budget?.currency,
    pagination: {
      totalCount: transactionsData?.totalCount ?? 0,
      totalPages: transactionsData?.totalPages ?? 1,
      pageNumber: transactionsData?.pageNumber ?? 1,
      hasNextPage: transactionsData?.hasNextPage ?? false,
      hasPreviousPage: transactionsData?.hasPreviousPage ?? false,
    },
    isLoading: isBudgetLoading || isTransactionsLoading,
    isDeletingBudget,
    isDeletingTransactions,
    isAddTransactionOpen, setIsAddTransactionOpen,
    isEditBudgetOpen, setIsEditBudgetOpen,
    editingTransactionParams, setEditingTransactionParams,
    selectedIds,
    isSelectionMode: selectedIds.length > 0,
    handleDeleteBudget,
    handleBulkDeleteTransactions,
    handleToggleSelection: (id: string) => setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]),
    handleClearSelection: () => setSelectedIds([]),
    onPageChange: (page: number) => setFilters({ pageNumber: page }),
    refreshAll: () => { refetchBudget(); refetchTransactions(); }
  };
};