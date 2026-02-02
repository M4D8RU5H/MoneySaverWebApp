import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslation } from "react-i18next";
import { useLogin } from "./useLogin"; 
import { setServerErrors } from "@/utils";
import type { LoginUserRequest } from "@/api/generated/models";

export const useLoginForm = () => {
  const { t, i18n } = useTranslation("auth");
  const { mutate: login, isPending } = useLogin();

  const formSchema = useMemo(() => z.object({
    email: z.email({ message: t("errors.validation.invalid_email") }),
    password: z.string().min(1, { message: t("errors.user.password.required") }),
  }), [t]);

  const form = useForm<LoginUserRequest>({
    resolver: zodResolver(formSchema),
    defaultValues: { 
      email: "", 
      password: "" 
    },
  });

  const onSubmit = (values: LoginUserRequest) => {
    login({ data: values }, {
      onError: (error) => setServerErrors(error, form.setError, t, i18n)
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