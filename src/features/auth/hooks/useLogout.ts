import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useLogout as useOrvalLogout } from "@/api/generated/auth/auth"; 

export const useLogout = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { t } = useTranslation("auth");

  return useOrvalLogout({
    mutation: {
      onSuccess: () => {
        queryClient.clear();
        toast.success(t("logout.success"));
        navigate("/login", { replace: true });
      },
      onError: () => {
        queryClient.clear();
        navigate("/login", { replace: true });
      }
    },
  });
};