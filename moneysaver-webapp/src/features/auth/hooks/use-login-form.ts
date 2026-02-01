import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslation } from "react-i18next";
import { useLogin } from "./use-login";
import { getErrorMessage } from "@/lib/i18n/get-error-message";
import type { LoginUserRequest } from "@/api/generated/models";

export const useLoginForm = () => {
  const { t, i18n } = useTranslation("auth");
  const { mutate: login, isPending } = useLogin();

  const formSchema = useMemo(() => z.object({
    email: z.email({ message: t("errors.validation.invalid_email") }),
    password: z.string().min(6, { message: t("errors.validation.password_too_short") }),
  }), [t]);

  const form = useForm<LoginUserRequest>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (values: LoginUserRequest) => {
    login({ data: values }, {
      onError: (error: any) => {
        const apiData = error?.response?.data;
        const apiErrors = apiData?.errors;
        const message = getErrorMessage(error, t, i18n);

        if (Array.isArray(apiErrors) && apiErrors.length > 0) {
          apiErrors.forEach((err: any) => {
            const fieldName = err.propertyName 
              ? (err.propertyName.charAt(0).toLowerCase() + err.propertyName.slice(1)) as keyof LoginUserRequest
              : null;

            if (fieldName && fieldName in form.getValues()) {
              form.setError(fieldName, { type: "server", message });
            } else {
              form.setError("root", { type: "server", message });
            }
          });
        } else {
          form.setError("root", { type: "server", message });
        }
      }
    });
  };

  return {
    form,
    handleFormSubmit: form.handleSubmit(onSubmit), 
    isPending,
    t,
    errors: form.formState.errors,
  };
};