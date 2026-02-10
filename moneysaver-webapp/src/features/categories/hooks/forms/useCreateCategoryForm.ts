"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslation } from "react-i18next";
import { useCreateCategory } from "../api/useCreateCategory"; 
import { setServerErrors } from "@/utils";
import { TransactionType } from "@/api/generated/models";
import type { CreateTransactionCategoryRequest } from "@/api/generated/models";

export const useCreateCategoryForm = () => {
  const { t, i18n } = useTranslation("categories");
  const { mutate: createCategory, isPending: isCreating } = useCreateCategory();

  const formSchema = useMemo(() => z.object({
    name: z.string()
      .min(1, { message: t("form.validation.name_required") })
      .max(50, { message: t("form.validation.name_too_long") }),
    type: z.nativeEnum(TransactionType),
    iconKey: z.string()
      .min(1, { message: t("form.validation.icon_required") }),
    colorHex: z.string()
      .regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/, { message: t("form.validation.invalid_color_format") }),
  }), [t]);

  type CreateCategoryFormInput = z.input<typeof formSchema>;

  const form = useForm<CreateCategoryFormInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      type: TransactionType.Expense,
      iconKey: "shopping_cart",
      colorHex: "#22C55E",
    },
  });

  const onSubmit = (values: CreateCategoryFormInput, onSuccess?: () => void) => {
    const validatedData = formSchema.parse(values);

    createCategory(
      { data: validatedData as CreateTransactionCategoryRequest },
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
    submit: (onSuccess?: () => void) => form.handleSubmit((data) => onSubmit(data, onSuccess)),
    isCreating,
    t
  };
};