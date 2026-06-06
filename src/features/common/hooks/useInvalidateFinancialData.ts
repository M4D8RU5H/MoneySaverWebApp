import { useQueryClient } from "@tanstack/react-query";
import { 
  getGetWalletsQueryKey, 
  getGetWalletsTotalBalanceQueryKey 
} from "@/api/generated/wallets/wallets";
import { getGetTransactionsQueryKey } from "@/api/generated/transactions/transactions";
import { getGetBudgetsQueryKey, getGetBudgetsSummaryQueryKey } from "@/api/generated/budgets/budgets";

export const useInvalidateFinancialData = () => {
  const queryClient = useQueryClient();

  const invalidate = async () => {
    await Promise.all([
        queryClient.invalidateQueries({ queryKey: getGetTransactionsQueryKey() }),
        queryClient.invalidateQueries({ queryKey: getGetWalletsQueryKey() }),
        queryClient.invalidateQueries({ queryKey: getGetWalletsTotalBalanceQueryKey() }),
        queryClient.invalidateQueries({ queryKey: getGetBudgetsQueryKey() }),
        queryClient.invalidateQueries({ queryKey: getGetBudgetsSummaryQueryKey() }),
        
        queryClient.invalidateQueries({ 
        predicate: (query) => 
            Array.isArray(query.queryKey) && 
            typeof query.queryKey[0] === 'string' && 
            query.queryKey[0].includes('/reports/')
        }),
    ]);
  };

  return invalidate;
};