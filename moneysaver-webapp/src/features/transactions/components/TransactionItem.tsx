// src/features/transactions/components/TransactionItem.tsx
import { useMemo } from 'react';
import { format } from 'date-fns';
import { pl } from 'date-fns/locale';
import { type TransactionListItemResponse } from "@/api/generated/models";
import { cn } from "@/lib/utils";
import { getIconByKey } from "@/features/visuals/utils/icon-mapper"; 
import { formatCurrency } from "@/features/currencies/utils/currency-format"; 

interface TransactionItemProps {
  data: TransactionListItemResponse;
  onClick?: () => void;
}

export const TransactionItem = ({ data, onClick }: TransactionItemProps) => {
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
    <div 
      onClick={onClick}
      className="flex items-center justify-between p-3 bg-card border rounded-xl hover:bg-accent/40 transition-all cursor-pointer group"
    >
      <div className="flex items-center gap-3">
        <div 
          className="w-10 h-10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"
          style={{ 
            backgroundColor: `${categoryColor}25`,
            color: categoryColor 
          }}
        >
          <CategoryIcon className="w-5 h-5" strokeWidth={2.5} />
        </div>

        <div className="flex flex-col">
          <span className="font-semibold text-sm">
            {category?.name ?? 'Bez kategorii'}
          </span>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="truncate max-w-25">{walletName}</span>
            <span className="text-[10px] opacity-50">•</span>
            <span>
              {date ? format(new Date(date), 'dd MMM yyyy', { locale: pl }) : '-'}
            </span>
          </div>
        </div>
      </div>

      <div className={cn(
        "text-sm font-bold tracking-tight tabular-nums",
        isExpense && "text-destructive",
        isIncome && "text-emerald-600"
      )}>
        {isExpense? '-' : ''}{formattedAmount}
      </div>
    </div>
  );
};