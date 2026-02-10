"use client";

import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useCreateWallet as useCreateWalletOrval } from "@/api/generated/wallets/wallets";
import { useInvalidateFinancialData } from "@/features/transactions/hooks/api/useInvalidateFinancialData";

export const useCreateWallet = () => {
  const { t } = useTranslation("wallets");
  const invalidateFinancialData = useInvalidateFinancialData();

  return useCreateWalletOrval({
    mutation: {
      onSuccess: async () => {
        await invalidateFinancialData();   
        toast.success(t("form.success_message"));
      },
    },
  });
};