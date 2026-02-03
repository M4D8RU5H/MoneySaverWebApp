import { TransactionList } from "../components/TransactionList";
import { useRecentTransactions } from "../hooks/useRecentTransactions";
import { DateRangePreset } from "../constants/date-ranges";

export const TransactionsOverview = () => {
  // Pobieramy dane z domyślnym zakresem 30 dni (lastmonth)
  const { data, isLoading } = useRecentTransactions({
    range: DateRangePreset.LastMonth,
  });

  const handleEdit = ({ transactionId, walletId }: { transactionId: string; walletId: string }) => {
    // Logika otwierania modala lub nawigacji do edycji
    console.log(`Editing transaction: ${transactionId} in wallet: ${walletId}`);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight">Ostatnie transakcje</h2>
        <span className="text-xs text-muted-foreground">Ostatnie 30 dni</span>
      </div>

      <TransactionList 
        transactions={data?.transactions ?? []} 
        isLoading={isLoading} 
        onEdit={handleEdit}
      />
    </div>
  );
};