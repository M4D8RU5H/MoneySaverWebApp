import * as z from "zod";

export const getStrongPasswordSchema = (t: (key: string) => string) => {
  return z.string()
    .min(1, { message: t("errors.user.password.required") })
    .min(8, { message: t("errors.user.password.too_short") })
    .regex(/[A-Z]/, { message: t("errors.user.password.no_uppercase") })
    .regex(/[a-z]/, { message: t("errors.user.password.no_lowercase") })
    .regex(/[0-9]/, { message: t("errors.user.password.no_digit") })
    .regex(/[^a-zA-Z0-9]/, { message: t("errors.user.password.no_special_char") });
};