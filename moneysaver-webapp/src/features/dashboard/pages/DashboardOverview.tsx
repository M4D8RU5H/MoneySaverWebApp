"use client"

import { Wallet, ArrowUpRight, ArrowDownRight, CreditCard, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatsCard } from "@/components/ui/statscard";
import { useDashboardStats } from "../hooks/useDashboardStats";

export const DashboardOverview = () => {
  const { t } = useTranslation("dashboard");
  const { balance, cashFlow, budget, isLoading } = useDashboardStats();

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
            {t("header.title")}
          </h1>
          <p className="text-sm lg:text-base text-muted-foreground">
            {t("header.welcome")}
          </p>
        </div>
        <Button className="w-full sm:w-auto gap-2 shadow-lg shadow-primary/20 h-11 px-5">
          <Plus className="size-5" /> {t("header.actions.add")}
        </Button>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title={t("stats.total_balance.title")} 
          amount={balance?.formattedValue ?? "0.00"} 
          changePercentage={balance?.changePercentage}
          changeDescription={t("stats.total_balance.description")} 
          trend={balance?.trend}
          icon={Wallet}
          isLoading={isLoading}
        />

        <StatsCard 
          title={t("stats.income.title")} 
          amount={cashFlow?.income.formattedValue ?? "0.00"} 
          changePercentage={cashFlow?.income.changePercentage} 
          changeDescription={t("stats.income.description")}
          trend={cashFlow?.income.trend}
          icon={ArrowUpRight} 
          isLoading={isLoading}
        />

        <StatsCard 
          title={t("stats.expense.title")} 
          amount={cashFlow?.expense.formattedValue ?? "0.00"} 
          changePercentage={cashFlow?.expense.changePercentage} 
          changeDescription={t("stats.expense.description")}
          trend={
            cashFlow?.expense.trend === 'up' ? 'down' : 
            cashFlow?.expense.trend === 'down' ? 'up' : 
            'neutral'
          } 
          icon={ArrowDownRight} 
          isLoading={isLoading}
        />

        <StatsCard 
          title={t("stats.budgets.title")} 
          amount={budget?.formattedValue ?? "0 / 0"} 
          changePercentage={budget?.changePercentage} 
          changeDescription={t("stats.budgets.description")}
          trend={budget?.trend}
          icon={CreditCard} 
          isLoading={isLoading}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-7">
        <Card className="col-span-1 lg:col-span-4 border-none shadow-sm bg-card/50">
          <CardHeader>
            <CardTitle className="text-base font-semibold">{t("charts.structure.title")}</CardTitle>
          </CardHeader>
          <CardContent className="h-75 lg:h-100 flex items-center justify-center border-2 border-dashed border-muted rounded-xl m-4 mt-0">
            <p className="text-muted-foreground text-sm italic text-center px-4">{t("charts.structure.placeholder")}</p>
          </CardContent>
        </Card>

        <Card className="col-span-1 lg:col-span-3 border-none shadow-sm bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold">{t("recent_transactions.title")}</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs text-primary font-bold">
              {t("recent_transactions.view_all")}
            </Button>
          </CardHeader>
          <CardContent>
            {/* Professional transactions mapping should go here */}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};