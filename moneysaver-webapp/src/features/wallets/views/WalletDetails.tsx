"use client";

import { 
  ArrowLeft, MoreVertical, Pencil, Trash2, Plus, 
  Wallet as WalletIcon, X, History, Scale, Coins, 
  FileText
} from "lucide-react";
import { Link } from "react-router-dom";

// UI Components
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle, 
  AlertDialogTrigger 
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { StatsCard } from "@/components/ui/statscard";

// Feature Components
import { TransactionFilterBar } from "@/features/transactions/components/TransactionFilterBar";
import { TransactionList } from "@/features/transactions/components/list/TransactionList";
import { AddTransactionForm } from "@/features/transactions/components/forms/AddTransactionForm";
import { UpdateTransactionForm } from "@/features/transactions/components/forms/UpdateTransactionForm";
import { UpdateWalletForm } from "../components/forms/UpdateWalletForm";
import { PaginationBar } from "@/components/common/PaginationBar";

// Hook & Utils
import { useWalletDetails } from "../hooks/useWalletDetails";
import { formatCurrency } from "@/utils";

export const WalletDetails = ({ walletId }: { walletId: string }) => {
  const {
    t,
    wallet,
    transactions,
    currency,
    pagination,
    isLoading,
    isDeletingWallet,
    isDeletingTransactions,
    isAddTransactionOpen, setIsAddTransactionOpen,
    isEditWalletOpen, setIsEditWalletOpen,
    editingTransactionParams, setEditingTransactionParams,
    selectedIds,
    isSelectionMode,
    handleDeleteWallet,
    handleBulkDeleteTransactions,
    handleToggleSelection,
    handleClearSelection,
    onPageChange,
    refetchTransactions
  } = useWalletDetails(walletId);

  const walletName = wallet?.name ?? t("wallets:common.loading", "Ładowanie...");
  const walletColor = wallet?.colorHex ?? "#000000";

  return (
    <div className="space-y-6 lg:space-y-8 pb-10">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col gap-4">
        <Link 
          to="/wallets" 
          className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors w-fit"
        >
          <ArrowLeft className="size-4" />
          {t("wallets:details.back_to_list")}
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div 
              className="size-12 rounded-xl flex items-center justify-center shadow-sm"
              style={{ backgroundColor: `${walletColor}20`, color: walletColor }}
            >
              <WalletIcon className="size-6" />
            </div>
            
            <div className="flex flex-col gap-1.5"> {/* Kontener pionowy z małym odstępem */}
              <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
                {walletName}
              </h1>
              
              {wallet?.description && (
                <p className="text-sm text-muted-foreground flex items-start gap-2 max-w-2xl leading-relaxed">
                  <FileText className="size-4 mt-0.5 shrink-0 opacity-50" />
                  {wallet.description}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Add Transaction */}
            <Dialog open={isAddTransactionOpen} onOpenChange={setIsAddTransactionOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 shadow-lg shadow-primary/20">
                  <Plus className="size-4" />
                  <span className="hidden sm:inline">{t("transactions:overview.actions.add")}</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-125">
                <DialogHeader>
                  <DialogTitle>{t("transactions:form.title.add")}</DialogTitle>
                </DialogHeader>
                <AddTransactionForm 
                  onSuccess={() => { setIsAddTransactionOpen(false); refetchTransactions(); }} 
                  defaultWalletId={walletId} 
                />
              </DialogContent>
            </Dialog>

            {/* Wallet Options */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <MoreVertical className="size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setIsEditWalletOpen(true)}>
                  <Pencil className="size-4 mr-2" /> 
                  {t("wallets:list.actions.edit")}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive focus:text-destructive">
                      <Trash2 className="size-4 mr-2" /> 
                      {t("wallets:list.actions.delete")}
                    </DropdownMenuItem>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>{t("wallets:delete_confirm.title")}</AlertDialogTitle>
                      <AlertDialogDescription>
                        {t("wallets:delete_confirm.description", { name: walletName })}
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>{t("wallets:delete_confirm.cancel")}</AlertDialogCancel>
                      <AlertDialogAction 
                        onClick={handleDeleteWallet} 
                        className="bg-destructive hover:bg-destructive/90"
                        disabled={isDeletingWallet}
                      >
                        {t("wallets:delete_confirm.confirm")}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* --- STATS GRID --- */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-3">
        <StatsCard 
          title={t("wallets:details.initial_balance")}
          amount={formatCurrency(wallet?.initialBalance ?? 0, currency)}
          icon={History}
          isLoading={isLoading}
        />
        <StatsCard 
          title={t("wallets:form.currency.label")}
          amount={currency?.code ?? "---"}
          changeDescription={currency?.code ?? ""}
          icon={Coins}
          isLoading={isLoading}
        />
        <StatsCard 
          title={t("wallets:details.current_balance")}
          amount={formatCurrency(wallet?.currentBalance ?? 0, currency)}
          icon={Scale}
          isLoading={isLoading}
          className="bg-primary/5 ring-1 ring-primary/20"
        />
      </div>

      {/* --- TRANSACTIONS SECTION --- */}
      <div className="space-y-4">
        <div className="rounded-xl border bg-card/50 p-4 shadow-sm">
           <TransactionFilterBar 
             keyPrefix={`wallet_${walletId}`}
             include={["date", "date:presets", "date:month", "date:range", "type", "category", "budget", "amount"]} 
           />
        </div>

        {/* Selection Mode Actions */}
        {isSelectionMode && (
           <div className="flex items-center justify-between rounded-xl border border-primary/20 bg-primary/5 px-4 py-2 animate-in fade-in">
              <div className="flex items-center gap-3">
                 <Button variant="ghost" size="icon" onClick={handleClearSelection} className="h-8 w-8">
                    <X className="size-4" />
                 </Button>
                 <span className="font-semibold text-primary text-sm">
                    {t("transactions:overview.selected_count", { count: selectedIds.length })}
                 </span>
              </div>
              <Button 
                variant="destructive" 
                size="sm" 
                className="gap-2" 
                onClick={handleBulkDeleteTransactions}
                disabled={isDeletingTransactions}
              >
                 <Trash2 className="size-4" /> 
                 {t("wallets:list.actions.delete")}
              </Button>
           </div>
        )}

        <div className="min-h-100 flex flex-col justify-between">
           <TransactionList 
              transactions={transactions}
              isLoading={isLoading}
              onEdit={setEditingTransactionParams}
              selectedIds={selectedIds}
              onToggleSelection={handleToggleSelection}
           />
           
           <PaginationBar 
              currentPage={pagination.pageNumber}
              totalPages={pagination.totalPages}
              onPageChange={onPageChange}
              isLoading={isLoading}
              hasNextPage={pagination.hasNextPage}
              hasPreviousPage={pagination.hasPreviousPage}
           />
        </div>
      </div>

      {/* --- EDIT WALLET MODAL --- */}
      <Dialog open={isEditWalletOpen} onOpenChange={setIsEditWalletOpen}>
        <DialogContent className="sm:max-w-125 p-6 overflow-y-auto max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>{t("wallets:form.title.edit")}</DialogTitle>
          </DialogHeader>
          <UpdateWalletForm 
            walletId={walletId} 
            onSuccess={() => setIsEditWalletOpen(false)} 
          />
        </DialogContent>
      </Dialog>

      {/* --- EDIT TRANSACTION MODAL --- */}
      <Dialog 
        open={!!editingTransactionParams} 
        onOpenChange={(v) => !v && setEditingTransactionParams(null)}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-125">
          <DialogHeader>
            <DialogTitle>{t("transactions:form.title.edit")}</DialogTitle>
          </DialogHeader>
          {editingTransactionParams && (
            <UpdateTransactionForm 
              {...editingTransactionParams}
              onSuccess={() => { setEditingTransactionParams(null); refetchTransactions(); }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};