// src/features/transactions/components/TransactionList.tsx
import { format, isToday, isYesterday, parseISO } from "date-fns";
import { pl } from "date-fns/locale";
import type { TransactionListItemResponse } from "@/api/generated/models";
import { TransactionItem } from "./TransactionItem";
import { Plus, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TransactionListProps {
  transactions: TransactionListItemResponse[];
  isLoading: boolean;
  onEdit?: (params: { transactionId: string; walletId: string }) => void;
}

export const TransactionList = ({ transactions, isLoading, onEdit }: TransactionListProps) => {
  if (isLoading) return <TransactionListSkeleton />;
  if (!transactions || transactions.length === 0) return <EmptyState />;

  // Grouping logic
  const groupedTransactions = transactions.reduce((groups, transaction) => {
    const date = transaction.date ? transaction.date.split('T')[0] : 'unknown';
    if (!groups[date]) groups[date] = [];
    groups[date].push(transaction);
    return groups;
  }, {} as Record<string, TransactionListItemResponse[]>);

  const sortedDates = Object.keys(groupedTransactions).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  const formatDateLabel = (dateStr: string) => {
    if (dateStr === 'unknown') return "Data nieznana";
    const date = parseISO(dateStr);
    if (isToday(date)) return "Dzisiaj";
    if (isYesterday(date)) return "Wczoraj";
    return format(date, "d MMMM yyyy", { locale: pl });
  };

  return (
    <div className="space-y-6">
      {sortedDates.map((date) => (
        <div key={date} className="space-y-2">
          <div className="flex items-center gap-4 px-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/60 whitespace-nowrap">
              {formatDateLabel(date)}
            </span>
            <div className="h-px w-full bg-muted/40" />
          </div>

          <div className="space-y-2">
            {groupedTransactions[date].map((transaction) => {
              const { transactionId, walletId } = transaction;
              return (
                <TransactionItem 
                  key={transactionId}
                  data={transaction} 
                  onClick={() => {
                    if (transactionId && walletId) {
                      onEdit?.({ transactionId, walletId });
                    }
                  }}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};


const TransactionListSkeleton = () => (
  <div className="space-y-6">
    {Array.from({ length: 3 }).map((_, groupIndex) => (
      <div key={groupIndex} className="space-y-3">
        <div className="h-3 w-24 bg-muted/40 rounded ml-2 animate-pulse" />
        <div className="space-y-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between p-3 border rounded-xl animate-pulse">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-muted" />
                <div className="space-y-2">
                  <div className="h-4 w-24 bg-muted rounded" />
                  <div className="h-3 w-32 bg-muted/60 rounded" />
                </div>
              </div>
              <div className="h-5 w-16 bg-muted rounded" />
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);


const EmptyState = ({ 
  onAddClick, 
  title = "Brak transakcji", 
  description = "Nie znaleźliśmy żadnych operacji w wybranym okresie." 
}: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center p-8 text-center border-2 border-dashed rounded-xl bg-muted/10">
    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted">
      <SearchX className="w-6 h-6 text-muted-foreground" />
    </div>
    <h3 className="mt-4 text-base font-semibold">{title}</h3>
    <p className="mt-2 text-xs text-muted-foreground max-w-62.5 leading-relaxed">
      {description}
    </p>
    {onAddClick && (
      <Button onClick={onAddClick} variant="outline" className="mt-6 gap-2 h-9 text-xs font-bold">
        <Plus className="w-3.5 h-3.5" />
        Dodaj transakcję
      </Button>
    )}
  </div>
);

interface EmptyStateProps {
  onAddClick?: () => void;
  title?: string;
  description?: string;
}