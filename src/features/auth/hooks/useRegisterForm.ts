"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslation } from "react-i18next";
import { useRegister } from "./useRegister";
import { setServerErrors } from "@/utils";
import { getStrongPasswordSchema } from "@/utils/passwordSchema";
import type { RegisterUserRequest } from "@/api/generated/models";

export const useRegisterForm = () => {
  const { t, i18n } = useTranslation("auth");
  const { mutate: register, isPending: isRegistering } = useRegister();

  const formSchema = useMemo(() => z.object({
    email: z.string()
      .min(1, { message: t("errors.user.email.required") })
      .email({ message: t("errors.user.email.invalid_format") }),
    
    currencyCode: z.string()
      .min(1, { message: t("errors.validation.invalid_currency") }),
    
    password: getStrongPasswordSchema(t),
    
    confirmPassword: z.string()
      .min(1, { message: t("errors.user.password.required") }),
  }).refine((data) => data.password === data.confirmPassword, {
    message: t("errors.user.password.mismatch"),
    path: ["confirmPassword"],
  }), [t]);

  type RegisterFormValues = z.infer<typeof formSchema>;

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(formSchema),
    mode: "onChange", 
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
      onSuccess: () => {
      },
      onError: (error) => {
        setServerErrors(error, form.setError, t, i18n);
      }
    });
  };

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
    isRegistering,
    t
  };
};