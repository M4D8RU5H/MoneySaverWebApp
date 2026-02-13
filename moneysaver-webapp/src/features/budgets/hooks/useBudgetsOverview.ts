"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom"; // Musisz to dodać
import { useBudgets } from "./api/useBudgets";
import { useDeleteBudget } from "./api/useDeleteBudget";
import { useBudgetFilters } from "../hooks/useBudgetFilters";

export const useBudgetsOverview = () => {
  const navigate = useNavigate();
  const { filters } = useBudgetFilters();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingBudgetId, setEditingBudgetId] = useState<string | null>(null);

  const { data, isLoading } = useBudgets({
    status: filters.status,
    fromDate: filters.fromDate,
    toDate: filters.toDate,
  });

  const { mutate: removeBudget, isPending: isDeleting } = useDeleteBudget();

  // Funkcja nawigacji
  const handleView = (id: string) => {
    navigate(`/budgets/${id}`);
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
    handleDelete: (id: string) => removeBudget({ id }),
    handleView, // <--- PAMIĘTAJ O TYM
    isDeleting,
  };
};