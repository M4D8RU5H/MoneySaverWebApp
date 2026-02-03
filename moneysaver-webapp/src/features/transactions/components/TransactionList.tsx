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

  return (
    <div className="space-y-2">
      {transactions.map((transaction) => {
        const { transactionId, walletId } = transaction;

        const reactKey = transactionId ?? Math.random().toString();

        return (
          <TransactionItem 
            key={reactKey}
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
  );
};


const TransactionListSkeleton = () => {
  return (
    <div className="space-y-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <div 
          key={i} 
          className="flex items-center justify-between p-3 border rounded-xl animate-pulse"
        >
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
  );
};


interface EmptyStateProps {
  onAddClick?: () => void;
  title?: string;
  description?: string;
}

const EmptyState = ({ 
  onAddClick, 
  title = "Brak transakcji", 
  description = "Nie znaleźliśmy żadnych operacji w wybranym okresie." 
}: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center border-2 border-dashed rounded-xl bg-muted/20">
      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted">
        <SearchX className="w-6 h-6 text-muted-foreground" />
      </div>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground max-w-62.5">
        {description}
      </p>
      {onAddClick && (
        <Button onClick={onAddClick} variant="outline" className="mt-6 gap-2">
          <Plus className="w-4 h-4" />
          Dodaj transakcję
        </Button>
      )}
    </div>
  );
};