"use client";

import {
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  CreditCard,
  Plus,
  MoreVertical,
  Settings2,
} from "lucide-react";
import { useTranslation } from "react-i18next";

// UI Components
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { StatsCard } from "@/components/ui/statscard";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

// Feature Components
import { AddTransactionForm } from "@/features/transactions/components/forms/AddTransactionForm";
import { UpdateTransactionForm } from "@/features/transactions/components/forms/UpdateTransactionForm"; 
import { TransactionList } from "@/features/transactions/components/list/TransactionList";
import { TransactionFilterBar } from "@/features/transactions/components/TransactionFilterBar";
import { CategoryStructureChart } from "@/features/reports/components/CategoryStructureChart";

// Hooks
import { useDashboardOverview } from "../hooks/useDashboardOverview";

export const DashboardOverview = () => {
  const { t } = useTranslation(["dashboard", "transactions", "common", "reports"]);
  
  const {
    // Data
    balance,
    cashFlow,
    budget,
    transactions,
    isLoading,
    isTransactionsLoading,
    
    // Charts & Labels
    chartType,
    chartTitle,
    chartParams,
    reportDateLabel,
    recentDateLabel,
    
    // UI State & Actions
    isDialogOpen,
    setIsDialogOpen,
    handleAddSuccess, // Teraz TypeScript nie powinien zgłaszać błędu
    
    editingParams,
    setEditingParams,
    handleEdit,
    handleEditSuccess
  } = useDashboardOverview();

  return (
    <div className="flex h-auto flex-col space-y-6 overflow-visible p-1 lg:h-[calc(100vh-120px)] lg:space-y-8 lg:overflow-hidden">
      
      {/* --- HEADER --- */}
      <div className="flex shrink-0 flex-col gap-4 px-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
            {t("dashboard:header.title")}
          </h1>
          <p className="text-sm text-muted-foreground lg:text-base">
            {t("dashboard:header.welcome")}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="h-11 gap-2 px-5 shadow-lg shadow-primary/20">
                <Plus className="size-5 stroke-3" />
                {t("dashboard:header.actions.add")}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] gap-6 overflow-y-auto p-6 sm:max-w-125">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold">
                  {t("transactions:form.title.add")}
                </DialogTitle>
              </DialogHeader>
              <AddTransactionForm onSuccess={handleAddSuccess} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* --- STATS --- */}
      <div className="grid shrink-0 gap-4 grid-cols-1 px-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title={t("dashboard:stats.total_balance.title")}
          amount={balance?.formattedValue ?? "0.00"}
          changePercentage={balance?.changePercentage}
          changeDescription={t("dashboard:stats.total_balance.description")}
          trend={balance?.trend}
          icon={Wallet}
          isLoading={isLoading}
        />
        <StatsCard
          title={t("dashboard:stats.income.title")}
          amount={cashFlow?.income.formattedValue ?? "0.00"}
          changePercentage={cashFlow?.income.changePercentage}
          changeDescription={t("dashboard:stats.income.description")}
          trend={cashFlow?.income.trend}
          icon={ArrowUpRight}
          isLoading={isLoading}
        />
        <StatsCard
          title={t("dashboard:stats.expense.title")}
          amount={cashFlow?.expense.formattedValue ?? "0.00"}
          changePercentage={cashFlow?.expense.changePercentage}
          changeDescription={t("dashboard:stats.expense.description")}
          trend={cashFlow?.expense.trend === "up" ? "down" : "up"}
          icon={ArrowDownRight}
          isLoading={isLoading}
        />
        <StatsCard
          title={t("dashboard:stats.budgets.title")}
          amount={budget?.formattedValue ?? "0 / 0"}
          changePercentage={budget?.changePercentage}
          changeDescription={t("dashboard:stats.budgets.description")}
          trend={budget?.trend}
          icon={CreditCard}
          isLoading={isLoading}
        />
      </div>

      <div className="grid flex-1 gap-6 px-1 pb-4 min-h-0 lg:grid-cols-7">
        
        {/* --- CHART SECTION --- */}
        <Card className="col-span-1 flex flex-col overflow-hidden border-none bg-card/50 shadow-sm min-h-0 lg:col-span-4">
          <CardHeader className="flex shrink-0 flex-row items-center justify-between py-3">
            <div className="space-y-0.5">
              <CardTitle className="text-sm font-semibold">{chartTitle}</CardTitle>
              <p className="text-[10px] lowercase text-muted-foreground first-letter:uppercase">
                {reportDateLabel}
              </p>
            </div>
            
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="size-8">
                  <MoreVertical className="size-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-70 p-4">
                <div className="mb-4 flex items-center gap-2 border-b pb-2">
                  <Settings2 className="size-3.5 text-muted-foreground" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {t("dashboard:charts.structure.options_label")}
                  </span>
                </div>
                <TransactionFilterBar
                  keyPrefix="report"
                  typeMode="strict"
                  className="flex-col items-stretch gap-4" 
                  include={["date", "date:presets", "type"]}
                />
              </PopoverContent>
            </Popover>
          </CardHeader>
          
          <CardContent className="flex-1 min-h-0">
            <CategoryStructureChart
              key={`chart-${chartType}-${chartParams.fromDate}-${chartParams.toDate}`}
              type={chartType}
              params={chartParams}
              title=""
            />
          </CardContent>
        </Card>

        {/* --- RECENT TRANSACTIONS --- */}
        <Card className="col-span-1 flex flex-col overflow-hidden border-none bg-card/50 shadow-sm min-h-0 lg:col-span-3">
          <CardHeader className="flex shrink-0 flex-row items-center justify-between py-3">
            <div className="space-y-0.5">
              <CardTitle className="text-sm font-semibold">
                {t("dashboard:recent_transactions.title")}
              </CardTitle>
              <p className="text-[10px] lowercase text-muted-foreground first-letter:uppercase">
                {recentDateLabel}
              </p>
            </div>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="size-8">
                  <MoreVertical className="size-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-70 p-4">
                <div className="mb-4 flex items-center gap-2 border-b pb-2">
                  <Settings2 className="size-3.5 text-muted-foreground" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {t("dashboard:recent_transactions.filters_label")}
                  </span>
                </div>
                <TransactionFilterBar
                  keyPrefix="recent"
                  typeMode="optional"
                  className="flex-col items-stretch gap-4"
                  include={["date", "date:presets", "type"]} 
                />
              </PopoverContent>
            </Popover>
          </CardHeader>

          <CardContent className="flex-none overflow-y-visible px-4 pb-4 min-h-0 scrollbar-thin lg:flex-1 lg:overflow-y-auto">
            <div className="flex flex-col">
              <TransactionList 
                transactions={transactions} 
                isLoading={isTransactionsLoading} 
                onEdit={handleEdit} 
              />
              
              {!isTransactionsLoading && transactions.length > 0 && (
                <Button
                  variant="ghost"
                  className="mt-6 h-10 w-full shrink-0 justify-start px-2 text-sm font-bold text-primary hover:bg-primary/5"
                  asChild
                >
                  <a href="/transactions">{t("dashboard:recent_transactions.view_all")}</a>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* --- EDIT DIALOG --- */}
      <Dialog 
        open={!!editingParams} 
        onOpenChange={(open) => !open && setEditingParams(null)}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-125">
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