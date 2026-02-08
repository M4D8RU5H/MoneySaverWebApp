"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import { useAddTransaction } from "./useAddTransaction";
import { setServerErrors } from "@/utils";
import { TransactionType } from "@/api/generated/models";

export const useAddTransactionForm = (onSuccess?: () => void, defaultWalletId?: string) => {
  const { t, i18n } = useTranslation("transactions");
  const { mutate, isPending } = useAddTransaction();

  const formSchema = useMemo(() => z.object({
    walletId: z.string().min(1, { message: t("form.validation.wallet_required") }),
    categoryId: z.string().min(1, { message: t("form.validation.category_required") }),
    type: z.nativeEnum(TransactionType),
    
    amount: z.coerce.number()
      .positive({ message: t("form.validation.amount_positive") })
      .multipleOf(0.01, { message: t("form.validation.amount_precision") }),
      
    date: z.preprocess(
      (arg) => (typeof arg === "string" || arg instanceof Date ? new Date(arg) : arg),
      z.date({ message: t("form.validation.date_required") })
    ),
    
    description: z.string()
      .max(250, { message: t("form.validation.description_max") })
      .optional()
      .nullable(),
  }), [t]);

  type TransactionFormValues = z.infer<typeof formSchema>;

  const form = useForm<TransactionFormValues>({
    resolver: zodResolver(formSchema) as any,
    defaultValues: {
      walletId: defaultWalletId || "",
      categoryId: "",
      type: TransactionType.Expense,
      // Zmieniono na pusty string, aby placeholder "0.00" był widoczny
      amount: "" as any, 
      description: "",
      date: new Date(),
    },
  });

  const onSubmit = (values: TransactionFormValues) => {
    const sanitizedAmount = Math.round(values.amount * 100) / 100;

    mutate({
      walletId: values.walletId, 
      data: {
        amount: sanitizedAmount,
        type: values.type,
        categoryId: values.categoryId,
        date: format(values.date, "yyyy-MM-dd"),
        description: values.description || null,
      },
    }, {
      onSuccess: () => {
        form.reset({
          ...values,
          amount: "" as any, // Czyścimy po sukcesie
          description: "",
        });
        onSuccess?.();
      },
      onError: (error) => {
        setServerErrors(error, form.setError, t, i18n);
      },
    });
  };

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
    isPending,
    t,
  };
};

