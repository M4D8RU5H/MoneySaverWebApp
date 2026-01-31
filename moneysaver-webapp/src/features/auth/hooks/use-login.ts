import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useLogin as useApiLogin } from "@/api/generated/auth/auth";
import type { ErrorResponse } from "@/api/generated/models";
import type { AxiosError } from "axios";

export const useLogin = () => {
  const navigate = useNavigate();

  return useApiLogin({
    mutation: {
      onSuccess: (response) => {
        // Zakładamy, że AuthenticationResponse ma pole 'token'
        const token = response.token; 
        
        if (token) {
          localStorage.setItem("token", token);
          toast.success("Welcome back!");
          navigate("/dashboard");
        }
      },
      onError: (error: AxiosError<ErrorResponse>) => {
        // W .NET często błędy są w 'detail' lub 'message'
        const message = error.response?.data?.detail || "Authentication failed";
        toast.error(message);
      },
    },
  });
};