"use client";

import { useMemo, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { useCreateBudget } from "../api/useCreateBudget";
import { setServerErrors } from "@/utils";
import { getBudgetFormSchema, type BudgetFormValues } from "./useBudgetFormSchema";
import type { CreateBudgetRequest } from "@/api/generated/models";
import { useWallets } from "@/features/wallets/hooks/api/useWallets"; 
import { useCategories } from "@/features/categories/hooks/api/useCategories"; 

const formatDateToApi = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const useCreateBudgetForm = (onSuccess?: () => void) => {
  const { t, i18n } = useTranslation("budgets");
  const { mutate: createBudget, isPending: isCreating } = useCreateBudget();
  
  // State to prevent overwriting user selection multiple times
  const [hasInitialized, setHasInitialized] = useState(false);

  // Fetch data
  const { data: walletsData, isSuccess: walletsSuccess } = useWallets();
  const { data: categoriesData, isSuccess: categoriesSuccess } = useCategories(); 

  const schema = useMemo(() => getBudgetFormSchema(t), [t]);

  const defaultDates = useMemo(() => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    return { start: startOfMonth, end: endOfMonth };
  }, []);

  const form = useForm<BudgetFormValues>({
    resolver: zodResolver(schema) as any,
    defaultValues: {
      name: "",
      limit: "" as unknown as number,
      currencyCode: "PLN",
      startDate: defaultDates.start,
      endDate: defaultDates.end,
      iconKey: "piggy_bank", 
      colorHex: "#10b981",   
      description: "",
      walletIdsToAssign: [], 
      transactionCategoryIdsToAssign: [], 
    },
  });

  // Effect: Select All Wallets & Expense Categories by default
  useEffect(() => {
    if (hasInitialized) return;

    if (walletsSuccess && categoriesSuccess && walletsData && categoriesData) {
      
      const allWallets = walletsData.wallets || [];
      const allCategories = categoriesData.categories || [];
      
      // Extract Wallet IDs
      const allWalletIds = allWallets
        .map(w => w.walletId)
        .filter((id): id is string => !!id);

      // Extract Category IDs (Filter only 'Expense' to avoid server error 400)
      const expenseCategoryIds = allCategories
        .filter(c => String(c.type).toLowerCase() === 'expense')
        .map(c => c.categoryId)
        .filter((id): id is string => !!id);

      if (allWalletIds.length > 0 || expenseCategoryIds.length > 0) {
        const currentValues = form.getValues();
        
        form.reset({
          ...currentValues,
          walletIdsToAssign: allWalletIds,
          transactionCategoryIdsToAssign: expenseCategoryIds,
        });
        
        setHasInitialized(true);
      }
    }
  }, [walletsSuccess, categoriesSuccess, walletsData, categoriesData, hasInitialized, form]);

  const onSubmit = (values: BudgetFormValues) => {
    const apiData: CreateBudgetRequest = {
      ...values,
      description: values.description || null,
      limit: Number(values.limit),
      startDate: formatDateToApi(values.startDate),
      endDate: formatDateToApi(values.endDate),
    };

    createBudget(
      { data: apiData },
      {
        onSuccess: () => {
          form.reset();
          setHasInitialized(false);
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