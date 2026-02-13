"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBudgets } from "./api/useBudgets";
import { useDeleteBudget } from "./api/useDeleteBudget";
import { useCompleteBudget } from "./api/useCompleteBudget"; // Import nowego hooka
import { useBudgetFilters } from "../hooks/useBudgetFilters";

export const useBudgetsOverview = () => {
  const navigate = useNavigate();
  const { filters } = useBudgetFilters();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingBudgetId, setEditingBudgetId] = useState<string | null>(null);

  // Dane z API
  const { data, isLoading } = useBudgets({
    status: filters.status,
    fromDate: filters.fromDate,
    toDate: filters.toDate,
  });

  // Mutacje
  const { mutate: removeBudget } = useDeleteBudget();
  const { mutate: completeBudget } = useCompleteBudget();

  // Handlers
  const handleView = (id: string) => {
    navigate(`/budgets/${id}`);
  };

  const handleDelete = (id: string) => {
    removeBudget({ id });
  };

  const handleComplete = (id: string) => {
    completeBudget({ id });
  };

  return {
    budgets: data?.budgets ?? [],
    totalLimit: data?.totalLimitInCommonCurrency ?? 0,
    totalSpent: data?.totalSpentAmountInCommonCurrency ?? 0,
    commonCurrency: data?.commonCurrency,
    isLoading,
    isCreateOpen,
    setIsCreateOpen,
    editingBudgetId,
    setEditingBudgetId,
    handleDelete,
    handleView,
    handleComplete, // Przekazujemy nową funkcję
  };
};