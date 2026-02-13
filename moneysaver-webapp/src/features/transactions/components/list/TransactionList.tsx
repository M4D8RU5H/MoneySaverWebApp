import { format, isToday, isYesterday, parseISO } from "date-fns";
import { pl } from "date-fns/locale";
import type { TransactionListItemResponse } from "@/api/generated/models";
import { TransactionItem } from "./TransactionItem";
import { SearchX, Plus, Lock } from "lucide-react"; // Ikona Lock
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useRemoveTransaction } from "../../hooks/api/useRemoveTransaction"; 

interface TransactionListProps {
  transactions: TransactionListItemResponse[];
  isLoading: boolean;
  onEdit?: (params: { transactionId: string; walletId: string }) => void;
  onAddClick?: () => void;
  selectedIds?: string[];
  onToggleSelection?: (id: string) => void;
  readOnly?: boolean; // Nowy prop
}

export const TransactionList = ({ 
  transactions, 
  isLoading, 
  onEdit, 
  onAddClick,
  selectedIds = [],
  onToggleSelection,
  readOnly = false // Domyślnie false
}: TransactionListProps) => {
  const { mutate: removeTransaction } = useRemoveTransaction();

  if (isLoading) return <TransactionListSkeleton />;
  
  // Jeśli brak transakcji, przekazujemy readOnly do EmptyState
  if (!transactions || transactions.length === 0) {
    return <EmptyState onAddClick={onAddClick} readOnly={readOnly} />;
  }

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
    return format(date, "d MMMM yyyy, EEEE", { locale: pl });
  };

  return (
    <div className="space-y-8">
      {sortedDates.map((date) => (
        <div key={date} className="space-y-3">
          <div className="flex items-center gap-4 px-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/70 whitespace-nowrap bg-background pr-2 z-10">
              {formatDateLabel(date)}
            </span>
            <div className="h-px w-full bg-border/60 -ml-2" />
          </div>

          <div className="grid gap-2">
            {groupedTransactions[date].map((transaction) => {
              const { transactionId, walletId } = transaction;

              if (!transactionId) return null;

              return (
                <TransactionItem 
                  key={transactionId}
                  data={transaction} 
                  
                  // Jeśli readOnly, nie zaznaczamy
                  isSelected={!readOnly && selectedIds.includes(transactionId)}

                  // Jeśli readOnly, wyłączamy togglowanie
                  onToggleSelection={
                    !readOnly && onToggleSelection 
                      ? () => onToggleSelection(transactionId) 
                      : undefined
                  }
                  
                  // Jeśli readOnly, wyłączamy edycję
                  onEdit={
                    !readOnly && walletId
                      ? () => onEdit?.({ transactionId, walletId })
                      : undefined
                  }
                  
                  // Jeśli readOnly, wyłączamy usuwanie
                  onDelete={
                    !readOnly && walletId
                      ? () => removeTransaction({ transactionId, walletId })
                      : undefined
                  }

                  // Przekazujemy flagę do komponentu itemu (stylizacja)
                  readOnly={readOnly}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

// ... Skeleton and EmptyState ...
const TransactionListSkeleton = () => (
  <div className="space-y-8">
    {Array.from({ length: 3 }).map((_, groupIndex) => (
      <div key={groupIndex} className="space-y-3">
        <div className="h-3 w-32 bg-muted/50 rounded ml-1 animate-pulse" />
        <div className="space-y-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between p-3 border rounded-xl bg-card">
              <div className="flex items-center gap-3 w-full">
                <Skeleton className="size-10 rounded-full shrink-0" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-32 opacity-60" />
                </div>
                <Skeleton className="h-5 w-16" />
              </div>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

interface EmptyStateProps {
  onAddClick?: () => void;
  title?: string;
  description?: string;
  readOnly?: boolean;
}

const EmptyState = ({ 
  onAddClick, 
  title = "Brak transakcji", 
  description = "Nie znaleźliśmy żadnych operacji w wybranym okresie.",
  readOnly
}: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center py-16 px-4 text-center border border-dashed rounded-xl bg-muted/5">
    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-muted/30 mb-4">
      {/* Zmiana ikony w zależności od trybu */}
      {readOnly ? (
        <Lock className="w-8 h-8 text-muted-foreground/60" />
      ) : (
        <SearchX className="w-8 h-8 text-muted-foreground/60" />
      )}
    </div>
    <h3 className="text-lg font-semibold text-foreground">{title}</h3>
    <p className="mt-2 text-sm text-muted-foreground max-w-sm leading-relaxed mb-6">
      {readOnly 
        ? "Ten budżet jest zakończony. Lista transakcji jest zamrożona." 
        : description
      }
    </p>
    {/* Ukrycie przycisku dodawania w trybie readOnly */}
    {onAddClick && !readOnly && (
      <Button onClick={onAddClick} className="gap-2 font-semibold">
        <Plus className="w-4 h-4" />
        Dodaj transakcję
      </Button>
    )}
  </div>
);

