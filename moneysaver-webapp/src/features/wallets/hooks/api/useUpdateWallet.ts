"use client";

import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useUpdateWallet as useOrvalUpdateWallet } from "@/api/generated/wallets/wallets";
import { useInvalidateFinancialData } from "@/features/common/hooks/useInvalidateFinancialData";

export const useUpdateWallet = () => {
  const { t } = useTranslation("wallets");
  const invalidate = useInvalidateFinancialData();

  return useOrvalUpdateWallet({
    mutation: {
      onSuccess: async () => {
        await invalidate();
        toast.success(t("messages.update_success"));
      },
      onError: () => {
        toast.error(t("errors.default"));
      },
    },
  });
};