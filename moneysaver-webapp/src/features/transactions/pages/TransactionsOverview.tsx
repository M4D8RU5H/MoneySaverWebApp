"use client";

import { Plus, History, Banknote, Trash2, X } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { StatsCard } from "@/components/ui/statscard"; 
import { TransactionList } from "../components/TransactionList";
import { AddTransactionForm } from "../components/AddTransactionForm";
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
    // Dane
    transactions,
    totalAmount,
    commonCurrency,
    
    // Paginacja
    isLoading,
    pageNumber,
    totalPages,
    hasNextPage,
    hasPreviousPage,
    onPageChange,
    
    // Akcje
    isDialogOpen,
    setIsDialogOpen,
    handleEdit,
    handleAddSuccess,

    // Selekcja
    selectedIds,
    handleToggleSelection,
    handleBulkDelete,
    handleClearSelection,
    isDeleting,
    isSelectionMode
  } = useTransactionsOverview();

  return (
    <div className="space-y-8 pb-10">
      
      {/* 1. HEADER (Dynamic) */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between h-14 transition-all duration-300">
        
        {isSelectionMode ? (
          /* SELECTION MODE */
          <div className="flex w-full items-center justify-between rounded-xl border border-primary/20 bg-primary/5 px-4 py-2 animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={handleClearSelection}
                className="h-8 w-8 text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </Button>
              <div className="flex flex-col">
                 <span className="font-semibold text-primary text-sm sm:text-base">
                    {t("transactions:overview.selected_count", { count: selectedIds.length })}
                 </span>
              </div>
            </div>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm" className="gap-2 shadow-sm" disabled={isDeleting}>
                  <Trash2 className="size-4" />
                  <span className="hidden sm:inline">{t("transactions:overview.actions.delete")}</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    {t("transactions:list.actions.delete_confirm.title")}
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    {t("transactions:list.actions.delete_confirm.description_bulk", { count: selectedIds.length })}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>{t("common:actions.cancel", "Anuluj")}</AlertDialogCancel>
                  <AlertDialogAction 
                    onClick={handleBulkDelete} 
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    {t("common:actions.confirm_delete")}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        ) : (
          /* DEFAULT MODE */
          <>
            <div className="animate-in fade-in">
              <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
                {t("transactions:overview.title")}
              </h1>
              <p className="flex items-center gap-2 text-sm text-muted-foreground lg:text-base">
                <History className="size-4" />
                {t("transactions:overview.subtitle")}
              </p>
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="h-11 gap-2 self-start px-5 shadow-lg shadow-primary/20 sm:self-center animate-in fade-in">
                  <Plus className="size-5 stroke-3" />
                  {t("transactions:overview.actions.add")}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] gap-6 overflow-y-auto p-6 sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold">
                    {t("transactions:form.title.add")}
                  </DialogTitle>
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
          changeDescription={
            commonCurrency 
              ? t("transactions:overview.stats.in_currency", { code: commonCurrency.code })
              : undefined
          }
          icon={Banknote}
          isLoading={isLoading}
        />
      </div>

      {/* 3. FILTERS */}
      <div className="rounded-xl border bg-card/50 p-4 shadow-sm">
        <TransactionFilterBar 
          keyPrefix="overview" 
          typeMode="optional"
        />
      </div>

      {/* 4. LIST & PAGINATION */}
      <div className="min-h-100 flex flex-col justify-between">
        <TransactionList
          transactions={transactions}
          isLoading={isLoading}
          onEdit={handleEdit} 
          selectedIds={selectedIds}
          onToggleSelection={handleToggleSelection}
        />

        <PaginationBar 
          currentPage={pageNumber}
          totalPages={totalPages}
          hasNextPage={hasNextPage}
          hasPreviousPage={hasPreviousPage}
          onPageChange={onPageChange}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};