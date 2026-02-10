"use client";

import { useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { format, parseISO } from "date-fns";
import { useUpdateTransaction } from "../api/useUpdateTransaction";
import { useTransaction } from "../api/useTransaction";
import { setServerErrors } from "@/utils";
import { getTransactionFormSchema } from "./useTransactionFormSchema";
import type { TransactionFormValues } from "./useTransactionFormSchema";

export const useUpdateTransactionForm = (walletId: string, transactionId: string, onSuccess?: () => void) => {
  const { t, i18n } = useTranslation("transactions");
  const { mutate, isPending: isUpdating } = useUpdateTransaction();
  
  // Fetch existing transaction data
  const { data: transaction, isLoading: isFetching } = useTransaction(walletId, transactionId);
  
  const schema = useMemo(() => getTransactionFormSchema(t), [t]);

  const form = useForm<TransactionFormValues>({
    resolver: zodResolver(schema) as any,
  });

  // Sync form with fetched data
  useEffect(() => {
    if (transaction) {
      form.reset({
        walletId: transaction.walletId || walletId,
        categoryId: transaction.category?.categoryId || "",
        type: transaction.type!,
        amount: transaction.amount,
        description: transaction.description || "",
        date: transaction.date ? parseISO(transaction.date) : new Date(),
      });
    }
  }, [transaction, form, walletId]);

  const onSubmit = (values: TransactionFormValues) => {
    mutate({
      walletId, 
      transactionId,
      data: {
        destinationWalletId: values.walletId,
        amount: Math.round(values.amount * 100) / 100,
        categoryId: values.categoryId,
        date: format(values.date, "yyyy-MM-dd"),
        description: values.description || null,
      },
    }, {
      onSuccess: () => onSuccess?.(),
      onError: (err) => setServerErrors(err, form.setError, t, i18n)
    });
  };

  return { form, onSubmit: form.handleSubmit(onSubmit), isFetching, isUpdating, t };
};