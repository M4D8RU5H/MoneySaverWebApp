"use client";

import { ArrowUpCircle, ArrowDownCircle, Scale, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Card, CardContent } from "@/components/ui/card";
import { useCashFlowReport } from "../hooks/useCashFlowReport";
import { formatCurrency } from "@/features/currencies/utils/currency-format";
import { cn } from "@/lib/utils";
import type { GetCashFlowParams } from "@/api/generated/models";

interface CashFlowSummaryProps {
  params: GetCashFlowParams;
  className?: string;
}

export const CashFlowSummary = ({ params, className }: CashFlowSummaryProps) => {
  const { t } = useTranslation(["dashboard", "common", "reports"]);
  const { data, isLoading } = useCashFlowReport(params);

  const stats = [
    {
      label: t("reports:summary.income"),
      value: data?.totalIncome ?? 0,
      icon: ArrowUpCircle,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      label: t("reports:summary.expense"),
      value: data?.totalExpense ?? 0,
      icon: ArrowDownCircle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      label: t("reports:summary.net_flow"),
      value: data?.netCashFlow ?? 0,
      icon: Scale,
      color: (data?.netCashFlow ?? 0) >= 0 ? "text-primary" : "text-destructive",
      bgColor: (data?.netCashFlow ?? 0) >= 0 ? "bg-primary/10" : "bg-destructive/10",
    },
  ];

  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-3 gap-4 w-full", className)}>
      {stats.map((stat, index) => (
        <Card 
          key={index} 
          className="relative border-none shadow-sm bg-card/50 overflow-hidden group hover:bg-card/80 transition-all duration-300"
        >
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-card/20 backdrop-blur-[1px] z-10">
              <Loader2 className="size-5 animate-spin text-muted-foreground/40" />
            </div>
          )}

          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className={cn(
                "size-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:scale-110",
                stat.bgColor
              )}>
                <stat.icon className={cn("size-6", stat.color)} />
              </div>
              
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] uppercase tracking-[0.15em] font-black text-muted-foreground/60 leading-none mb-1.5">
                  {stat.label}
                </span>
                <span className={cn(
                  "text-xl font-black tabular-nums tracking-tighter truncate",
                  index === 2 ? stat.color : "text-foreground"
                )}>
                  {formatCurrency(stat.value, data?.currency)}
                </span>
              </div>
            </div>
            
            {index === 2 && !isLoading && (
               <div className="absolute bottom-0 left-0 h-1 transition-all duration-500 bg-current opacity-20" 
                    style={{ width: '100%', color: (data?.netCashFlow ?? 0) >= 0 ? 'var(--primary)' : 'var(--destructive)' }} 
               />
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};