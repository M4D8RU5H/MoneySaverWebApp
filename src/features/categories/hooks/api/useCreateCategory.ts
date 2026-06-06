"use client";

import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { 
  useCreateCategory as useCreateCategoryOrval, 
  getGetCategoriesQueryKey 
} from "@/api/generated/categories/categories"; 

export const useCreateCategory = () => {
  const { t, i18n } = useTranslation("categories"); 
  const queryClient = useQueryClient();

  return useCreateCategoryOrval({
    mutation: {
      onSuccess: async () => {
        await queryClient.invalidateQueries({ 
          queryKey: getGetCategoriesQueryKey() 
        });
        
        toast.success(t("form.success_message"));
      },
    },
  });
};