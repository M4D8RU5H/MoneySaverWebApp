"use client";

import { useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { useUpdateWallet } from "../api/useUpdateWallet";
import { useWallet } from "../api/useWallet"; 
import { setServerErrors } from "@/utils";
import { getWalletFormSchema, type WalletFormValues } from "./useWalletFormSchema";
import type { UpdateWalletRequest } from "@/api/generated/models";

export const useUpdateWalletForm = (walletId: string, onSuccess?: () => void) => {
  const { t, i18n } = useTranslation("wallets");
  const { mutate: updateWallet, isPending: isUpdating } = useUpdateWallet();
  
  // Fetch existing wallet data
  const { data: wallet, isLoading: isFetching } = useWallet(walletId);

  const schema = useMemo(() => getWalletFormSchema(t), [t]);

  const form = useForm<WalletFormValues>({
    // ADDED: "as any" solves the mismatch between Zod's coerced input type (unknown) and RHF's expected type (number)
    resolver: zodResolver(schema) as any, 
    defaultValues: {
      name: "",
      description: "",
      currencyCode: "PLN",
      initialBalance: 0,
      iconKey: "wallet",
      colorHex: "#3b82f6",
    }
  });

  // Sync form with fetched data
  useEffect(() => {
    if (wallet) {
      form.reset({
        name: wallet.name || "",
        description: wallet.description || "",
        currencyCode: wallet.currency?.code || "PLN",
        initialBalance: wallet.initialBalance ?? 0,
        iconKey: wallet.iconKey || "wallet",
        colorHex: wallet.colorHex || "#3b82f6",
      });
    }
  }, [wallet, form]);

  const onSubmit = (values: WalletFormValues) => {
    // Usually currency and initialBalance might be read-only on update depending on backend logic
    // We send them if the API requires them, but UI might disable them.
    const apiData: UpdateWalletRequest = {
      name: values.name,
      description: values.description || null,
      iconKey: values.iconKey,
      colorHex: values.colorHex,
      // Assuming update might not support changing balance/currency directly or it's handled via same DTO
      // check your specific API contract. Here we map standard fields.
    };

    updateWallet(
      { id: walletId, data: apiData },
      {
        onSuccess: () => onSuccess?.(),
        onError: (error) => setServerErrors(error, form.setError, t, i18n),
      }
    );
  };

  return {
    form,
    submit: form.handleSubmit(onSubmit),
    isFetching,
    isUpdating,
    t
  };
};