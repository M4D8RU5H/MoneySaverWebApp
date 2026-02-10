"use client";

import { useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { useUpdateBudget } from "../api/useUpdateBudget";
import { useBudget } from "../api/useBudget";
import { setServerErrors } from "@/utils";
import { getBudgetFormSchema, type BudgetFormValues } from "./useBudgetFormSchema";
import type { UpdateBudgetRequest } from "@/api/generated/models";

const formatDateToApi = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const useUpdateBudgetForm = (budgetId: string, onSuccess?: () => void) => {
  const { t, i18n } = useTranslation("budgets");
  const { mutate: updateBudget, isPending: isUpdating } = useUpdateBudget();
  
  const { data: budget, isLoading: isFetching, isSuccess } = useBudget(budgetId);

  const schema = useMemo(() => getBudgetFormSchema(t), [t]);

  const form = useForm<BudgetFormValues>({
    resolver: zodResolver(schema) as any,
    defaultValues: {
      name: "",
      limit: 0,
      currencyCode: "PLN",
      startDate: new Date(),
      endDate: new Date(),
      iconKey: "",
      colorHex: "",
      description: "",
      walletIdsToAssign: [],
      transactionCategoryIdsToAssign: [],
    },
  });

  useEffect(() => {
    if (isSuccess && budget) {
      const newValues = {
        name: budget.name || "",
        limit: budget.limit ?? 0,
        currencyCode: budget.currency?.code || "PLN",
        startDate: budget.startDate ? new Date(budget.startDate) : new Date(),
        endDate: budget.endDate ? new Date(budget.endDate) : new Date(),
        iconKey: budget.iconKey || "piggy-bank",
        colorHex: budget.colorHex || "#10b981",
        description: budget.description || "",
        walletIdsToAssign: budget.assignedWalletIds || [],
        transactionCategoryIdsToAssign: budget.assignedTransactionCategoryIds || [],
      };

      const timer = setTimeout(() => {
        form.reset(newValues);
        
        form.setValue("iconKey", newValues.iconKey, { shouldDirty: false, shouldTouch: false });
        form.setValue("colorHex", newValues.colorHex, { shouldDirty: false, shouldTouch: false });
      }, 0);

      return () => clearTimeout(timer);
    }
  }, [isSuccess, budget, form]);

  const onSubmit = (values: BudgetFormValues) => {
    const apiData: UpdateBudgetRequest = {
      name: values.name,
      currencyCode: values.currencyCode,
      description: values.description || null,
      limit: Number(values.limit),
      iconKey: values.iconKey,
      colorHex: values.colorHex,
      startDate: formatDateToApi(values.startDate),
      endDate: formatDateToApi(values.endDate),
      walletIdsToAssign: values.walletIdsToAssign,
      transactionCategoryIdsToAssign: values.transactionCategoryIdsToAssign
    };

    updateBudget(
      { id: budgetId, data: apiData },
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
    t,
    budgetData: budget 
  };
};