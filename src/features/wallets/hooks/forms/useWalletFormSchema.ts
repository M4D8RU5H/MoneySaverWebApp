import * as z from "zod";
import type { TFunction } from "i18next";

/**
 * Shared validation schema for Wallet forms.
 */
export const getWalletFormSchema = (t: TFunction) => z.object({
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
});

export type WalletFormValues = z.infer<ReturnType<typeof getWalletFormSchema>>;