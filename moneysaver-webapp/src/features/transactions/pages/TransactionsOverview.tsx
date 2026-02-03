import { Plus, History } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useState } from "react";

import { Button } from "@/components/ui/button";
// Zmiana Sheet na Dialog dla wyśrodkowanego modala
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

import { TransactionList } from "../components/TransactionList";
import { AddTransactionForm } from "../components/AddTransactionForm";
import { useRecentTransactions } from "../hooks/useRecentTransactions";
import { DateRangePreset } from "../constants/date-ranges";

export const TransactionsOverview = () => {
  const { t } = useTranslation("transactions");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const { data, isLoading } = useRecentTransactions({
    range: DateRangePreset.Last30Days,
  });

  const handleEdit = ({ transactionId, walletId }: { transactionId: string; walletId: string }) => {
    console.log(`Editing: ${transactionId} in wallet: ${walletId}`);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
            {t("overview.title")}
          </h1>
          <p className="text-sm lg:text-base text-muted-foreground flex items-center gap-2">
            <History className="size-4" />
            {t("overview.subtitle")}
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 self-start sm:self-center shadow-lg shadow-primary/20  h-11 px-5">
              <Plus className="size-5 stroke-3" />
              {t("overview.actions.add")}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-125 p-6 gap-6 overflow-y-auto max-h-[90vh]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">
                {t("form.title.add")}
              </DialogTitle>
            </DialogHeader>
            <AddTransactionForm onSuccess={() => setIsDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div> 
      
      <TransactionList 
        transactions={data?.transactions ?? []} 
        isLoading={isLoading} 
        onEdit={handleEdit}
      />
    </div>
  );
};