"use client";

import * as React from "react";
import { CalendarDays, CalendarRange, Zap, XCircle } from "lucide-react";
import { useTransactionFilters } from "../hooks/useTransactionFilters";
import { WalletMultiSelect } from "./filters/WalletMultiSelect";
import { BudgetMultiSelect } from "./filters/BudgetMultiSelect";
import { CategoryMultiSelect } from "./filters/CategoryMultiSelect"; 
import { TransactionTypeSelect } from "./filters/TransactionTypeSelect";
import { AmountFilter } from "./filters/AmountFilter";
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
  const { filters, setFilter, resetFilters } = useTransactionFilters(keyPrefix);

  /* Check if specific scope is whitelisted */
  const isAllowed = (scope: FilterScope) => include.includes(scope);
  
  const allowedDateModes = (['month', 'presets', 'range'] as const)
    .filter(m => isAllowed(`date:${m}`));
  
  const showModeSelector = allowedDateModes.length > 1;

  /* Sync date mode if current is not in the whitelist */
  React.useEffect(() => {
    if (allowedDateModes.length > 0 && !allowedDateModes.includes(filters.dateMode as DateMode)) {
      setFilter('dateMode', allowedDateModes[0]);
    }
  }, [include, filters.dateMode, allowedDateModes, setFilter]);

  /* Enforce transaction type for strict mode views */
  React.useEffect(() => {
    if (typeMode === 'strict' && !filters.transactionType) {
      setFilter('transactionType', 'EXPENSE');
    }
  }, [typeMode, filters.transactionType, setFilter]);

  const renderActivePicker = () => {
    switch (filters.dateMode) {
      case 'month': 
        return <MonthStepper dateFrom={filters.fromDate} onUpdate={(r) => { 
          setFilter('fromDate', r.from); setFilter('toDate', r.to); 
        }} />;
      case 'presets': 
        return <DatePresetSelect onUpdate={(r) => { 
          setFilter('fromDate', r.from); setFilter('toDate', r.to); 
        }} />;
      case 'range': 
        return (
          <DateRangePicker 
            from={filters.fromDate ?? undefined} 
            to={filters.toDate ?? undefined} 
            onUpdate={(r) => {
              setFilter('fromDate', r?.from?.toISOString().split('T')[0] ?? null);
              setFilter('toDate', r?.to?.toISOString().split('T')[0] ?? null);
            }} 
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
              <Select value={filters.dateMode} onValueChange={(v) => setFilter('dateMode', v)}>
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
            onChange={(min, max) => { setFilter('minAmount', min); setFilter('maxAmount', max); }} 
          />
        )}
        {isAllowed('type') && (
          <TransactionTypeSelect 
            value={filters.transactionType} 
            onChange={(v) => setFilter('transactionType', v)} 
            allowAll={typeMode === 'optional'} 
          />
        )}
        {isAllowed('wallet') && <WalletMultiSelect value={filters.walletIds} onChange={(v) => setFilter('walletIds', v)} />}
        {isAllowed('budget') && <BudgetMultiSelect value={filters.budgetIds} onChange={(v) => setFilter('budgetIds', v)} />}
        {isAllowed('category') && <CategoryMultiSelect value={filters.categoryIds} onChange={(v) => setFilter('categoryIds', v)} />}
      </div>

      <Button 
        variant="ghost" 
        size="sm" 
        onClick={resetFilters} 
        className="h-8 px-2 text-muted-foreground hover:text-destructive gap-1.5 transition-colors"
      >
        <XCircle className="h-3.5 w-3.5" />
        <span className="text-xs font-medium hidden sm:inline">Resetuj</span>
      </Button>
    </div>
  );
};