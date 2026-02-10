"use client";

import { useTranslation } from "react-i18next";
import { useBudgets } from "../../hooks/api/useBudgets";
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
        <div className="text-center py-10 text-muted-foreground bg-muted/10 rounded-xl border-2 border-dashed">
           {t("list.empty_state")}
        </div>
     );
  }

  return (
    <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 w-full">
      {budgets.map((budget) => (
        <BudgetItem key={budget.budgetId} budget={budget} />
      ))}
    </div>
  );
};

const BudgetsListSkeleton = () => (
  <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 w-full">
    {[1, 2, 3].map((i) => (
      <Card key={i} className="h-44 p-5 flex flex-col justify-between overflow-hidden">
        <div className="flex justify-between items-start gap-4">
           <div className="space-y-2 w-full min-w-0">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-8 w-full max-w-[140px]" />
           </div>
           <Skeleton className="size-10 sm:size-12 rounded-xl shrink-0" />
        </div>
        <div className="space-y-3 pt-4">
           <div className="flex justify-between">
              <Skeleton className="h-3 w-8" />
              <Skeleton className="h-3 w-20" />
           </div>
           <Skeleton className="h-2 w-full rounded-full" />
           <div className="flex justify-between">
              <Skeleton className="h-2 w-12" />
              <Skeleton className="h-2 w-12" />
           </div>
        </div>
      </Card>
    ))}
  </div>
);