"use client";

import { Plus, History, Banknote, ListFilter } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { StatsCard } from "@/components/ui/statscard"; // Twój istniejący komponent

import { TransactionList } from "../components/TransactionList";
import { AddTransactionForm } from "../components/AddTransactionForm";
import { TransactionFilterBar } from "../components/TransactionFilterBar";
import { PaginationBar } from "@/components/common/PaginationBar"; // Nowy komponent
import { useTransactionsOverview } from "../hooks/useTransactionsOverview";
import { formatCurrency } from "@/utils"; // Twoja funkcja formatująca

export const TransactionsOverview = () => {
  const { t } = useTranslation(["transactions", "common"]);
  
  const {
    // Dane
    transactions,
    totalAmount,
    commonCurrency,
    totalCount,
    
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
  } = useTransactionsOverview();

  return (
    <div className="space-y-8 pb-10">
      
      {/* 1. HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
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
            <Button className="h-11 gap-2 self-start px-5 shadow-lg shadow-primary/20 sm:self-center">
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

      {/* 3. FILTERS*/}
      <div className="rounded-xl border bg-card/50 p-4 shadow-sm">
        <TransactionFilterBar 
          keyPrefix="overview" 
          typeMode="optional"
        />
      </div>

      {/* 4. LIST & PAGINATION*/}
      <div className="min-h-100 flex flex-col justify-between">
        <TransactionList
          transactions={transactions}
          isLoading={isLoading}
          onEdit={handleEdit} 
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