"use client";

import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { 
  useCompleteBudget as useOrvalCompleteBudget, 
  getGetBudgetQueryKey,
  getGetBudgetsSummaryQueryKey,
  getGetBudgetsQueryKey
} from "@/api/generated/budgets/budgets";

export const useCompleteBudget = () => {
  const { t } = useTranslation("budgets");
  const queryClient = useQueryClient();

  return useOrvalCompleteBudget({
    mutation: {
      onSuccess: async (data, variables) => {
        await queryClient.invalidateQueries({
          queryKey: getGetBudgetQueryKey(variables.id),
        });

        await queryClient.invalidateQueries({
          queryKey: getGetBudgetsSummaryQueryKey(),
        });
        
        await queryClient.invalidateQueries({
          queryKey: getGetBudgetsQueryKey(),
        });

        toast.success(t("messages.complete_success"));
      },
      onError: (error) => {
        toast.error(t("errors.default"));
      },
    },
  });
};