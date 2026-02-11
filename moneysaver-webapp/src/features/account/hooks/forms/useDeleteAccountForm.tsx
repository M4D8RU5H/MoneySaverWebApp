"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslation } from "react-i18next";
import { useDeleteAccount } from "../api/useDeleteAccount";
import { useAccount } from "../api/useAccount";
import { setServerErrors } from "@/utils";

export const useDeleteAccountForm = (onCancel?: () => void) => {
  const { t, i18n } = useTranslation("account");
  const { data: user } = useAccount();
  const { mutate: deleteAccount, isPending: isDeleting } = useDeleteAccount();

  const userEmail = user?.email ?? "";

  const schema = useMemo(() => z.object({
    password: z.string().min(1, { message: t("validation.password_required") }),
    confirmation: z.string().refine((val) => val === userEmail, {
      message: t("validation.type_email_to_confirm", { email: userEmail }),
    }),
  }), [t, userEmail]);

  type DeleteAccountFormValues = z.infer<typeof schema>;

  const form = useForm<DeleteAccountFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      password: "",
      confirmation: "",
    },
  });

  const onSubmit = (values: DeleteAccountFormValues) => {
    deleteAccount(
      { data: { password: values.password } },
      {
        onSuccess: () => {
          onCancel?.();
        },
        onError: (error) => setServerErrors(error, form.setError, t, i18n),
      }
    );
  };

  return {
    form,
    submit: form.handleSubmit(onSubmit),
    isDeleting,
    userEmail,
    t,
  };
};