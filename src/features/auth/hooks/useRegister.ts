import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { useRegister as useOrvalRegister } from "@/api/generated/auth/auth";
import { getGetMeQueryKey } from "@/api/generated/user/user";

export const useRegister = () => {
  const navigate = useNavigate();
  const { t } = useTranslation(["auth", "common"]);
  const queryClient = useQueryClient();

  return useOrvalRegister({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetMeQueryKey() });

        toast.success(t("auth:register.success"));
        navigate("/dashboard");
      },
    },
  });
};