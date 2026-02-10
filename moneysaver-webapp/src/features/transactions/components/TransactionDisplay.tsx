// src/features/transactions/components/TransactionDisplay.tsx
import { useMemo } from 'react';
import { format } from 'date-fns';
import { pl } from 'date-fns/locale';
import { type TransactionListItemResponse } from "@/api/generated/models";
import { cn } from "@/lib/utils";
import { getIconByKey } from "@/features/visuals/utils/icon-mapper"; 
import { formatCurrency } from "@/features/currencies/utils/currency-format"; 

interface TransactionDisplayProps {
  data: TransactionListItemResponse;
  variant?: "default" | "compact";
}

export const TransactionDisplay = ({ data, variant = "default" }: TransactionDisplayProps) => {
  const { 
    amount = 0, 
    currency, 
    category, 
    type, 
    date, 
    walletName 
  } = data;

  const CategoryIcon = getIconByKey(category?.iconKey);
  const categoryColor = category?.colorHex ?? "#64748b";

  const formattedAmount = useMemo(() => {
    return formatCurrency(amount, {
      symbol: currency?.symbol,
      symbolPosition: currency?.symbolPosition
    });
  }, [amount, currency]);

  const isExpense = type === 'Expense';
  const isIncome = type === 'Income';

  return (
    <div className="flex items-center gap-4 w-full">
        <div 
          className={cn(
            "flex items-center justify-center rounded-full shrink-0 transition-transform group-hover:scale-105",
            variant === "default" ? "size-10" : "size-8"
          )}
          style={{ 
            backgroundColor: `${categoryColor}20`,
            color: categoryColor 
          }}
        >
          <CategoryIcon className={cn(variant === "default" ? "size-5" : "size-4")} strokeWidth={2.5} />
        </div>

        <div className="flex flex-col flex-1 min-w-0">
          <span className="font-semibold text-sm truncate text-foreground">
            {category?.name ?? 'Bez kategorii'}
          </span>
          
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground/80 mt-0.5">
             {walletName && (
                <>
                   <span className="truncate max-w-[120px] font-medium text-foreground/70">{walletName}</span>
                   <span className="text-[10px] opacity-40">•</span>
                </>
             )}
             <span className="truncate">
               {date ? format(new Date(date), 'd MMM yyyy', { locale: pl }) : '-'}
             </span>
          </div>
        </div>

        <div className={cn(
          "text-sm font-bold tracking-tight tabular-nums whitespace-nowrap",
          isExpense && "text-destructive", 
          isIncome && "text-emerald-600"
        )}>
          {isExpense ? '-' : '+'}{formattedAmount}
        </div>
    </div>
  );
};