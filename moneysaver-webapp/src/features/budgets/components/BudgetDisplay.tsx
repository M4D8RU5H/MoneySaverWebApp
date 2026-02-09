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
  const percentage = Math.min(budget.spentPercentage ?? 0, 100);
  
  const isOverBudget = (budget.spentAmount ?? 0) > (budget.limit ?? 0);
  const progressColor = isOverBudget ? "bg-destructive" : "bg-primary";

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
      <div className={cn("flex items-center gap-3", className)}>
        <div 
          className="flex items-center justify-center size-8 rounded-md bg-opacity-20 shrink-0"
          style={{ backgroundColor: `${themeColor}20`, color: themeColor }}
        >
          <BudgetIcon className="size-4" />
        </div>
        <div className="flex flex-col items-start text-sm leading-tight min-w-0">
          <span className="font-medium truncate w-full">{budget.name}</span>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span>{formatCurrency(budget.spentAmount ?? 0, budget.currency)}</span>
            <span className="opacity-50">/</span>
            <span>{formatCurrency(budget.limit ?? 0, budget.currency)}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-5 w-full", className)}>
      <div className="flex justify-between items-start">
         <div className="space-y-1">
            <h3 className="text-[13px] font-black text-muted-foreground/60 tracking-[0.15em] uppercase truncate max-w-45">
              {budget.name}
            </h3>
            <div className="flex items-baseline gap-1.5">
               <span className="text-2xl font-bold tracking-tight text-foreground">
                  {formatCurrency(budget.spentAmount ?? 0, budget.currency)}
               </span>
               <span className="text-sm font-medium text-muted-foreground">
                  / {formatCurrency(budget.limit ?? 0, budget.currency)}
               </span>
            </div>
         </div>
         
         <div
            className="flex items-center justify-center size-12 rounded-xl shadow-sm transition-transform duration-300"
            style={{ backgroundColor: `${themeColor}15`, color: themeColor }}
          >
            <BudgetIcon className="size-6 stroke-[1.5]" />
          </div>
      </div>

      <div className="space-y-2">
         <div className="flex justify-between text-xs font-semibold text-muted-foreground/80">
            <span>{percentage.toFixed(0)}%</span>
            <span>
               {isOverBudget ? t("list.status.over_budget") : t("list.status.remaining")}: {formatCurrency(Math.abs(budget.remainingAmount ?? 0), budget.currency)}
            </span>
         </div>

         <Progress 
            value={percentage} 
            className="h-2 bg-muted/50" 
            indicatorClassName={cn(progressColor, "transition-all duration-500")} 
         />

         <div className="flex justify-between items-center text-[10px] sm:text-xs text-muted-foreground font-medium pt-1">
            <span>{formatDate(budget.startDate)}</span>
            <span>{formatDate(budget.endDate)}</span>
         </div>
      </div>
    </div>
  );
};