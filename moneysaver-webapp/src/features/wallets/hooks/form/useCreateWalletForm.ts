"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslation } from "react-i18next";
import { useCreateWallet } from "../api/useCreateWallet";
import { setServerErrors } from "@/utils";
import type { CreateWalletRequest } from "@/api/generated/models";

export const useCreateWalletForm = () => {
  const { t, i18n } = useTranslation("wallets");
  const { mutate: createWallet, isPending: isCreating } = useCreateWallet();

  const formSchema = useMemo(() => z.object({
    name: z.string()
      .min(1, { message: t("form.validation.name_required") })
      .max(50, { message: t("form.validation.name_too_long") }),
    description: z.string()
      .max(250, { message: t("form.validation.description_too_long") })
      .optional()
      .nullable(),
    currencyCode: z.string()
      .regex(/^[A-Z]{3}$/, { message: t("form.validation.invalid_currency_format") }),
    initialBalance: z.coerce.number()
      .min(0, { message: t("form.validation.balance_positive") })
      .refine((val) => !isNaN(val), { message: t("form.validation.invalid_number") })
      .refine((val) => {
        const strVal = val.toString();
        if (strVal.includes('.')) {
          return strVal.split('.')[1].length <= 2;
        }
        return true;
      }, { message: t("form.validation.balance_precision") }),
    iconKey: z.string()
      .min(1, { message: t("form.validation.icon_required") }),
    colorHex: z.string()
      .regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/, { message: t("form.validation.invalid_color_format") }),
  }), [t]);

  type CreateWalletFormInput = z.input<typeof formSchema>;

  const form = useForm<CreateWalletFormInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      currencyCode: "PLN",
      initialBalance: "" as any, 
      iconKey: "wallet",
      colorHex: "#3b82f6", 
    },
  });

  const onSubmit = (values: CreateWalletFormInput, onSuccess?: () => void) => {
    const validatedData = formSchema.parse(values);

    const apiData: CreateWalletRequest = {
      ...validatedData,
      description: validatedData.description || null,
    };

    createWallet(
      { data: apiData },
      {
        onSuccess: () => onSuccess?.(),
        onError: (error) => setServerErrors(error, form.setError, t, i18n),
      }
    );
  };

  return {
    form,
    submit: (onSuccess?: () => void) => form.handleSubmit((data) => onSubmit(data, onSuccess)),
    isCreating,
    t
  };
};