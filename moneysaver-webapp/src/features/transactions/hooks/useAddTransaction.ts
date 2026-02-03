// src/features/transactions/hooks/useAddTransaction.ts
import { useQueryClient } from "@tanstack/react-query";
import { 
  useAddTransaction as useOrvalAddTransaction, 
  getGetWalletsQueryKey, 
  getGetWalletsTotalBalanceQueryKey 
} from "@/api/generated/wallets/wallets";
import { getGetTransactionsQueryKey } from "@/api/generated/transactions/transactions";
import { getGetBudgetsQueryKey } from "@/api/generated/budgets/budgets";
import { toast } from "sonner";

const REPORTS_QUERY_KEY = ["/api/users/me/reports"];

export const useAddTransaction = () => {
  const queryClient = useQueryClient();

  return useOrvalAddTransaction({
    mutation: {
      onSuccess: async () => {
        await Promise.all([
          queryClient.invalidateQueries({ queryKey: getGetTransactionsQueryKey() }),
          queryClient.invalidateQueries({ queryKey: getGetWalletsQueryKey() }),
          queryClient.invalidateQueries({ queryKey: getGetWalletsTotalBalanceQueryKey() }),
          queryClient.invalidateQueries({ queryKey: getGetBudgetsQueryKey() }),
          queryClient.invalidateQueries({ queryKey: REPORTS_QUERY_KEY }),
        ]);
        
        toast.success("Transakcja została dodana");
      },
      onError: (error) => {
        const detail = (error as any)?.response?.data?.detail || "Błąd zapisu transakcji";
        toast.error(detail);
      },
    },
  });
};