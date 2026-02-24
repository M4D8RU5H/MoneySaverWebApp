"use client";

import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { 
  useUpdateTransaction as useOrvalUpdateTransaction,
  getGetTransactionQueryKey 
} from "@/api/generated/wallets/wallets";
import { useInvalidateFinancialData } from "../../../common/hooks/useInvalidateFinancialData";

export const useUpdateTransaction = () => {
  const { t } = useTranslation("transactions");
  const queryClient = useQueryClient();
  const invalidateFinancialData = useInvalidateFinancialData();

  return useOrvalUpdateTransaction({
    mutation: {
      onSuccess: async (_data, variables) => {
        // 1. Invalidate general lists (Transactions, Wallets, Budgets)
        await invalidateFinancialData();

        // 2. Invalidate the specific transaction at the SOURCE wallet path
        await queryClient.invalidateQueries({
          queryKey: getGetTransactionQueryKey(variables.walletId, variables.transactionId),
        });

        // 3. Invalidate the specific transaction at the DESTINATION wallet path
        // This is crucial if the walletId was changed during update
        const nextWalletId = variables.data.destinationWalletId;
        if (nextWalletId && nextWalletId !== variables.walletId) {
          await queryClient.invalidateQueries({
            queryKey: getGetTransactionQueryKey(nextWalletId, variables.transactionId),
          });
        }

        toast.success(t("messages.update_success"));
      },
      onError: () => {
        toast.error(t("errors.default"));
      },
    },
  });
};