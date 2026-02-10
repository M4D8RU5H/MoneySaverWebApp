import * as z from "zod";
import { TransactionType } from "@/api/generated/models";
import type { TFunction } from "i18next"; 

/**
 * Shared validation schema for both Add and Update transaction forms.
 * Ensures consistent business rules across the application.
 */
export const getTransactionFormSchema = (t: TFunction) => z.object({
  walletId: z.string().min(1, { message: t("form.validation.wallet_required") }),
  categoryId: z.string().min(1, { message: t("form.validation.category_required") }),
  type: z.nativeEnum(TransactionType),
  amount: z.coerce.number()
    .positive({ message: t("form.validation.amount_positive") })
    .multipleOf(0.01, { message: t("form.validation.amount_precision") }),
  date: z.preprocess(
    (arg) => (typeof arg === "string" || arg instanceof Date ? new Date(arg) : arg),
    z.date({ message: t("form.validation.date_required") })
  ),
  description: z.string()
    .max(250, { message: t("form.validation.description_max") })
    .optional()
    .nullable(),
});

export type TransactionFormValues = z.infer<ReturnType<typeof getTransactionFormSchema>>;