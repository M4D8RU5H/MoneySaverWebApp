import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslation } from "react-i18next";
import { useRegister } from "./useRegister";
import { useSupportedCurrencies } from "@/features/currencies";
import { setServerErrors } from "@/utils";
import type { RegisterUserRequest } from "@/api/generated/models";

export const useRegisterForm = () => {
  const { t, i18n } = useTranslation("auth");
  const { mutate: register, isPending: isRegistering } = useRegister();
  const { data: currenciesData, isLoading: isLoadingCurrencies } = useSupportedCurrencies();

  const formSchema = useMemo(() => z.object({
    email: z.email({ message: t("errors.validation.invalid_email") }),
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
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { confirmPassword, ...registerRequest } = values;
    
    register({ data: registerRequest as RegisterUserRequest }, {
      onError: (error) => setServerErrors(error, form.setError, t, i18n)
    });
  };

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
    isRegistering,
    isLoadingCurrencies,
    currenciesData,
    t
  };
};