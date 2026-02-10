"use client";

import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useUpdateBudget as useOrvalUpdateBudget } from "@/api/generated/budgets/budgets";
import { useInvalidateFinancialData } from "@/features/common/hooks/useInvalidateFinancialData";

export const useUpdateBudget = () => {
  const { t } = useTranslation("budgets");
  const invalidate = useInvalidateFinancialData();

  return useOrvalUpdateBudget({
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