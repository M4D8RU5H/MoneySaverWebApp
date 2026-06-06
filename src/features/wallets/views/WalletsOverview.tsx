"use client";

import { Plus, Wallet, TrendingUp } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom"; // 1. Import useNavigate

import { useWalletsOverview } from "../hooks/useWalletsOverview";
import { WalletList } from "../components/list/WalletList";
import { CreateWalletForm } from "../components/forms/CreateWalletForm";
import { UpdateWalletForm } from "../components/forms/UpdateWalletForm";
import { StatsCard } from "@/components/ui/statscard";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { formatCurrency } from "@/utils";

export const WalletsOverview = () => {
  const { t } = useTranslation("wallets");
  const navigate = useNavigate(); // 2. Inicjalizacja hooka nawigacji
  
  const {
    // Data
    wallets, totalBalance, commonCurrency, isLoading,
    
    // Create
    isCreateOpen, setIsCreateOpen, handleCreateSuccess,
    
    // Edit
    editingWalletId, setEditingWalletId, handleEditSuccess,
    
    // Actions
    handleDelete
  } = useWalletsOverview();

  // 3. Funkcja przekierowująca
  const handleWalletClick = (walletId: string) => {
    navigate(`/wallets/${walletId}`);
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
            {t("overview.title")}
          </h1>
          <p className="text-sm lg:text-base text-muted-foreground">
            {t("overview.description")}
          </p>
        </div>

        {/* Create Wallet Dialog */}
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 self-start sm:self-center shadow-lg shadow-primary/20 h-11 px-5">
              <Plus className="size-5 stroke-3" />
              {t("overview.actions.add")}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-125 p-6 gap-6 overflow-y-auto max-h-[90vh]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">
                {t("form.title.add")}
              </DialogTitle>
            </DialogHeader>
            <CreateWalletForm onSuccess={handleCreateSuccess} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title={t("overview.stats.total_balance")} 
          amount={formatCurrency(totalBalance, commonCurrency)} 
          changeDescription={t("overview.stats.converted_to", { code: commonCurrency?.code })}
          icon={Wallet}
          isLoading={isLoading}
        />

        <StatsCard 
          title={t("overview.stats.main_currency")} 
          amount={commonCurrency?.code ?? "---"} 
          changeDescription={commonCurrency?.description ?? ""}
          icon={TrendingUp}
          isLoading={isLoading}
        />
      </div>

      {/* Main Content: Wallets List */}
      <div className="flex items-center">
        <h2 className="text-xl font-semibold tracking-tight">
          {t("list.title")} ({wallets.length})
        </h2>
      </div>
      
      <div className="pt-2">
        <WalletList 
          wallets={wallets}
          isLoading={isLoading}
          onEdit={(id) => setEditingWalletId(id)}
          onDelete={(id) => handleDelete(id)}
          onView={handleWalletClick} // 4. Przekazanie funkcji do listy
        />
      </div>

      {/* Edit Wallet Dialog */}
      <Dialog 
        open={!!editingWalletId} 
        onOpenChange={(open) => !open && setEditingWalletId(null)}
      >
        <DialogContent className="sm:max-w-125 p-6 gap-6 overflow-y-auto max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {t("form.title.edit")}
            </DialogTitle>
          </DialogHeader>
          
          {editingWalletId && (
            <UpdateWalletForm 
              walletId={editingWalletId} 
              onSuccess={handleEditSuccess} 
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};