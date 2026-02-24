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
        await invalidateFinancialData();

        await queryClient.invalidateQueries({
          queryKey: getGetTransactionQueryKey(
            variables.walletId, 
            variables.transactionId
          ),
        });

        toast.success(t("messages.update_success"));
      },
      onError: () => {
        toast.error(t("errors.default"));
      },
    },
  });
};