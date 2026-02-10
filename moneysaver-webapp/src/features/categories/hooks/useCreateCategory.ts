"use client";

import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { 
  useCreateCategory as useCreateCategoryOrval, 
  getGetCategoriesQueryKey 
} from "@/api/generated/categories/categories"; 
import { useInvalidateFinancialData } from "@/features/transactions/hooks/api/useInvalidateFinancialData";

export const useCreateCategory = () => {
  const { t } = useTranslation("categories"); 
  const queryClient = useQueryClient();
  const invalidateFinancialData = useInvalidateFinancialData();

  return useCreateCategoryOrval({
    mutation: {
      onSuccess: async () => {
        await queryClient.invalidateQueries({ 
          queryKey: getGetCategoriesQueryKey() 
        });
        
        await invalidateFinancialData();   
        toast.success(t("form.success_message"));
      },
    },
  });
};