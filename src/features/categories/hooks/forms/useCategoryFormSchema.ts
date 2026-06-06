import * as z from "zod";
import type { TFunction } from "i18next";
import { TransactionType } from "@/api/generated/models";

/**
 * Shared validation schema for Category forms.
 */
export const getCategoryFormSchema = (t: TFunction) => z.object({
  name: z.string()
    .min(1, { message: t("form.validation.name_required") })
    .max(50, { message: t("form.validation.name_too_long") }),
  type: z.nativeEnum(TransactionType),
  iconKey: z.string()
    .min(1, { message: t("form.validation.icon_required") }),
  colorHex: z.string()
    .regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/, { message: t("form.validation.invalid_color_format") }),
});

export type CategoryFormValues = z.infer<ReturnType<typeof getCategoryFormSchema>>;