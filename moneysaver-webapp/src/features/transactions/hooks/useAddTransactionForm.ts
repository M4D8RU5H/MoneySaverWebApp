import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import { useAddTransaction } from "./useAddTransaction";
import { setServerErrors } from "@/utils";
import { TransactionType } from "@/api/generated/models";
import { toast } from "sonner";

export const useAddTransactionForm = (onSuccess?: () => void, defaultWalletId?: string) => {
  const { t, i18n } = useTranslation("transactions");
  const { mutate, isPending } = useAddTransaction();

  type TransactionFormValues = {
    walletId: string;
    type: TransactionType;
    amount: number;
    date: Date;
    categoryId: string;
    description?: string | null;
  };

  const formSchema = useMemo(() => z.object({
    walletId: z.string().min(1, t("form.validation.wallet_required")),
    type: z.nativeEnum(TransactionType),
    amount: z.coerce
      .number({ message: t("form.validation.amount_invalid") })
      .gt(0, t("form.validation.amount_positive"))
      .refine(
        (val) => /^\d+(\.\d{1,2})?$/.test(val.toString()),
        { message: t("form.validation.amount_precision") }
      ),
    date: z.date({ message: t("form.validation.date_required") }),
    categoryId: z.string().min(1, t("form.validation.category_required")),
    description: z.string()
      .max(200, t("form.validation.description_max"))
      .optional()
      .nullable(),
  }), [t]);

  const form = useForm<TransactionFormValues>({
    resolver: zodResolver(formSchema) as any,
    defaultValues: {
      walletId: defaultWalletId || "",
      type: TransactionType.Expense,
      amount: undefined as unknown as number,
      description: "",
      date: new Date(),
      categoryId: "",
    },
  });

  const onSubmit = (values: TransactionFormValues) => {
    // Math.round ensures clean decimals before API transmission
    const sanitizedAmount = Math.round(values.amount * 100) / 100;

    mutate({
      walletId: values.walletId,
      data: {
        amount: sanitizedAmount,
        type: values.type,
        categoryId: values.categoryId,
        date: format(values.date, "yyyy-MM-dd"),
        description: values.description || null,
      },
    }, {
      onSuccess: () => {
        toast.success(t("form.success_message"));
        form.reset({
          ...values,
          amount: undefined as unknown as number,
          description: "",
        });
        onSuccess?.();
      },
      onError: (error) => setServerErrors(error, form.setError, t, i18n),
    });
  };

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
    isPending,
    t,
  };
};