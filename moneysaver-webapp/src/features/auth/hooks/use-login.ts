import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useLogin as useApiLogin } from "@/api/generated/auth/auth";

export const useLogin = () => {
  const navigate = useNavigate();
  const { t } = useTranslation(["auth", "common"]);

  return useApiLogin({
    mutation: {
      onSuccess: (response) => {
        if (response.token) {
          localStorage.setItem("token", response.token);
          toast.success(t("auth:login.success")); 
          navigate("/dashboard");
        }
      },
    },
  });
};