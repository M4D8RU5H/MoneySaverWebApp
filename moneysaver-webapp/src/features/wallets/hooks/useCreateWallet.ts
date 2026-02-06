"use client";

import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { useCreateWallet as useCreateWalletOrval } from "@/api/generated/wallets/wallets";
import { getGetWalletsQueryKey } from "@/api/generated/wallets/wallets";
import { useInvalidateFinancialData } from "@/features/transactions/hooks/useInvalidateFinancialData";

export const useCreateWallet = () => {
  const { t } = useTranslation("wallets");
  const queryClient = useQueryClient();
  const invalidateFinancialData = useInvalidateFinancialData();

  return useCreateWalletOrval({
    mutation: {
      onSuccess: async () => {
        await queryClient.invalidateQueries({ 
          queryKey: getGetWalletsQueryKey() 
        });
        
        await invalidateFinancialData();   
        toast.success(t("form.success_message"));
      },
    },
  });
};