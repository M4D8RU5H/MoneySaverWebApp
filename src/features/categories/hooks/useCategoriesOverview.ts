"use client";

import { useState } from "react";
import { useCategories } from "./api/useCategories"; // Ensure this hook exists and supports filtering by type
import { useDeleteCategory } from "./api/useDeleteCategory"; // Ensure this hook exists
import { TransactionType } from "@/api/generated/models";

export const useCategoriesOverview = () => {
  // --- UI State ---
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  
  // State for the active tab (Expense vs Income)
  const [activeTab, setActiveTab] = useState<TransactionType>(TransactionType.Expense);

  // --- Data Fetching ---
  // We fetch categories based on the active tab to optimize data loading
  const { data, isLoading, isError } = useCategories({ type: activeTab });

  // --- Mutations ---
  const { mutate: removeCategory, isPending: isDeleting } = useDeleteCategory();

  // --- Handlers ---
  const handleCreateSuccess = () => {
    setIsCreateOpen(false);
  };

  const handleEditSuccess = () => {
    setEditingCategoryId(null);
  };

  const handleDelete = (id: string) => {
    removeCategory({ id });
  };

  return {
    // Data
    categories: data?.categories ?? [],
    isLoading,
    isError,
    
    // Tabs
    activeTab,
    setActiveTab,
    
    // Create Modal
    isCreateOpen,
    setIsCreateOpen,
    handleCreateSuccess,

    // Edit Modal
    editingCategoryId,
    setEditingCategoryId,
    handleEditSuccess,

    // Actions
    handleDelete,
    isDeleting,
  };
};