"use client";

import * as React from "react";
import { CalendarDays, CalendarRange, Zap, XCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useTransactionFilters } from "../hooks/useTransactionFilters";
import { WalletMultiSelect } from "./filters/WalletMultiSelect";
import { BudgetMultiSelect } from "./filters/BudgetMultiSelect";
import { CategoryMultiSelect } from "./filters/CategoryMultiSelect";
import { TransactionTypeSelect } from "./filters/TransactionTypeSelect";
import { AmountFilter } from "./filters/AmountRangeSelect";
import { DateRangePicker } from "@/components/common/DateRangePicker";
import { MonthStepper } from "@/components/common/MonthStepper";
import { DatePresetSelect } from "@/components/common/DatePresetSelect";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { TransactionType } from "@/api/generated/models";
import { cn } from "@/lib/utils";

type TransactionTypeMode = "optional" | "strict";
type DateMode = "month" | "presets" | "range";
type DateModeScope = `date:${DateMode}`;
type FilterScope = "wallet" | "budget" | "category" | "type" | "date" | "amount" | DateModeScope;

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
  const { t } = useTranslation("common");
  const { filters, setFilters, resetFilters } = useTransactionFilters(keyPrefix);

  const isAllowed = (scope: FilterScope) => include.includes(scope);

  const isIncome = React.useMemo(() => {
    if (!filters.transactionType) return false;
    return String(filters.transactionType).toLowerCase() === String(TransactionType.Income).toLowerCase();
  }, [filters.transactionType]);

  const allowedDateModes = (["month", "presets", "range"] as const).filter((m) =>
    isAllowed(`date:${m}`)
  );

  const showModeSelector = allowedDateModes.length > 1;

  const Label = ({ children }: { children: React.ReactNode }) => (
    <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-muted-foreground/70 ml-1">
      {children}
    </span>
  );

  React.useEffect(() => {
    if (allowedDateModes.length > 0 && !allowedDateModes.includes(filters.dateMode as DateMode)) {
      setFilters({ dateMode: allowedDateModes[0] });
    }
    if (typeMode === "strict" && !filters.transactionType) {
      setFilters({ transactionType: TransactionType.Expense });
    }
  }, [filters.dateMode, allowedDateModes, filters.transactionType, typeMode, setFilters]);

  const renderActivePicker = () => {
    switch (filters.dateMode) {
      case "month":
        return (
          <MonthStepper
            dateFrom={filters.fromDate}
            onUpdate={(r) => setFilters({ fromDate: r.from, toDate: r.to, range: undefined })}
          />
        );
      case "presets":
        return (
          <DatePresetSelect
            // Gwarancja, że Select otrzyma wartość lub pusty string dla placeholder'a
            value={filters.range ?? ""}
            onUpdate={(r, presetKey) => setFilters({ fromDate: r.from, toDate: r.to, range: presetKey })}
          />
        );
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
    <div className={cn("flex flex-wrap items-end gap-3", className)}>
      {isAllowed("date") && allowedDateModes.length > 0 && (
        <div className="flex flex-col">
          <Label>{t("filters.sections.date")}</Label>
          <div className="flex items-center bg-background border rounded-md px-1 h-9 shadow-sm">
            {showModeSelector && (
              <>
                <Select
                  value={filters.dateMode ?? ""}
                  onValueChange={(v) => setFilters({ dateMode: v as DateMode })}
                >
                  <SelectTrigger className="w-8 h-7 border-none bg-transparent focus:ring-0 shadow-none px-0 flex justify-center">
                    {filters.dateMode === "month" && <CalendarDays className="h-4 w-4 text-muted-foreground" />}
                    {filters.dateMode === "presets" && <Zap className="h-4 w-4 text-muted-foreground" />}
                    {filters.dateMode === "range" && <CalendarRange className="h-4 w-4 text-muted-foreground" />}
                  </SelectTrigger>
                  <SelectContent align="start">
                    {allowedDateModes.map((m) => (
                      <SelectItem key={m} value={m} className="text-xs uppercase font-medium">{m}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Separator orientation="vertical" className="h-4 mx-1" />
              </>
            )}
            <div className="flex items-center h-full">{renderActivePicker()}</div>
          </div>
        </div>
      )}

      {isAllowed("amount") && (
        <div className="flex flex-col">
          <Label>{t("filters.sections.amount")}</Label>
          <div className="h-9">
            <AmountFilter
              minAmount={filters.minAmount ?? null}
              maxAmount={filters.maxAmount ?? null}
              onChange={(min, max) => setFilters({ minAmount: min ?? undefined, maxAmount: max ?? undefined })}
            />
          </div>
        </div>
      )}

      {isAllowed("type") && (
        <div className="flex flex-col">
          <Label>{t("filters.sections.type")}</Label>
          <div className="h-9">
            <TransactionTypeSelect
              value={filters.transactionType ?? null}
              onChange={(v) => setFilters({ transactionType: v ? (v as TransactionType) : undefined })}
              allowAll={typeMode === "optional"}
            />
          </div>
        </div>
      )}

      {isAllowed("wallet") && (
        <div className="flex flex-col">
          <Label>{t("filters.sections.wallets")}</Label>
          <div className="h-9">
            <WalletMultiSelect value={filters.walletIds} onChange={(v) => setFilters({ walletIds: v })} />
          </div>
        </div>
      )}

      {isAllowed("budget") && (
        <div className="flex flex-col">
          <Label>{t("filters.sections.budgets")}</Label>
          <div className="h-9">
            <BudgetMultiSelect 
              value={filters.budgetIds} 
              onChange={(v) => setFilters({ budgetIds: v })} 
              disabled={isIncome}
            />
          </div>
        </div>
      )}

      {isAllowed("category") && (
        <div className="flex flex-col">
          <Label>{t("filters.sections.categories")}</Label>
          <div className="h-9">
            <CategoryMultiSelect 
              value={filters.categoryIds} 
              onChange={(v) => setFilters({ categoryIds: v })} 
              transactionType={filters.transactionType as TransactionType}
            />
          </div>
        </div>
      )}

      <Button
        variant="ghost"
        size="sm"
        onClick={() => resetFilters()}
        className="h-9 px-3 text-muted-foreground hover:text-destructive gap-1.5"
      >
        <XCircle className="h-4 w-4" />
        <span className="text-xs font-semibold uppercase tracking-wider">{t("filters.actions.reset")}</span>
      </Button>
    </div>
  );
};