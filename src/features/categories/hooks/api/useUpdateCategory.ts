"use client";

import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { 
  useUpdateCategory as useOrvalUpdateCategory, 
  getGetCategoriesQueryKey 
} from "@/api/generated/categories/categories"; 
import { getErrorMessage } from "@/lib/i18n/getErrorMessage";

export const useUpdateCategory = () => {
  const { t, i18n } = useTranslation("categories"); 
  const queryClient = useQueryClient();

  return useOrvalUpdateCategory({
    mutation: {
      onSuccess: async () => {
        await queryClient.invalidateQueries({ 
          queryKey: getGetCategoriesQueryKey() 
        });
        
        toast.success(t("messages.update_success"));
      },
      onError: (error) => {
        const message = getErrorMessage(error, t, i18n);
        toast.error(message);
      },
    },
  });
};