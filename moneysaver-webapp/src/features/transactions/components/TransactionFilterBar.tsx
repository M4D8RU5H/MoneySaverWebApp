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

type TransactionTypeMode = 'optional' | 'strict';
type DateMode = 'month' | 'presets' | 'range';
type DateModeScope = `date:${DateMode}`;
type FilterScope = 'wallet' | 'budget' | 'category' | 'type' | 'date' | 'amount' | DateModeScope;

const ALL_FILTERS: FilterScope[] = [
  'wallet', 'budget', 'category', 'type', 'date', 'amount', 
  'date:month', 'date:presets', 'date:range'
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
  typeMode = 'optional' 
}: Props) => {
  const { t } = useTranslation("common");
  const { filters, setFilters, resetFilters } = useTransactionFilters(keyPrefix);

  const isAllowed = (scope: FilterScope) => include.includes(scope);
  const allowedDateModes = (['month', 'presets', 'range'] as const)
    .filter(m => isAllowed(`date:${m}`));
  
  const showModeSelector = allowedDateModes.length > 1;

  /* Sync date mode if current is not in the whitelist */
  React.useEffect(() => {
    if (allowedDateModes.length > 0 && !allowedDateModes.includes(filters.dateMode as DateMode)) {
      setFilters({ dateMode: allowedDateModes[0] });
    }
  }, [include, filters.dateMode, allowedDateModes]);

  /* Enforce transaction type for strict mode views */
  React.useEffect(() => {
    if (typeMode === 'strict' && !filters.transactionType) {
      setFilters({ transactionType: 'EXPENSE' });
    }
  }, [typeMode, filters.transactionType]);

  const renderActivePicker = () => {
    switch (filters.dateMode) {
      case 'month': 
        return (
          <MonthStepper 
            dateFrom={filters.fromDate} 
            onUpdate={(r) => setFilters({ fromDate: r.from, toDate: r.to, range: null })} 
          />
        );
      case 'presets': 
        return (
          <DatePresetSelect 
            value={filters.range} 
            onUpdate={(r, presetKey) => {  
              setFilters({ fromDate: r.from, toDate: r.to, range: presetKey }); 
            }} 
          />
        );
      case 'range': 
        return (
          <DateRangePicker 
            from={filters.fromDate ?? undefined} 
            to={filters.toDate ?? undefined} 
            onUpdate={(r) => setFilters({ 
              fromDate: r?.from?.toISOString().split('T')[0] ?? null, 
              toDate: r?.to?.toISOString().split('T')[0] ?? null,
              range: null 
            })} 
          />
        );
      default: 
        return null;
    }
  };

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {isAllowed('date') && allowedDateModes.length > 0 && (
        <div className="flex items-center bg-background border rounded-md p-0.5 shadow-sm">
          {showModeSelector && (
            <>
              <Select 
                value={filters.dateMode ?? ""} 
                onValueChange={(v) => setFilters({ dateMode: v as DateMode })}
              >
                <SelectTrigger className="w-9.5 h-8 border-none bg-transparent focus:ring-0 shadow-none px-2">
                  {filters.dateMode === 'month' && <CalendarDays className="h-4 w-4 text-muted-foreground" />}
                  {filters.dateMode === 'presets' && <Zap className="h-4 w-4 text-muted-foreground" />}
                  {filters.dateMode === 'range' && <CalendarRange className="h-4 w-4 text-muted-foreground" />}
                </SelectTrigger>
                <SelectContent align="start">
                  {allowedDateModes.map(m => (
                    <SelectItem key={m} value={m} className="text-xs uppercase font-medium">
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Separator orientation="vertical" className="h-5 mx-1" />
            </>
          )}
          {!showModeSelector && (
             <div className="px-2 text-muted-foreground/30">
                {filters.dateMode === 'month' && <CalendarDays className="h-3.5 w-3.5" />}
                {filters.dateMode === 'presets' && <Zap className="h-3.5 w-3.5" />}
                {filters.dateMode === 'range' && <CalendarRange className="h-3.5 w-3.5" />}
             </div>
          )}
          <div className="flex items-center min-h-8">{renderActivePicker()}</div>
        </div>
      )}

      <div className="flex items-center gap-2">
        {isAllowed('amount') && (
          <AmountFilter 
            minAmount={filters.minAmount} 
            maxAmount={filters.maxAmount} 
            onChange={(min, max) => setFilters({ minAmount: min, maxAmount: max })} 
          />
        )}
        {isAllowed('type') && (
          <TransactionTypeSelect 
            value={filters.transactionType} 
            onChange={(v) => setFilters({ transactionType: v })} 
            allowAll={typeMode === 'optional'} 
          />
        )}
        {isAllowed('wallet') && <WalletMultiSelect value={filters.walletIds} onChange={(v) => setFilters({ walletIds: v })} />}
        {isAllowed('budget') && <BudgetMultiSelect value={filters.budgetIds} onChange={(v) => setFilters({ budgetIds: v })} />}
        {isAllowed('category') && <CategoryMultiSelect value={filters.categoryIds} onChange={(v) => setFilters({ categoryIds: v })} />}
      </div>

      <Button 
        variant="ghost" 
        size="sm" 
        onClick={() => resetFilters()} 
        className="h-8 px-2 text-muted-foreground hover:text-destructive gap-1.5 transition-colors"
      >
        <XCircle className="h-3.5 w-3.5" />
        <span className="text-xs font-medium hidden sm:inline">{t("actions.reset")}</span>
      </Button>
    </div>
  );
};