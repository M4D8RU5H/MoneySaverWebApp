"use client";

import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useDeleteBudget as useOrvalDeleteBudget } from "@/api/generated/budgets/budgets";
import { useInvalidateFinancialData } from "@/features/common/hooks/useInvalidateFinancialData";
import { getErrorMessage } from "@/lib/i18n/getErrorMessage";

export const useDeleteBudget = () => {
  const { t, i18n } = useTranslation("budgets");
  const invalidateFinancialData = useInvalidateFinancialData();

  return useOrvalDeleteBudget({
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