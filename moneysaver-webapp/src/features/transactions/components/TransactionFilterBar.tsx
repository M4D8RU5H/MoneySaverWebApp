"use client";

import * as React from "react";
import { CalendarDays, CalendarRange, Zap, XCircle, Filter, ChevronDown, ChevronUp } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useTransactionFilters } from "../hooks/useTransactionFilters";
import { cn } from "@/lib/utils";
import { TransactionType } from "@/api/generated/models";
import { DateRangePreset, resolveDateRange } from "@/utils"; // Added resolveDateRange

// Components
import { WalletMultiSelect } from "../../../components/common/WalletMultiSelect";
import { BudgetMultiSelect } from "../../../components/common/BudgetMultiSelect";
import { CategoryMultiSelect } from "../../../components/common/CategoryMultiSelect";
import { TransactionTypeSelect } from "../../../components/common/TransactionTypeSelect";
import { AmountFilter } from "../../../components/common/AmountRangeSelect";
import { DateRangePicker } from "@/components/common/DateRangePicker";
import { MonthStepper } from "@/components/common/MonthStepper";
import { DatePresetSelect } from "@/components/common/DatePresetSelect";

// UI Components
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

// Types
type TransactionTypeMode = "optional" | "strict";
type DateMode = "month" | "presets" | "range";
type FilterScope = "wallet" | "budget" | "category" | "type" | "date" | "amount" | `date:${DateMode}`;

const ALL_FILTERS: FilterScope[] = [
  "wallet", "budget", "category", "type", "date", "amount",
  "date:month", "date:presets", "date:range",
];

interface Props {
  include?: FilterScope[];
  className?: string;
  keyPrefix?: string;
  typeMode?: TransactionTypeMode;
}

export const TransactionFilterBar = ({
  include = ALL_FILTERS,
  className,
  keyPrefix,
  typeMode = "optional",
}: Props) => {
  const { t } = useTranslation(["common", "transactions"]);
  const { filters, setFilters, resetFilters } = useTransactionFilters(keyPrefix);
  
  const [isExpanded, setIsExpanded] = React.useState(false);

  const isAllowed = (scope: FilterScope) => include.includes(scope);
  const isIncome = React.useMemo(() => 
    String(filters.transactionType).toLowerCase() === String(TransactionType.Income).toLowerCase(), 
  [filters.transactionType]);

  const allowedDateModes = (["month", "presets", "range"] as const).filter((m) => isAllowed(`date:${m}`));
  const showModeSelector = allowedDateModes.length > 1;

  const activeFiltersCount = React.useMemo(() => {
    let count = 0;
    if (filters.walletIds?.length > 0) count++;
    if (filters.categoryIds?.length > 0) count++;
    if (filters.budgetIds?.length > 0) count++;
    if (filters.minAmount !== undefined || filters.maxAmount !== undefined) count++;
    if (filters.transactionType && typeMode === "optional") count++;
    return count;
  }, [filters, typeMode]);

  React.useEffect(() => {
    if (allowedDateModes.length > 0 && !allowedDateModes.includes(filters.dateMode as DateMode)) {
      setFilters({ dateMode: allowedDateModes[0] });
    }
    if (typeMode === "strict" && !filters.transactionType) {
      setFilters({ transactionType: TransactionType.Expense });
    }
  }, [filters.dateMode, allowedDateModes, filters.transactionType, typeMode, setFilters]);

  // --- CHANGED LOGIC HERE ---
  const handleDateModeChange = (newMode: DateMode) => {
    if (newMode === "range") {
      setFilters({
        dateMode: newMode,
        range: undefined 
      });
    } else if (newMode === "presets") {
      // Calculate dates for the default preset immediately
      const defaultPreset = DateRangePreset.Last30Days;
      const { fromDate, toDate } = resolveDateRange(defaultPreset);

      setFilters({
        dateMode: newMode,
        range: defaultPreset,
        fromDate: fromDate, // Set calculated date immediately
        toDate: toDate      // Set calculated date immediately
      });
    } else { // month
      // Calculate dates for the current month immediately
      const { fromDate, toDate } = resolveDateRange(DateRangePreset.ThisMonth);

      setFilters({
        dateMode: newMode,
        range: undefined,
        fromDate: fromDate, // Set calculated date immediately
        toDate: toDate      // Set calculated date immediately
      });
    }
  };

  const Label = ({ children }: { children: React.ReactNode }) => (
    <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-muted-foreground/70 ml-1">
      {children}
    </span>
  );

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
            onUpdate={(r) => setFilters({
              fromDate: r?.from?.toISOString().split("T")[0],
              toDate: r?.to?.toISOString().split("T")[0],
              range: undefined,
            })}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className={cn("flex flex-col gap-3 w-full", className)}>
      
      {/* --- MOBILE HEADER --- */}
      <div className="flex items-center justify-between md:hidden pb-2">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full justify-between h-10 border-dashed"
        >
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Filters</span>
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

        {/* --- 1. DATE --- */}
        {isAllowed("date") && allowedDateModes.length > 0 && (
          <div className="flex flex-col w-full sm:w-auto">
            <Label>{t("filters.sections.date")}</Label>
            <div className={cn(
              "flex items-center bg-background border rounded-md shadow-sm transition-all overflow-hidden",
              filters.dateMode === "range" ? "h-auto p-1 sm:p-0 sm:h-9" : "h-9 p-0"
            )}>
              {showModeSelector && (
                <>
                  <Select
                    value={filters.dateMode ?? ""}
                    onValueChange={(v) => handleDateModeChange(v as DateMode)}
                  >
                    <SelectTrigger className="w-9 h-full border-none bg-transparent focus:ring-0 shadow-none px-0 flex justify-center shrink-0 hover:bg-muted/50 rounded-none">
                      {filters.dateMode === "month" && <CalendarDays className="h-4 w-4 text-muted-foreground" />}
                      {filters.dateMode === "presets" && <Zap className="h-4 w-4 text-muted-foreground" />}
                      {filters.dateMode === "range" && <CalendarRange className="h-4 w-4 text-muted-foreground" />}
                    </SelectTrigger>
                    <SelectContent align="start">
                      {allowedDateModes.map((m) => (
                        <SelectItem key={m} value={m} className="text-xs uppercase font-medium">
                          {t(`filters.date_modes.${m}`)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Separator orientation="vertical" className="h-5 mx-0.5 shrink-0" />
                </>
              )}
              {/* Force flex-1 and center alignment on mobile if needed */}
              <div className="flex-1 min-w-0 flex items-center justify-center sm:justify-start w-full">
                {renderActivePicker()}
              </div>
            </div>
          </div>
        )}

        {/* --- 2. AMOUNT --- */}
        {isAllowed("amount") && (
          <div className="flex flex-col w-full sm:w-auto">
            <Label>{t("filters.sections.amount")}</Label>
            <AmountFilter
              minAmount={filters.minAmount ?? null}
              maxAmount={filters.maxAmount ?? null}
              onChange={(min, max) => setFilters({ minAmount: min ?? undefined, maxAmount: max ?? undefined })}
            />
          </div>
        )}

        {/* --- 3. TYPE --- */}
        {isAllowed("type") && (
          <div className="flex flex-col w-full sm:w-auto">
            <Label>{t("filters.sections.type")}</Label>
            <div className="h-9 w-full sm:w-auto">
              <TransactionTypeSelect
                value={filters.transactionType ?? null}
                onChange={(v) => setFilters({ transactionType: v ? (v as TransactionType) : undefined })}
                allowAll={typeMode === "optional"}
              />
            </div>
          </div>
        )}

        {/* --- 4. WALLETS --- */}
        {isAllowed("wallet") && (
          <div className="flex flex-col w-full sm:w-auto">
            <Label>{t("filters.sections.wallets")}</Label>
            <div className="h-9 w-full sm:w-auto">
              <WalletMultiSelect 
                value={filters.walletIds} 
                onChange={(v) => setFilters({ walletIds: v })} 
              />
            </div>
          </div>
        )}

        {/* --- 5. BUDGETS --- */}
        {isAllowed("budget") && (
          <div className="flex flex-col w-full sm:w-auto">
            <Label>{t("filters.sections.budgets")}</Label>
            <div className="h-9 w-full sm:w-auto">
              <BudgetMultiSelect 
                value={filters.budgetIds} 
                onChange={(v) => setFilters({ budgetIds: v })} 
                disabled={isIncome} 
              />
            </div>
          </div>
        )}

        {/* --- 6. CATEGORIES --- */}
        {isAllowed("category") && (
          <div className="flex flex-col w-full sm:w-auto">
            <Label>{t("filters.sections.categories")}</Label>
            <div className="h-9 w-full sm:w-auto">
              <CategoryMultiSelect 
                value={filters.categoryIds} 
                onChange={(v) => setFilters({ categoryIds: v })} 
                transactionType={filters.transactionType as TransactionType}
              />
            </div>
          </div>
        )}

        {/* --- RESET --- */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => resetFilters()}
          className="h-9 px-3 text-muted-foreground hover:text-destructive gap-1.5 sm:self-end w-full sm:w-auto justify-center sm:justify-start mt-2 sm:mt-0"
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