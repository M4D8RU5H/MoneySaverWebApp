import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useRegister as useApiRegister } from "@/api/generated/auth/auth";

export const useRegister = () => {
  const navigate = useNavigate();
  const { t } = useTranslation(["auth", "common"]);

  return useApiRegister({
    mutation: {
      onSuccess: (response) => {
        if (response.token) {
          localStorage.setItem("token", response.token);
          toast.success(t("auth:register.success"));
          navigate("/dashboard");
        } else {
          toast.success(t("auth:register.success_verify_email"));
          navigate("/login");
        }
      },
    },
  });
};