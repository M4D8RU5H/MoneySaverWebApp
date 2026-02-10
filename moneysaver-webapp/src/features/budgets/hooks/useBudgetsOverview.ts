"use client";

import { useState } from "react";
import { useBudgets } from "./api/useBudgets";
import { useDeleteBudget } from "./api/useDeleteBudget";

export const useBudgetsOverview = () => {
  // --- UI State ---
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingBudgetId, setEditingBudgetId] = useState<string | null>(null);

  // --- Data Fetching ---
  const { data, isLoading } = useBudgets();

  // --- Mutations ---
  const { mutate: removeBudget, isPending: isDeleting } = useDeleteBudget();

  // --- Handlers ---
  const handleCreateSuccess = () => {
    setIsCreateOpen(false);
  };

  const handleEditSuccess = () => {
    setEditingBudgetId(null);
  };

  const handleDelete = (id: string) => {
    removeBudget({ id });
  };

  return {
    // Data
    budgets: data?.budgets ?? [],
    totalLimit: data?.totalLimitInCommonCurrency ?? 0,
    totalSpent: data?.totalSpentAmountInCommonCurrency ?? 0,
    commonCurrency: data?.commonCurrency,
    isLoading,

    // Create Modal
    isCreateOpen,
    setIsCreateOpen,
    handleCreateSuccess,

    // Edit Modal
    editingBudgetId,
    setEditingBudgetId,
    handleEditSuccess,

    // Actions
    handleDelete,
    isDeleting,
  };
};