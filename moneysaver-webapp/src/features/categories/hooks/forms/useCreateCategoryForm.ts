"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { useCreateCategory } from "../api/useCreateCategory"; 
import { setServerErrors } from "@/utils";
import { getCategoryFormSchema, type CategoryFormValues } from "./useCategoryFormSchema";
import { TransactionType } from "@/api/generated/models";
import type { CreateTransactionCategoryRequest } from "@/api/generated/models";

export const useCreateCategoryForm = (onSuccess?: () => void) => {
  const { t, i18n } = useTranslation("categories");
  const { mutate: createCategory, isPending: isCreating } = useCreateCategory();

  const schema = useMemo(() => getCategoryFormSchema(t), [t]);

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(schema) as any,
    defaultValues: {
      name: "",
      type: TransactionType.Expense,
      iconKey: "shopping_cart",
      colorHex: "#22C55E",
    },
  });

  const onSubmit = (values: CategoryFormValues) => {
    const apiData: CreateTransactionCategoryRequest = {
      ...values,
      type: values.type as TransactionType, 
    };

    createCategory(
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