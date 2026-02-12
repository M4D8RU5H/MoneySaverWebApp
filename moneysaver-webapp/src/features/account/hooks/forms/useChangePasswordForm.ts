import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import * as z from "zod";
import { useChangePassword } from "@/features/account/hooks/api/useChangePassword";
import { setServerErrors } from "@/utils";
import type { ChangePasswordRequest } from "@/api/generated/models";

const getPasswordSchema = (t: (key: string) => string) => z.object({
  currentPassword: z.string()
    .min(1, { message: t("validation.password_required") }),
  newPassword: z.string()
    .min(8, { message: t("validation.password_too_short") }),
  confirmNewPassword: z.string()
    .min(1, { message: t("validation.confirm_password_required") }),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: t("validation.passwords_must_match"),
  path: ["confirmNewPassword"],
});

type PasswordFormValues = z.infer<ReturnType<typeof getPasswordSchema>>;

export const useChangePasswordForm = () => {
  const { t, i18n } = useTranslation("account");
  const { mutate: changePassword, isPending } = useChangePassword();

  const form = useForm<PasswordFormValues>({
    resolver: zodResolver(getPasswordSchema(t)),
    mode: "onChange",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  const onSubmit = (values: PasswordFormValues) => {
    const apiData: ChangePasswordRequest = {
      currentPassword: values.currentPassword,
      newPassword: values.newPassword,
      confirmNewPassword: values.confirmNewPassword
    };

    changePassword(
      { data: apiData },
      {
        onSuccess: () => {
          form.reset({
            currentPassword: "",
            newPassword: "",
            confirmNewPassword: "",
          });
        },
        onError: (error) => {
          setServerErrors(error, form.setError, t, i18n);
        },
      }
    );
  };

  return {
    form,
    submit: form.handleSubmit(onSubmit),
    isPending,
    isValid: form.formState.isValid,
    t
  };
};