"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { useCreateWallet } from "../api/useCreateWallet";
import { setServerErrors } from "@/utils";
import { getWalletFormSchema, type WalletFormValues } from "./useWalletFormSchema";
import type { CreateWalletRequest } from "@/api/generated/models";

export const useCreateWalletForm = (onSuccess?: () => void) => {
  const { t, i18n } = useTranslation("wallets");
  const { mutate: createWallet, isPending: isCreating } = useCreateWallet();

  const schema = useMemo(() => getWalletFormSchema(t), [t]);

  const form = useForm<WalletFormValues>({
    // fix: cast resolver to any to handle type mismatch caused by z.coerce
    resolver: zodResolver(schema) as any,
    defaultValues: {
      name: "",
      description: "",
      currencyCode: "PLN",
      initialBalance: "" as unknown as number, 
      iconKey: "wallet",
      colorHex: "#3b82f6",
    },
  });

  const onSubmit = (values: WalletFormValues) => {
    const apiData: CreateWalletRequest = {
      ...values,
      description: values.description || null,
      initialBalance: Number(values.initialBalance), // Ensure number type for API
    };

    createWallet(
      { data: apiData },
      {
        onSuccess: () => {
           form.reset(); 
           onSuccess?.();
        },
        onError: (error) => setServerErrors(error, form.setError, t, i18n),
      }
    );
  };

  return {
    form,
    submit: form.handleSubmit(onSubmit),
    isCreating,
    t
  };
};