"use client";

import { Plus, History, Scale, Trash2, X } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { StatsCard } from "@/components/ui/statscard"; 
import { TransactionList } from "../components/list/TransactionList";
import { AddTransactionForm } from "../components/forms/AddTransactionForm";
import { UpdateTransactionForm } from "../components/forms/UpdateTransactionForm";
import { TransactionFilterBar } from "../components/TransactionFilterBar";
import { PaginationBar } from "@/components/common/PaginationBar";
import { useTransactionsOverview } from "../hooks/useTransactionsOverview";
import { formatCurrency } from "@/utils";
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

export const TransactionsOverview = () => {
  const { t } = useTranslation(["transactions", "common"]);
  
  const {
    // Data & Pagination
    transactions, totalAmount, commonCurrency,
    isLoading, pageNumber, totalPages, hasNextPage, hasPreviousPage, onPageChange,
    
    // Add Dialog
    isAddOpen, setIsAddOpen, handleAddSuccess, 

    // Edit Dialog
    editingParams, setEditingParams, handleEditSuccess,

    // Selection & Deletion
    selectedIds, handleToggleSelection, handleBulkDelete, handleClearSelection,
    isDeleting, isSelectionMode
  } = useTransactionsOverview();

  return (
    <div className="space-y-6 lg:space-y-8 pb-10">
      
      {/* 1. HEADER & ADD DIALOG - Design identyczny jak w WalletsOverview */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        
        {isSelectionMode ? (
          /* DELETE MODE */
          <div className="flex w-full items-center justify-between rounded-xl border border-primary/20 bg-primary/5 px-4 py-2 animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={handleClearSelection} className="h-8 w-8">
                <X className="size-4" />
              </Button>
              <span className="font-semibold text-primary text-sm">
                {t("transactions:overview.selected_count", { count: selectedIds.length })}
              </span>
            </div>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm" className="gap-2" disabled={isDeleting}>
                  <Trash2 className="size-4" />
                  <span className="hidden sm:inline">{t("transactions:overview.actions.delete")}</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>{t("transactions:list.actions.delete_confirm.title")}</AlertDialogTitle>
                  <AlertDialogDescription>
                    {t("transactions:list.actions.delete_confirm.description_bulk", { count: selectedIds.length })}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>{t("common:actions.cancel")}</AlertDialogCancel>
                  <AlertDialogAction onClick={handleBulkDelete} className="bg-destructive hover:bg-destructive/90 text-white">
                    {t("common:actions.confirm_delete")}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        ) : (
          /* DEFAULT MODE */
          <>
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
                {t("transactions:overview.title")}
              </h1>
              <p className="text-sm lg:text-base text-muted-foreground">
                {t("transactions:overview.subtitle")}
              </p>
            </div>

            {/* ADD TRANSACTION DIALOG */}
            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 self-start sm:self-center shadow-lg shadow-primary/20 h-11 px-5">
                  <Plus className="size-5 stroke-3" />
                  {t("transactions:overview.actions.add")}
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-125 p-6 gap-6 overflow-y-auto max-h-[90vh]">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold">{t("transactions:form.title.add")}</DialogTitle>
                </DialogHeader>
                <AddTransactionForm onSuccess={handleAddSuccess} />
              </DialogContent>
            </Dialog>
          </>
        )}
      </div>

      {/* 2. STATS */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title={t("transactions:overview.stats.total_amount")} 
          amount={formatCurrency(totalAmount, commonCurrency)} 
          changeDescription={t("transactions:overview.stats.converted_to", { code: commonCurrency?.code })}
          icon={Scale}
          isLoading={isLoading}
        />
      </div>

      {/* 3. FILTERS */}
      <div className="rounded-xl border bg-card/50 p-4 shadow-sm">
        <TransactionFilterBar keyPrefix="overview" typeMode="optional" />
      </div>

      {/* 4. LIST & PAGINATION */}
      <div className="min-h-100 flex flex-col justify-between">
        <TransactionList
          transactions={transactions}
          isLoading={isLoading}
          onEdit={(params) => setEditingParams(params)}
          selectedIds={selectedIds}
          onToggleSelection={handleToggleSelection}
        />

        <div className="pt-6">
          <PaginationBar 
            currentPage={pageNumber} totalPages={totalPages}
            hasNextPage={hasNextPage} hasPreviousPage={hasPreviousPage}
            onPageChange={onPageChange} isLoading={isLoading}
          />
        </div>
      </div>

      {/* --- EDIT TRANSACTION DIALOG --- */}
      <Dialog 
        open={!!editingParams} 
        onOpenChange={(open) => !open && setEditingParams(null)}
      >
        <DialogContent className="sm:max-w-125 p-6 gap-6 overflow-y-auto max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {t("transactions:form.title.edit")}
            </DialogTitle>
          </DialogHeader>
          
          {editingParams && (
            <UpdateTransactionForm 
              walletId={editingParams.walletId}
              transactionId={editingParams.transactionId}
              onSuccess={handleEditSuccess}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};