// src/features/reports/components/CategoryStructureChart.tsx
"use client"

import { useMemo, useState, useEffect, useCallback, useRef } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from "recharts";
import { Loader2, PieChart as PieIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCategoryReport } from "../hooks/useCategoryReport";
import { formatCurrency } from "@/features/currencies/utils/currency-format";
import { cn } from "@/lib/utils";
import type { TransactionType, GetCategoryReportParams } from "@/api/generated/models";

interface CategoryStructureChartProps {
  type: TransactionType;
  params: GetCategoryReportParams;
  title: string;
}

const PieComponent = Pie as any;

export const CategoryStructureChart = ({ type, params, title }: CategoryStructureChartProps) => {
  const { t } = useTranslation(["dashboard", "common", "reports"]);
  const { data, isLoading } = useCategoryReport(type, params);
  
  const [radius, setRadius] = useState({ inner: 100, outer: 140 });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) setRadius({ inner: 70, outer: 100 });
      else if (width < 1024) setRadius({ inner: 85, outer: 120 });
      else setRadius({ inner: 105, outer: 150 });
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const chartData = useMemo(() => {
    if (!data?.items) return [];
    return data.items.map((item) => ({
      name: item.categoryName ?? "Unknown",
      value: item.amount ?? 0,
      color: item.colorHex ?? "#94a3b8",
      percentage: item.percentage ?? 0,
    }));
  }, [data]);

  const onPieEnter = useCallback((_: any, index: number) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setActiveIndex(index);
  }, []);

  const onPieLeave = useCallback(() => {
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveIndex(null);
    }, 150); 
  }, []);

  const activeItem = activeIndex !== null ? chartData[activeIndex] : null;
  const isEmpty = !isLoading && chartData.length === 0;

  return (
    <Card className="flex flex-col border-none shadow-sm bg-card/50 h-full min-h-120 overflow-hidden">
      <CardHeader className="shrink-0 pb-0 pt-6 px-6">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
      </CardHeader>

      <CardContent className="flex-1 min-h-0 flex flex-col p-0 relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-card/50 z-50">
            <Loader2 className="size-8 animate-spin text-primary" />
          </div>
        )}

        {!isEmpty ? (
          <>
            <div className="relative flex-1 min-h-0">
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 text-center px-4">
                <span className={cn(
                  "text-[11px] uppercase tracking-[0.2em] font-black transition-all duration-500 ease-in-out",
                  activeItem ? "text-primary opacity-100 translate-y-0" : "text-muted-foreground opacity-70 translate-y-1"
                )}>
                  {activeItem ? activeItem.name : t("reports:charts.structure.total_label")}
                </span>
                
                <span className="text-xl sm:text-2xl font-black text-foreground tabular-nums tracking-tighter mt-0.5">
                  {formatCurrency(activeItem ? activeItem.value : (data?.totalAmount ?? 0), data?.currency)}
                </span>

                <div className="h-6 mt-1 flex items-center justify-center overflow-hidden">
                  <div className={cn(
                    "transition-all duration-500 transform",
                    activeItem ? "translate-y-0 opacity-100 scale-100" : "translate-y-4 opacity-0 scale-75"
                  )}>
                    {activeItem && (
                      <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold">
                        {activeItem.percentage.toFixed(1)}%
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <ResponsiveContainer width="100%" height="100%">
                <PieChart style={{ outline: 'none' }}>
                  <PieComponent
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={radius.inner}
                    outerRadius={radius.outer + 15}
                    paddingAngle={0}
                    dataKey="value"
                    stroke="none"
                    fill="transparent"
                    onMouseEnter={onPieEnter}
                    onMouseLeave={onPieLeave}
                    animationBegin={0}
                    animationDuration={0}
                    style={{ cursor: 'pointer', outline: 'none' }}
                  />

                  <PieComponent
                    activeIndex={activeIndex !== null ? activeIndex : undefined}
                    activeShape={(props: any) => (
                      <g style={{ outline: 'none' }}>
                        <Sector
                          {...props}
                          outerRadius={props.outerRadius + 14}
                          innerRadius={props.innerRadius - 4}
                          fill={props.fill}
                          opacity={0.15}
                          style={{ outline: 'none' }}
                        />
                        <Sector
                          {...props}
                          outerRadius={props.outerRadius + 8}
                          innerRadius={props.innerRadius - 2}
                          cornerRadius={10}
                          fill={props.fill}
                          style={{ outline: 'none' }}
                        />
                      </g>
                    )}
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={radius.inner}
                    outerRadius={radius.outer}
                    paddingAngle={5} 
                    dataKey="value"
                    stroke="none"
                    className="pointer-events-none"
                    animationBegin={50}
                    animationDuration={1000}
                    animationEasing="ease-out"
                    style={{ outline: 'none' }}
                  >
                    {chartData.map((entry: any, index: number) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.color} 
                        style={{ 
                          transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                          opacity: activeIndex === null || activeIndex === index ? 1 : 0.3,
                          filter: activeIndex === index ? `drop-shadow(0 0 12px ${entry.color}66)` : 'none',
                          outline: 'none'
                        }}
                      />
                    ))}
                  </PieComponent>
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="shrink-0 pb-10 px-8">
              <ul className="flex flex-wrap justify-center gap-x-8 gap-y-4">
                {chartData.slice(0, 6).map((entry, index) => (
                  <li 
                    key={index} 
                    onMouseEnter={() => onPieEnter(null, index)}
                    onMouseLeave={onPieLeave}
                    className={cn(
                      "flex items-center gap-3 cursor-pointer transition-all duration-500",
                      activeIndex !== null && activeIndex !== index ? "opacity-20 scale-95 grayscale" : "opacity-100 scale-100"
                    )}
                  >
                    <span 
                      className="size-3.5 rounded-full shadow-md" 
                      style={{ backgroundColor: entry.color }} 
                    />
                    <div className="flex flex-col -space-y-0.5">
                      <span className="text-[13px] font-bold text-foreground leading-tight">{entry.name}</span>
                      <span className="text-[11px] text-muted-foreground font-semibold">
                        {entry.percentage.toFixed(0)}%
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-1000">
            <div className="size-14 rounded-2xl bg-muted/20 flex items-center justify-center mb-4">
               <PieIcon className="size-7 text-muted-foreground/40" />
            </div>
            <p className="text-muted-foreground text-sm font-medium italic">    
              {t("reports:charts.structure.no_data_description")}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};