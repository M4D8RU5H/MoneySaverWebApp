"use client";

import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { 
  useUpdateBudget as useOrvalUpdateBudget,
  getGetBudgetQueryKey 
} from "@/api/generated/budgets/budgets";
import { useInvalidateFinancialData } from "@/features/common/hooks/useInvalidateFinancialData";

export const useUpdateBudget = () => {
  const { t } = useTranslation("budgets");
  const queryClient = useQueryClient();
  const invalidateFinancialData = useInvalidateFinancialData();

  return useOrvalUpdateBudget({
    mutation: {
      onSuccess: async (_data, variables) => {
        await invalidateFinancialData();

        await queryClient.invalidateQueries({
          queryKey: getGetBudgetQueryKey(variables.id),
        });

        toast.success(t("messages.update_success"));
      },
      onError: () => {
        toast.error(t("errors.default"));
      },
    },
  });
};