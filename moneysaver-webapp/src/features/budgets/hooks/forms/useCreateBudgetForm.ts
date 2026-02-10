"use client";

import { useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslation } from "react-i18next";
import { format } from "date-fns"; 
import { useCreateBudget } from "../api/useCreateBudget";
import { useWallets } from "@/features/wallets/hooks/api/useWallets";
import { useCategories } from "@/features/categories/hooks/useCategories";
import { setServerErrors } from "@/utils";
import type { CreateBudgetRequest } from "@/api/generated/models";

export const useCreateBudgetForm = () => {
  const { t, i18n } = useTranslation("budgets");
  const { mutate: createBudget, isPending: isCreating } = useCreateBudget();
  
  const { data: walletsData } = useWallets();
  const { data: categoriesData } = useCategories();

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const formSchema = useMemo(() => z.object({
    name: z.string()
      .min(1, { message: t("form.validation.name_required") })
      .max(50, { message: t("form.validation.name_too_long") }),
    description: z.string()
      .max(250, { message: t("form.validation.description_too_long") })
      .optional()
      .nullable(),
    limit: z.coerce
      .number()
      .min(0.01, { message: t("form.validation.limit_positive") })
      .refine((val) => !isNaN(val), { message: t("form.validation.invalid_number") })
      .refine((val) => {
        const strVal = val.toString();
        if (strVal.includes('.')) {
          return strVal.split('.')[1].length <= 2;
        }
        return true;
      }, { message: t("form.validation.max_two_decimals") }),
    currencyCode: z.string()
      .regex(/^[A-Z]{3}$/, { message: t("form.validation.invalid_currency_format") }),
    startDate: z.date({
      message: t("form.validation.invalid_date"),
    }),
    endDate: z.date({
      message: t("form.validation.invalid_date"),
    }),
    iconKey: z.string()
      .min(1, { message: t("form.validation.icon_required") }),
    colorHex: z.string()
      .regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/, { message: t("form.validation.invalid_color_format") }),
    walletIdsToAssign: z.array(z.string())
      .min(1, { message: t("form.validation.wallets_required") }),
    transactionCategoryIdsToAssign: z.array(z.string())
      .min(1, { message: t("form.validation.categories_required") }),
  }).refine((data) => data.endDate >= data.startDate, {
    message: t("form.validation.end_date_before_start"),
    path: ["endDate"],
  }), [t]);

  type CreateBudgetFormInput = z.input<typeof formSchema>;

  const form = useForm<CreateBudgetFormInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      currencyCode: "PLN", 
      limit: "" as any, 
      startDate: startOfMonth,
      endDate: endOfMonth,
      iconKey: "piggy_bank",
      colorHex: "#10b981",
      walletIdsToAssign: [],
      transactionCategoryIdsToAssign: [],
    },
  });

  useEffect(() => {
    if (walletsData?.wallets && walletsData.wallets.length > 0) {
      if (!form.getFieldState("walletIdsToAssign").isDirty) {
        const allWalletIds = walletsData.wallets
            .map(w => w.walletId)
            .filter((id): id is string => !!id);
        
        form.setValue("walletIdsToAssign", allWalletIds);
      }
    }
  }, [walletsData, form]);

  useEffect(() => {
    if (categoriesData?.categories && categoriesData.categories.length > 0) {
      if (!form.getFieldState("transactionCategoryIdsToAssign").isDirty) {
        const expenseCategoryIds = categoriesData.categories
          .filter(c => c.type === "Expense")
          .map(c => c.categoryId)
          .filter((id): id is string => !!id);
          
        form.setValue("transactionCategoryIdsToAssign", expenseCategoryIds);
      }
    }
  }, [categoriesData, form]);

  const onSubmit = (values: CreateBudgetFormInput, onSuccess?: () => void) => {
    const validatedData = formSchema.parse(values);

    const apiData: CreateBudgetRequest = {
        ...validatedData,
        description: validatedData.description || null,
        startDate: format(validatedData.startDate, "yyyy-MM-dd"), 
        endDate: format(validatedData.endDate, "yyyy-MM-dd"),
    };

    createBudget(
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