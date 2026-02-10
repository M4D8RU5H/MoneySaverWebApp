"use client";

import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useCreateBudget as useCreateBudgetOrval } from "@/api/generated/budgets/budgets";
import { useInvalidateFinancialData } from "@/features/transactions/hooks/api/useInvalidateFinancialData";

export const useCreateBudget = () => {
  const { t } = useTranslation("budgets");
  const invalidateFinancialData = useInvalidateFinancialData();

  return useCreateBudgetOrval({
    mutation: {
      onSuccess: async () => {
        await invalidateFinancialData();   
        toast.success(t("form.success_message"));
      },
    },
  });
};