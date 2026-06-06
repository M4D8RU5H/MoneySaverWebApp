import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useRemoveTransactions as useOrvalRemoveTransactions } from "@/api/generated/transactions/transactions";
import type { TransactionReference } from "@/api/generated/models";
import { useInvalidateFinancialData } from "../../../common/hooks/useInvalidateFinancialData";

interface UseRemoveTransactionsOptions {
  onSuccess?: () => void;
}

export const useRemoveTransactions = (options?: UseRemoveTransactionsOptions) => {
  const { t } = useTranslation("transactions");
  const invalidate = useInvalidateFinancialData();

  const { mutate: orvalMutate, ...rest } = useOrvalRemoveTransactions({
    mutation: {
      onSuccess: async () => {
        await invalidate();
        toast.success(t("messages.bulk_delete_success"));
        
        if (options?.onSuccess) {
          options.onSuccess();
        }
      },
      onError: () => {
        toast.error(t("errors.default"));
      },
    },
  });

  const removeTransactions = (transactions: TransactionReference[]) => {
    orvalMutate({
      data: {
        transactions: transactions
      }
    });
  };

  return {
    mutate: removeTransactions,
    ...rest
  };
};