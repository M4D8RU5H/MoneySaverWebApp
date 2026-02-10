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
  const { data: wallet, isLoading: isFetching, isSuccess } = useWallet(walletId);

  const schema = useMemo(() => getWalletFormSchema(t), [t]);

  const form = useForm<WalletFormValues>({
    resolver: zodResolver(schema) as any, 
    defaultValues: {
      name: "",
      description: "",
      currencyCode: "PLN",
      initialBalance: 0,
      iconKey: "", // Start empty
      colorHex: "", // Start empty
    }
  });

  // Sync form with fetched data
  useEffect(() => {
    if (isSuccess && wallet) {
      const newValues = {
        name: wallet.name || "",
        description: wallet.description || "",
        currencyCode: wallet.currency?.code || "PLN",
        initialBalance: wallet.initialBalance ?? 0,
        iconKey: wallet.iconKey || "wallet",
        colorHex: wallet.colorHex || "#3b82f6",
      };

      // Fix: Use setTimeout to ensure UI components (Selects) are ready
      const timer = setTimeout(() => {
        form.reset(newValues);

        // Force update for problematic Select fields
        form.setValue("iconKey", newValues.iconKey, { shouldDirty: false, shouldTouch: false });
        form.setValue("colorHex", newValues.colorHex, { shouldDirty: false, shouldTouch: false });
      }, 0);

      return () => clearTimeout(timer);
    }
  }, [isSuccess, wallet, form]);

  const onSubmit = (values: WalletFormValues) => {
    const apiData: UpdateWalletRequest = {
      name: values.name,
      description: values.description || null,
      iconKey: values.iconKey,
      colorHex: values.colorHex,
      // Note: currencyCode and initialBalance are usually not updatable via this endpoint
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