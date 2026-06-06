"use client";

import { useMemo, useState, useCallback, useRef } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { Loader2, TrendingUp } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCashFlowTrendsReport } from "../hooks/useCashFlowTrendsReport";
import { formatCurrency } from "@/features/currencies/utils/currency-format";
import { cn } from "@/lib/utils";
import { TrendGranularity } from "@/api/generated/models";

interface Props {
  params: { fromDate?: string; toDate?: string; granularity?: TrendGranularity };
  title: string;
}

export const CashFlowTrendsChart = ({ params, title }: Props) => {
  const { t } = useTranslation(["dashboard", "common", "reports"]);
  const { data, isLoading } = useCashFlowTrendsReport(params);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const chartData = useMemo(() => {
    if (!data?.points) return [];
    
    const mapped = data.points.map((p) => ({
      label: p.date ?? "",
      income: p.income ?? 0,
      expense: p.expense ?? 0,
      net: (p.income ?? 0) - (p.expense ?? 0),
    }));

    // POPRAWKA DLA WIDOKU "TODAY" (JEDEN PUNKT DANYCH):
    // Jeśli mamy tylko jeden punkt (np. granularność Daily dla 1 dnia),
    // duplikujemy go, aby Recharts narysował płaską linię (Area) zamiast pojedynczej kropki.
    if (mapped.length === 1) {
      return [
        { ...mapped[0] }, // Punkt początkowy
        { ...mapped[0] }  // Punkt końcowy (identyczny)
      ];
    }

    return mapped;
  }, [data]);

  const formatXAxis = (tick: string) => {
    if (!tick) return "";
    const date = new Date(tick);

    if (params.granularity === TrendGranularity.Monthly) {
      return date.toLocaleDateString(undefined, { month: "short", year: "2-digit" });
    }
    return date.toLocaleDateString(undefined, { day: "2-digit", month: "2-digit" });
  };

  const formatTooltipLabel = (label: string) => {
    if (!label) return "";
    const date = new Date(label);

    if (params.granularity === TrendGranularity.Monthly) {
      return date.toLocaleDateString(undefined, { month: "short", year: "numeric" });
    }
    return date.toLocaleDateString(undefined, { day: "2-digit", month: "2-digit", year: "numeric" });
  };

  const handleMouseMove = useCallback((state: any) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    if (state.activeTooltipIndex !== undefined) setActiveIndex(state.activeTooltipIndex);
  }, []);

  const handleMouseLeave = useCallback(() => {
    hoverTimeoutRef.current = setTimeout(() => setActiveIndex(null), 150);
  }, []);

  const activeItem = activeIndex !== null ? chartData[activeIndex] : null;
  const isEmpty = !isLoading && chartData.length === 0;

  return (
    <Card className="flex h-full min-h-120 flex-col overflow-hidden border-none bg-card/50 shadow-sm">
      <CardHeader className="flex shrink-0 flex-row items-center justify-between px-6 pt-6 pb-0">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
        {!isLoading && !isEmpty && (
          <div className="flex flex-col items-end animate-in fade-in slide-in-from-right-1">
            <span className="text-[10px] font-bold uppercase text-muted-foreground/60">
              {activeItem 
                ? formatTooltipLabel(activeItem.label) 
                : t("reports:charts.trends.total_net")}
            </span>
            <span
              className={cn(
                "tabular-nums text-sm font-black",
                (activeItem ? activeItem.net : (data?.totalNet ?? 0)) >= 0
                  ? "text-emerald-500"
                  : "text-destructive"
              )}
            >
              {formatCurrency(
                activeItem ? activeItem.net : (data?.totalNet ?? 0),
                data?.currency
              )}
            </span>
          </div>
        )}
      </CardHeader>

      <CardContent className="relative flex min-h-0 flex-1 flex-col p-0">
        {isLoading && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-card/50">
            <Loader2 className="animate-spin text-primary" />
          </div>
        )}

        {!isEmpty ? (
          <>
            <div className="flex gap-8 px-6 pt-6">
              <div className="flex flex-col">
                <span className="text-[11px] font-black uppercase text-muted-foreground/70">
                  {t("reports:charts.trends.income")}
                </span>
                <span className="tabular-nums text-xl font-black text-emerald-500">
                  {formatCurrency(
                    activeItem ? activeItem.income : (data?.totalIncome ?? 0),
                    data?.currency
                  )}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-black uppercase text-muted-foreground/70">
                  {t("reports:charts.trends.expense")}
                </span>
                <span className="tabular-nums text-xl font-black text-destructive">
                  {formatCurrency(
                    activeItem ? activeItem.expense : (data?.totalExpense ?? 0),
                    data?.currency
                  )}
                </span>
              </div>
            </div>

            <div className="relative mt-4 flex-1 min-h-0 px-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  margin={{ top: 10, right: 10, left: 10, bottom: 20 }}
                >
                  <defs>
                    <linearGradient id="inc" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="exp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    vertical={false}
                    strokeDasharray="3 3"
                    stroke="rgba(var(--foreground), 0.05)"
                  />

                  <XAxis
                    dataKey="label"
                    axisLine={false}
                    tickLine={false}
                    interval="preserveStartEnd"
                    minTickGap={20}
                    tick={{ fill: "currentColor", opacity: 0.4, fontSize: 10, fontWeight: 600 }}
                    dy={10}
                    tickFormatter={formatXAxis}
                    padding={{ left: 10, right: 10 }}
                  />

                  <YAxis hide domain={["auto", "auto"]} />

                  <Tooltip
                    content={<></>}
                    cursor={{ stroke: "hsl(var(--primary))", strokeWidth: 1 }}
                  />

                  <ReferenceLine y={0} stroke="currentColor" opacity={0.1} />

                  <Area
                    type="monotone"
                    dataKey="income"
                    stroke="#10b981"
                    strokeWidth={3}
                    fill="url(#inc)"
                    // Kropki włączamy tylko gdy mamy mało danych, ale więcej niż 2 (żeby nie robić śmietnika przy duplikacji)
                    dot={chartData.length > 2 && chartData.length < 20}
                    activeDot={{ r: 4, strokeWidth: 0 }}
                    animationDuration={1000}
                  />

                  <Area
                    type="monotone"
                    dataKey="expense"
                    stroke="#ef4444"
                    strokeWidth={3}
                    fill="url(#exp)"
                    // Kropki włączamy tylko gdy mamy mało danych, ale więcej niż 2
                    dot={chartData.length > 2 && chartData.length < 20}
                    activeDot={{ r: 4, strokeWidth: 0 }}
                    animationDuration={1000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center italic text-muted-foreground">
            <TrendingUp className="size-10 mb-2 opacity-20" />
            {t("reports:charts.trends.no_data_description")}
          </div>
        )}
      </CardContent>
    </Card>
  );
};