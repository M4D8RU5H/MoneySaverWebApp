import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslation } from "react-i18next";
import { useRegister } from "./useRegister";
import { useSupportedCurrencies } from "@/features/currencies";
import { getErrorMessage } from "@/lib/i18n/get-error-message";
import type { RegisterUserRequest } from "@/api/generated/models";

export const useRegisterForm = () => {
  const { t, i18n } = useTranslation("auth");
  const { mutate: register, isPending: isRegistering } = useRegister();
  const { options: currencyOptions, isLoading: isLoadingCurrencies } = useSupportedCurrencies();

  const formSchema = useMemo(() => z.object({
    email: z.string().email({ message: t("errors.validation.invalid_email") }),
    currencyCode: z.string().min(1, { message: t("errors.validation.invalid_currency") }),
    password: z.string().min(6, { message: t("errors.validation.password_too_short") }),
    confirmPassword: z.string(),
  }).refine((data) => data.password === data.confirmPassword, {
    message: t("errors.user.password.mismatch"),
    path: ["confirmPassword"],
  }), [t]);

  type RegisterFormValues = z.infer<typeof formSchema>;

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      currencyCode: "PLN",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (values: RegisterFormValues) => {
    const { confirmPassword, ...registerRequest } = values;
    
    register({ data: registerRequest as RegisterUserRequest }, {
      onError: (error: any) => {
        const apiErrors = error?.response?.data?.errors;
        const message = getErrorMessage(error, t, i18n);

        if (Array.isArray(apiErrors)) {
          apiErrors.forEach((err: any) => {
            const fieldName = err.propertyName 
              ? (err.propertyName.charAt(0).toLowerCase() + err.propertyName.slice(1)) as keyof RegisterFormValues
              : null;

            if (fieldName && fieldName in form.getValues()) {
              form.setError(fieldName, { type: "server", message: err.errorMessage || message });
            }
          });
        }
        form.setError("root", { type: "server", message });
      }
    });
  };

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
    isRegistering,
    isLoadingCurrencies,
    currencyOptions,
    t
  };
};