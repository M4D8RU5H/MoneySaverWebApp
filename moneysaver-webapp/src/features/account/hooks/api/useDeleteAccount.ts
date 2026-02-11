"use client";

import { useNavigate } from "react-router-dom"; 
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { useDeleteAccount as useOrvalDeleteAccount } from "@/api/generated/user/user";
import { getErrorMessage } from "@/lib/i18n/getErrorMessage";

export const useDeleteAccount = () => {
  const { t, i18n } = useTranslation("account");
  const navigate = useNavigate(); 
  const queryClient = useQueryClient();

  return useOrvalDeleteAccount({
    mutation: {
      onSuccess: async () => {
        queryClient.clear();
        localStorage.removeItem("token");
        
        toast.success(t("form.delete_success_message"));
        navigate("/login", { replace: true });
      },
      onError: (error) => {
        const message = getErrorMessage(error, t, i18n);
        toast.error(message);
      },
    },
  });
};