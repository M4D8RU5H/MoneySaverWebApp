"use client";

import { useState } from "react";
import { useWallets } from "./api/useWallets";
import { useDeleteWallet } from "./api/useDeleteWallet";

export const useWalletsOverview = () => {
  // --- UI State ---
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingWalletId, setEditingWalletId] = useState<string | null>(null);

  // --- Data Fetching ---
  const { data, isLoading } = useWallets();

  // --- Mutations ---
  // The mutation hook already handles toast success & data invalidation
  const { mutate: removeWallet, isPending: isDeleting } = useDeleteWallet();

  // --- Handlers ---
  const handleCreateSuccess = () => {
    setIsCreateOpen(false);
  };

  const handleEditSuccess = () => {
    setEditingWalletId(null);
  };

  const handleDelete = (id: string) => {
    removeWallet({ id });
  };

  return {
    // Data
    wallets: data?.wallets ?? [],
    totalBalance: data?.totalBalanceInCommonCurrency ?? 0,
    commonCurrency: data?.commonCurrency,
    isLoading,
    
    // Create Modal
    isCreateOpen,
    setIsCreateOpen,
    handleCreateSuccess,

    // Edit Modal
    editingWalletId,
    setEditingWalletId,
    handleEditSuccess,

    // Actions
    handleDelete,
    isDeleting,
  };
};