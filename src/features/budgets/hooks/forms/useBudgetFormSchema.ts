import * as z from "zod";
import type { TFunction } from "i18next";

export const getBudgetFormSchema = (t: TFunction) => z.object({
  name: z.string()
    .min(1, { message: t("form.validation.name_required") })
    .max(100, { message: t("form.validation.name_too_long") }),
  limit: z.coerce.number()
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
    .length(3, { message: t("form.validation.invalid_currency_format") }),
  
  startDate: z.custom<Date>(
    (val) => val instanceof Date && !isNaN(val.getTime()), 
    { message: t("form.validation.start_date_required") }
  ),

  endDate: z.custom<Date>(
    (val) => val instanceof Date && !isNaN(val.getTime()), 
    { message: t("form.validation.end_date_required") }
  ),

  iconKey: z.string()
    .min(1, { message: t("form.validation.icon_required") }),
  colorHex: z.string()
    .regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/, { message: t("form.validation.invalid_color_format") }),
  description: z.string()
    .max(500, { message: t("form.validation.description_too_long") })
    .optional()
    .nullable(),
  walletIdsToAssign: z.array(z.string())
    .min(1, { message: t("form.validation.wallets_required") }),
  transactionCategoryIdsToAssign: z.array(z.string())
    .min(1, { message: t("form.validation.categories_required") }),
}).refine((data) => data.endDate >= data.startDate, {
  message: t("form.validation.end_date_before_start", "Data zakończenia nie może być wcześniejsza niż data rozpoczęcia"),
  path: ["endDate"], 
});

export type BudgetFormValues = z.infer<ReturnType<typeof getBudgetFormSchema>>;