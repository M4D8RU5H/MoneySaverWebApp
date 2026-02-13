"use client";

import * as React from "react";
import { 
  CalendarDays, CalendarRange, Zap, XCircle, Filter, 
  ChevronDown, ChevronUp, CheckCircle2, CircleDot, Layers, HelpCircle 
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useBudgetFilters } from "../hooks/useBudgetFilters";
import { cn } from "@/lib/utils";
import { BudgetStatus } from "@/api/generated/models";
import { DateRangePreset, resolveDateRange } from "@/utils";
import { format } from "date-fns"; // Dodany import

// Shared Components
import { DateRangePicker } from "@/components/common/DateRangePicker";
import { MonthStepper } from "@/components/common/MonthStepper";
import { DatePresetSelect } from "@/components/common/DatePresetSelect";

// UI Components
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

type DateMode = "month" | "presets" | "range";

interface Props {
  className?: string;
  keyPrefix?: string;
}

export const BudgetFilterBar = ({ className, keyPrefix }: Props) => {
  const { t } = useTranslation(["common", "budgets"]);
  const { filters, setFilters, resetFilters } = useBudgetFilters(keyPrefix);
  
  const [isExpanded, setIsExpanded] = React.useState(false);

  const handleDateModeChange = (newMode: DateMode) => {
    if (newMode === "range") {
      setFilters({ dateMode: newMode, range: undefined });
    } else if (newMode === "presets") {
      const defaultPreset = DateRangePreset.Last30Days;
      const { fromDate, toDate } = resolveDateRange(defaultPreset);
      setFilters({ dateMode: newMode, range: defaultPreset, fromDate, toDate });
    } else { // month
      const { fromDate, toDate } = resolveDateRange(DateRangePreset.ThisMonth);
      setFilters({ dateMode: newMode, range: undefined, fromDate, toDate });
    }
  };

  const renderActivePicker = () => {
    switch (filters.dateMode) {
      case "month":
        return <MonthStepper dateFrom={filters.fromDate} onUpdate={(r) => setFilters({ fromDate: r.from, toDate: r.to, range: undefined })} />;
      case "presets":
        return <DatePresetSelect value={filters.range} onUpdate={(r, p) => setFilters({ fromDate: r.from, toDate: r.to, range: p })} />;
      case "range":
        return (
          <DateRangePicker
            from={filters.fromDate ?? undefined}
            to={filters.toDate ?? undefined}
            onUpdate={(r) => {
              // Kluczowa zmiana: używamy format() zamiast toISOString()
              const start = r?.from ? format(r.from, "yyyy-MM-dd") : undefined;
              const end = r?.to ? format(r.to, "yyyy-MM-dd") : undefined;
              
              setFilters({
                fromDate: start,
                toDate: end,
                range: undefined,
              });
            }}
          />
        );
      default: return null;
    }
  };

  const Label = ({ children, tooltip }: { children: React.ReactNode; tooltip?: string }) => (
    <div className="flex items-center gap-1 mb-1.5 ml-1">
      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/70">
        {children}
      </span>
      {tooltip && (
        <TooltipProvider>
          <Tooltip delayDuration={300}>
            <TooltipTrigger asChild>
              <HelpCircle className="size-3 text-muted-foreground/40 cursor-help transition-colors hover:text-muted-foreground" />
            </TooltipTrigger>
            <TooltipContent side="top" className="max-w-[260px] text-[11px] leading-relaxed p-3">
              {tooltip}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
    </div>
  );

  return (
    <div className={cn("flex flex-col gap-3 w-full", className)}>
      <div className="md:hidden">
        <Button 
          variant="outline" size="sm" 
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full justify-between h-10 border-dashed"
        >
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Filtrowanie budżetów</span>
          </div>
          {isExpanded ? <ChevronUp className="h-4 w-4 opacity-50" /> : <ChevronDown className="h-4 w-4 opacity-50" />}
        </Button>
      </div>

      <div className={cn("flex-wrap items-end gap-4", isExpanded ? "flex" : "hidden md:flex")}>
        <div className="flex flex-col w-full sm:w-56">
          <Label>{t("budgets:filters.sections.status")}</Label>
          <Select 
            value={filters.rawStatus} 
            onValueChange={(v) => setFilters({ status: v === "all" ? undefined : v as BudgetStatus })}
          >
            <SelectTrigger className="h-9 shadow-sm bg-background">
              <div className="flex items-center gap-2">
                {filters.rawStatus === "all" && <Layers className="size-3.5 text-muted-foreground" />}
                {filters.rawStatus === BudgetStatus.Active && <CircleDot className="size-3.5 text-emerald-500" />}
                {filters.rawStatus === BudgetStatus.Completed && <CheckCircle2 className="size-3.5 text-slate-400" />}
                <SelectValue placeholder={t("budgets:filters.status.all")} />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("budgets:filters.status.all")}</SelectItem>
              <SelectItem value={BudgetStatus.Active}>{t("budgets:filters.status.active")}</SelectItem>
              <SelectItem value={BudgetStatus.Completed}>{t("budgets:filters.status.completed")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col w-full sm:w-auto">
          <Label tooltip={t("budgets:filters.sections.date_range_tooltip")}>
            {t("budgets:filters.sections.date_range")}
          </Label>
          <div className="flex items-center bg-background border rounded-md shadow-sm h-9 overflow-hidden focus-within:ring-1 focus-within:ring-ring transition-all">
            <Select value={filters.dateMode ?? ""} onValueChange={(v) => handleDateModeChange(v as DateMode)}>
              <SelectTrigger className="w-10 h-full border-none bg-transparent focus:ring-0 shadow-none px-0 flex justify-center shrink-0 hover:bg-muted/50 rounded-none">
                {filters.dateMode === "month" && <CalendarDays className="h-4 w-4 text-muted-foreground" />}
                {filters.dateMode === "presets" && <Zap className="h-4 w-4 text-muted-foreground" />}
                {filters.dateMode === "range" && <CalendarRange className="h-4 w-4 text-muted-foreground" />}
              </SelectTrigger>
              <SelectContent align="start">
                <SelectItem value="month" className="text-xs uppercase font-medium">{t("common:filters.date_modes.month")}</SelectItem>
                <SelectItem value="presets" className="text-xs uppercase font-medium">{t("common:filters.date_modes.presets")}</SelectItem>
                <SelectItem value="range" className="text-xs uppercase font-medium">{t("common:filters.date_modes.range")}</SelectItem>
              </SelectContent>
            </Select>
            <Separator orientation="vertical" className="h-5 mx-0.5 shrink-0" />
            <div className="flex-1 min-w-[150px] flex items-center">
              {renderActivePicker()}
            </div>
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => resetFilters()}
          className="h-9 px-3 text-muted-foreground hover:text-destructive hover:bg-destructive/5 gap-1.5 sm:self-end transition-colors"
        >
          <XCircle className="h-4 w-4" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            {t("common:filters.actions.reset")}
          </span>
        </Button>
      </div>
    </div>
  );
};