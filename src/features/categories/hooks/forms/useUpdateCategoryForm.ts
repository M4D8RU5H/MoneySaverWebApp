"use client";

import { useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { useUpdateCategory } from "../api/useUpdateCategory";
import { useCategory } from "../api/useCategory"; 
import { setServerErrors } from "@/utils";
import { getCategoryFormSchema, type CategoryFormValues } from "./useCategoryFormSchema";
import type { UpdateTransactionCategoryRequest } from "@/api/generated/models";
import { TransactionType } from "@/api/generated/models";

export const useUpdateCategoryForm = (categoryId: string, onSuccess?: () => void) => {
  const { t, i18n } = useTranslation("categories");
  const { mutate: updateCategory, isPending: isUpdating } = useUpdateCategory();
  
  // Fetch existing category data
  const { data: category, isLoading: isFetching, isSuccess } = useCategory(categoryId);

  const schema = useMemo(() => getCategoryFormSchema(t), [t]);

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(schema) as any, 
    defaultValues: {
      name: "",
      iconKey: "",
      colorHex: "",
      type: TransactionType.Expense, // Default placeholder
    }
  });

  // Sync form with fetched data
  useEffect(() => {
    if (isSuccess && category) {
      const newValues = {
        name: category.name || "",
        iconKey: category.iconKey || "tag",
        colorHex: category.colorHex || "#3b82f6",
        type: category.type || TransactionType.Expense,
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
  }, [isSuccess, category, form]);

  const onSubmit = (values: CategoryFormValues) => {
    // API expects only name, icon, and color for updates
    const apiData: UpdateTransactionCategoryRequest = {
      name: values.name,
      iconKey: values.iconKey,
      colorHex: values.colorHex,
    };

    updateCategory(
      { id: categoryId, data: apiData },
      {
        onSuccess: () => {
          onSuccess?.();
        },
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
    categoryData: category
  };
};