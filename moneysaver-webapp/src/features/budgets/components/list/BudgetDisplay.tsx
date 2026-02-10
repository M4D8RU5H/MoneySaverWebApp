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

  const getProgressColor = (percent: number) => {
    if (percent > 100) return "bg-red-500";
    if (percent > 80) return "bg-orange-500";
    if (percent > 50) return "bg-yellow-500";
    return "bg-green-500";
  };

  const progressColor = getProgressColor(actualPercentage);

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
          className="flex items-center justify-center size-8 rounded-md bg-opacity-20 shrink-0"
          style={{ backgroundColor: `${themeColor}20`, color: themeColor }}
        >
          <BudgetIcon className="size-4" />
        </div>
        <div className="flex flex-col items-start text-sm leading-tight min-w-0">
          <span className="font-medium truncate w-full">{budget.name}</span>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground whitespace-nowrap">
            <span>{formatCurrency(budget.spentAmount ?? 0, budget.currency)}</span>
            <span className="opacity-30">/</span>
            <span>{formatCurrency(budget.limit ?? 0, budget.currency)}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-4 w-full min-w-0", className)}>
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

      <div className="space-y-2.5">
          <div className="flex justify-between items-end text-[11px] font-semibold">
            <span className={cn(
              "px-1.5 py-0.5 rounded-md",
              actualPercentage > 100 ? "bg-red-500/10 text-red-600" : "text-muted-foreground/80"
            )}>
              {actualPercentage.toFixed(0)}%
            </span>
            <span className="text-muted-foreground/80 text-right leading-tight">
                {isOverBudget ? t("list.status.over_budget") : t("list.status.remaining")}: 
                <span className="block sm:inline ml-1">
                  {formatCurrency(Math.abs(budget.remainingAmount ?? 0), budget.currency)}
                </span>
            </span>
          </div>

          <Progress 
            value={barPercentage} 
            className="h-2 bg-muted/40 overflow-hidden" 
            indicatorClassName={cn(progressColor, "transition-all duration-500")} 
          />

          <div className="flex justify-between items-center text-[10px] sm:text-xs text-muted-foreground font-medium pt-0.5">
            <span className="bg-muted/30 px-1.5 rounded">{formatDate(budget.startDate)}</span>
            <span className="bg-muted/30 px-1.5 rounded">{formatDate(budget.endDate)}</span>
          </div>
      </div>
    </div>
  );
};

