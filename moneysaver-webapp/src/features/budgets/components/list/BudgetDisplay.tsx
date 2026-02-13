"use client";

import { useTranslation } from "react-i18next"; 
import { type BudgetListItemResponse } from "@/api/generated/models";
import { formatCurrency } from "@/utils";
import { getIconByKey } from "@/features/visuals/utils/icon-mapper";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

interface BudgetDisplayProps {
  budget: BudgetListItemResponse;
  variant?: "default" | "compact";
  className?: string;
}

export const BudgetDisplay = ({ budget, variant = "default", className }: BudgetDisplayProps) => {
  const { t } = useTranslation("budgets"); 
  
  const BudgetIcon = getIconByKey(budget.iconKey ?? "");
  const themeColor = budget.colorHex ?? "var(--primary)";
  
  const actualPercentage = budget.spentPercentage ?? 0;
  const barPercentage = Math.min(actualPercentage, 100);
  const isOverBudget = actualPercentage > 100;

  // Twoja logika dla badge'a i tła (z dodaną klasą border dla widoczności)
  const getProgressColorClasses = (percent: number) => {
    if (percent > 100) return "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20";
    if (percent > 80) return "text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-500/10 border-orange-200 dark:border-orange-500/20";
    if (percent > 50) return "text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-500/10 border-yellow-200 dark:border-yellow-500/20";
    return "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20";
  };

  // Uproszczona logika dla samego wypełnienia paska Progress
  const getProgressBarColor = (percent: number) => {
    if (percent > 100) return "bg-red-500";
    if (percent > 80) return "bg-orange-500";
    if (percent > 50) return "bg-yellow-500";
    return "bg-emerald-500";
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString(undefined, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  if (variant === "compact") {
    return (
      <div className={cn("flex items-center gap-3 min-w-0", className)}>
        <div 
          className="flex items-center justify-center size-8 rounded-md shrink-0"
          style={{ backgroundColor: `${themeColor}20`, color: themeColor }}
        >
          <BudgetIcon className="size-4" />
        </div>
        <div className="flex flex-col items-start text-sm leading-tight min-w-0">
          <span className="font-medium truncate w-full">{budget.name}</span>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground whitespace-nowrap">
            <span className={isOverBudget ? "text-red-500 font-semibold" : ""}>
              {formatCurrency(budget.spentAmount ?? 0, budget.currency)}
            </span>
            <span className="opacity-30">/</span>
            <span>{formatCurrency(budget.limit ?? 0, budget.currency)}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-4 w-full min-w-0", className)}>
      {/* HEADER: Nazwa i Ikona */}
      <div className="flex justify-between items-start gap-2">
          <div className="space-y-1 min-w-0 flex-1">
            <h3 className="text-[11px] sm:text-[13px] font-black text-muted-foreground/60 tracking-[0.15em] uppercase truncate">
              {budget.name}
            </h3>
            <div className="flex flex-wrap items-baseline gap-x-1.5">
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-foreground whitespace-nowrap">
                  {formatCurrency(budget.spentAmount ?? 0, budget.currency)}
                </span>
                <span className="text-xs sm:text-sm font-medium text-muted-foreground whitespace-nowrap">
                  / {formatCurrency(budget.limit ?? 0, budget.currency)}
                </span>
            </div>
          </div>
          
          <div
            className="flex items-center justify-center size-10 sm:size-12 rounded-xl shadow-sm shrink-0"
            style={{ backgroundColor: `${themeColor}15`, color: themeColor }}
          >
            <BudgetIcon className="size-5 sm:size-6 stroke-[1.5]" />
          </div>
      </div>

      {/* PROGRESS SECTION */}
      <div className="space-y-2.5">
          <div className="flex justify-between items-end text-[11px] font-bold uppercase tracking-tight">
            {/* Użycie Twojej logiki kolorystycznej dla Badge'a */}
            <span className={cn(
              "px-2 py-0.5 rounded border transition-colors duration-300",
              getProgressColorClasses(actualPercentage)
            )}>
              {actualPercentage.toFixed(0)}%
            </span>
            
            <span className="text-muted-foreground/80 text-right leading-tight lowercase font-medium">
                {isOverBudget ? t("list.status.over_budget") : t("list.status.remaining")}: 
                <span className={cn(
                  "block sm:inline ml-1 font-bold",
                  isOverBudget ? "text-red-500" : "text-foreground"
                )}>
                  {formatCurrency(Math.abs(budget.remainingAmount ?? 0), budget.currency)}
                </span>
            </span>
          </div>

          <Progress 
            value={barPercentage} 
            className="h-2 bg-muted/40 overflow-hidden" 
            indicatorClassName={cn(getProgressBarColor(actualPercentage), "transition-all duration-500")} 
          />

          <div className="flex justify-between items-center text-[10px] sm:text-xs text-muted-foreground font-medium pt-0.5">
            <span className="bg-muted/30 px-1.5 rounded">{formatDate(budget.startDate)}</span>
            <span className="bg-muted/30 px-1.5 rounded">{formatDate(budget.endDate)}</span>
          </div>
      </div>
    </div>
  );
};