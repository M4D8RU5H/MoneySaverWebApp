"use client";

import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { 
  useUpdateWallet as useOrvalUpdateWallet, 
  getGetWalletQueryKey 
} from "@/api/generated/wallets/wallets";
import { useInvalidateFinancialData } from "@/features/common/hooks/useInvalidateFinancialData";

export const useUpdateWallet = () => {
  const { t } = useTranslation("wallets");
  const queryClient = useQueryClient();
  const invalidateFinancialData = useInvalidateFinancialData();

  return useOrvalUpdateWallet({
    mutation: {
      onSuccess: async (data, variables) => {
        await invalidateFinancialData();

        await queryClient.invalidateQueries({
          queryKey: getGetWalletQueryKey(variables.id),
        });

        toast.success(t("messages.update_success"));
      },
      onError: () => {
        toast.error(t("errors.default"));
      },
    },
  });
};