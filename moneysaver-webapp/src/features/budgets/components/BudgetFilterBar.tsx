"use client";

import * as React from "react";
import { Filter, XCircle, ChevronDown, ChevronUp } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useBudgetFilters } from "../hooks/useBudgetFilters";
import { cn } from "@/lib/utils";
import { BudgetStatus } from "@/api/generated/models";

// UI Components
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DateRangePicker } from "@/components/common/DateRangePicker";

interface Props {
  className?: string;
  keyPrefix?: string;
}

export const BudgetFilterBar = ({ className, keyPrefix }: Props) => {
  const { t } = useTranslation(["budgets", "common"]);
  const { filters, setFilters, resetFilters } = useBudgetFilters(keyPrefix);
  const [isExpanded, setIsExpanded] = React.useState(false);

  const activeFiltersCount = React.useMemo(() => {
    let count = 0;
    if (filters.status) count++;
    if (filters.fromDate || filters.toDate) count++;
    return count;
  }, [filters]);

  const Label = ({ children }: { children: React.ReactNode }) => (
    <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-muted-foreground/70 ml-1">
      {children}
    </span>
  );

  return (
    <div className={cn("flex flex-col gap-3 w-full", className)}>
      {/* --- MOBILE HEADER --- */}
      <div className="flex items-center justify-between md:hidden pb-1">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full justify-between h-10 border-dashed"
        >
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">{t("filters.label")}</span>
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="h-5 px-1.5 text-[10px] ml-1">
                {activeFiltersCount}
              </Badge>
            )}
          </div>
          {isExpanded ? <ChevronUp className="h-4 w-4 opacity-50" /> : <ChevronDown className="h-4 w-4 opacity-50" />}
        </Button>
      </div>

      {/* --- FILTERS CONTAINER --- */}
      <div className={cn(
        "flex-wrap items-end gap-3",
        isExpanded ? "flex" : "hidden md:flex"
      )}>
        
        {/* --- 1. STATUS FILTER --- */}
        <div className="flex flex-col w-full sm:w-48">
          <Label>{t("filters.sections.status")}</Label>
          <div className="h-9 w-full">
            <Select 
              value={filters.status ?? "all"} 
              onValueChange={(v) => setFilters({ status: v === "all" ? undefined : (v as BudgetStatus) })}
            >
              <SelectTrigger className="h-full text-xs bg-background shadow-sm">
                <SelectValue placeholder={t("filters.status.all")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" className="text-xs">{t("filters.status.all")}</SelectItem>
                <SelectItem value="Active" className="text-xs">{t("filters.status.active")}</SelectItem>
                <SelectItem value="Completed" className="text-xs">{t("filters.status.completed")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* --- 2. DATE RANGE FILTER --- */}
        <div className="flex flex-col w-full sm:w-auto">
          <Label>{t("filters.sections.date_range")}</Label>
          <div className={cn(
            "flex items-center bg-background border rounded-md shadow-sm transition-all overflow-hidden",
            "h-auto p-1 sm:p-0 sm:h-9"
          )}>
             <div className="flex-1 min-w-0 flex items-center justify-center sm:justify-start w-full">
                <DateRangePicker 
                  from={filters.fromDate ?? undefined} 
                  to={filters.toDate ?? undefined} 
                  onUpdate={(r) => setFilters({ 
                    fromDate: r?.from?.toISOString().split("T")[0], 
                    toDate: r?.to?.toISOString().split("T")[0] 
                  })} 
                />
             </div>
          </div>
        </div>

        {/* --- 3. RESET BUTTON --- */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => resetFilters()}
          className={cn(
            "h-9 px-3 text-muted-foreground hover:text-destructive gap-1.5 transition-colors",
            "w-full sm:w-auto sm:ml-auto justify-center sm:justify-start mt-2 sm:mt-0"
          )}
        >
          <XCircle className="h-4 w-4" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            {t("filters.actions.reset")}
          </span>
        </Button>
      </div>
    </div>
  );
};