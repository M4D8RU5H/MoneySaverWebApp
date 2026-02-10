"use client";

import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { 
  useCreateCategory as useCreateCategoryOrval, 
  getGetCategoriesQueryKey 
} from "@/api/generated/categories/categories"; 
import { getErrorMessage } from "@/lib/i18n/getErrorMessage";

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
      onError: (error) => {
        const message = getErrorMessage(error, t, i18n);
        toast.error(message);
      },
    },
  });
};