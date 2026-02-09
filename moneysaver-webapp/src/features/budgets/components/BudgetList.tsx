"use client";

import { useTranslation } from "react-i18next";
import { useBudgets } from "../hooks/useBudgets";
import { BudgetItem } from "./BudgetItem";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export const BudgetList = () => {
  const { t } = useTranslation("budgets");
  const { data, isLoading, isError } = useBudgets();

  if (isLoading) return <BudgetsListSkeleton />;
  
  if (isError) {
     return (
        <div className="p-6 text-center rounded-lg border border-destructive/20 bg-destructive/5 text-destructive">
           {t("list.error_loading")}
        </div>
     );
  }

  const budgets = data?.budgets ?? [];

  if (budgets.length === 0) {
     return (
        <div className="text-center py-10 text-muted-foreground">
           {t("list.empty_state")}
        </div>
     );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {budgets.map((budget) => (
        <BudgetItem key={budget.budgetId} budget={budget} />
      ))}
    </div>
  );
};

// Co-located Skeleton component
const BudgetsListSkeleton = () => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {[1, 2, 3].map((i) => (
      <Card key={i} className="h-45 p-5 pl-7 flex flex-col justify-between">
        <div className="flex justify-between items-start">
           <div className="space-y-2 w-full">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-8 w-32" />
           </div>
           <Skeleton className="size-12 rounded-xl" />
        </div>
        <div className="space-y-3 pt-4">
           <div className="flex justify-between">
              <Skeleton className="h-3 w-8" />
              <Skeleton className="h-3 w-16" />
           </div>
           <Skeleton className="h-2 w-full rounded-full" />
        </div>
      </Card>
    ))}
  </div>
);