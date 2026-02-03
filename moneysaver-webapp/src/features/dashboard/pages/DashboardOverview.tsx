"use client"

import { useState } from "react";
import { Wallet, ArrowUpRight, ArrowDownRight, CreditCard, Plus, Calendar, MoreVertical } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { StatsCard } from "@/components/ui/statscard";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

import { AddTransactionForm } from "@/features/transactions/components/AddTransactionForm";
import { TransactionList } from "@/features/transactions/components/TransactionList";
import { DateRangePreset } from "@/features/transactions/constants/date-ranges";
import { useDashboardOverview } from "../hooks/useDashboardOverview";
import { cn } from "@/lib/utils";

export const DashboardOverview = () => {
  const { t } = useTranslation(["dashboard", "transactions", "common"]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const { 
    balance, cashFlow, budget, transactions, 
    range, setRange, isLoading, isTransactionsLoading 
  } = useDashboardOverview();

  return (
    <div className="flex flex-col h-auto lg:h-[calc(100vh-120px)] space-y-6 lg:space-y-8 overflow-visible lg:overflow-hidden p-1">
      
      {/* Header Section */}
      <div className="shrink-0 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between px-1">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
            {t("dashboard:header.title")}
          </h1>
          <p className="text-sm lg:text-base text-muted-foreground">
            {t("dashboard:header.welcome")}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
            <Button className="gap-2 self-start sm:self-center shadow-lg shadow-primary/20  h-11 px-5">
              <Plus className="size-5 stroke-3" />
              {t("dashboard:header.actions.add")}
            </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-125 p-6 gap-6 overflow-y-auto max-h-[90vh]">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold">
                  {t("transactions:form.title.add")}
                </DialogTitle>
              </DialogHeader>
              <AddTransactionForm onSuccess={() => setIsDialogOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="shrink-0 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 px-1">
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
          trend={cashFlow?.expense.trend === 'up' ? 'down' : cashFlow?.expense.trend === 'down' ? 'up' : 'neutral'} 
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

      {/* Main Content Area */}
      <div className="flex-1 min-h-0 grid gap-6 lg:grid-cols-7 px-1 pb-4">
        
        {/* Structure Chart */}
        <Card className="col-span-1 lg:col-span-4 border-none shadow-sm bg-card/50 flex flex-col overflow-hidden">
          <CardHeader className="shrink-0">
            <CardTitle className="text-base font-semibold">
              {t("dashboard:charts.structure.title")}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 min-h-[300px] lg:min-h-0 border-2 border-dashed border-muted rounded-xl m-4 mt-0 flex items-center justify-center">
            <p className="text-muted-foreground text-sm italic text-center px-4">
              {t("dashboard:charts.structure.placeholder")}
            </p>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card className="col-span-1 lg:col-span-3 border-none shadow-sm bg-card/50 flex flex-col min-h-0 overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between py-3 shrink-0">
            <div className="space-y-0.5">
              <CardTitle className="text-sm font-semibold">{t("dashboard:recent_transactions.title")}</CardTitle>
              <p className="text-[10px] text-muted-foreground lowercase first-letter:uppercase">
                {t(`common:date_ranges.${range}`)}
              </p>
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="size-8">
                  <MoreVertical className="size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-popover border p-1 rounded-md shadow-md z-50">
                {Object.values(DateRangePreset).map((v) => (
                  <DropdownMenuItem 
                    key={v} 
                    onClick={() => setRange(v)}
                    className={cn("flex items-center gap-2 p-2 cursor-pointer hover:bg-accent outline-none rounded-sm", range === v && "bg-accent")}
                  >
                    <Calendar className="size-4 opacity-50" />
                    <span className="text-sm">{t(`common:date_ranges.${v}`)}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </CardHeader>

          <CardContent className="flex-none lg:flex-1 overflow-y-visible lg:overflow-y-auto min-h-0 px-4 pb-4 scrollbar-thin scrollbar-thumb-muted-foreground/10">
            <div className="flex flex-col">
              <TransactionList 
                transactions={transactions} 
                isLoading={isTransactionsLoading} 
              />
              {!isTransactionsLoading && transactions.length > 0 && (
                <Button 
                  variant="ghost" 
                  className="w-full justify-start px-2 mt-6 text-sm font-bold text-primary hover:bg-primary/5 h-10 shrink-0"
                  asChild
                >
                  <a href="/transactions">{t("dashboard:recent_transactions.view_all")}</a>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};