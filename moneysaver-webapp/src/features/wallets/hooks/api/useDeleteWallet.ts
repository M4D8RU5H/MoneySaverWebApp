"use client";

import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useDeleteWallet as useOrvalDeleteWallet } from "@/api/generated/wallets/wallets";
import { useInvalidateFinancialData } from "@/features/common/hooks/useInvalidateFinancialData";
import { getErrorMessage } from "@/lib/i18n/getErrorMessage";

export const useDeleteWallet = () => {
  const { t, i18n } = useTranslation("wallets");
  const invalidateFinancialData = useInvalidateFinancialData();

  return useOrvalDeleteWallet({
    mutation: {
      onSuccess: async () => {
        await invalidateFinancialData();
        toast.success(t("messages.delete_success"));
      },
      onError: (error) => {
        const message = getErrorMessage(error, t, i18n);
        toast.error(message);
      },
    },
  });
};