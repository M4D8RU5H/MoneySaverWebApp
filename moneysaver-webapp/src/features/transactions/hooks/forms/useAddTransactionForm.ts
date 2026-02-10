"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import { useAddTransaction } from "../api/useAddTransaction";
import { setServerErrors } from "@/utils";
import { TransactionType } from "@/api/generated/models";
import { getTransactionFormSchema } from "./useTransactionFormSchema";
import type { TransactionFormValues } from "./useTransactionFormSchema";

export const useAddTransactionForm = (onSuccess?: () => void, defaultWalletId?: string) => {
  const { t, i18n } = useTranslation("transactions");
  const { mutate, isPending } = useAddTransaction();
  const schema = useMemo(() => getTransactionFormSchema(t), [t]);

  const form = useForm<TransactionFormValues>({
    resolver: zodResolver(schema) as any,
    defaultValues: {
      walletId: defaultWalletId || "",
      categoryId: "",
      type: TransactionType.Expense,
      amount: undefined as unknown as number, 
      description: "",
      date: new Date(),
    },
  });

  const onSubmit = (values: TransactionFormValues) => {
    mutate({
      walletId: values.walletId,
      data: {
        ...values,
        amount: Math.round(values.amount * 100) / 100, 
        date: format(values.date, "yyyy-MM-dd"),
        description: values.description || null,
      },
    }, {
      onSuccess: () => {
        form.reset();
        onSuccess?.();
      },
      onError: (err) => setServerErrors(err, form.setError, t, i18n)
    });
  };

  return { form, onSubmit: form.handleSubmit(onSubmit), isPending, t };
};