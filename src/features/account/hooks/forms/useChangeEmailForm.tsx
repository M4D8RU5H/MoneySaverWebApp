import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import * as z from "zod";
import { useChangeEmail } from "@/features/account/hooks/api/useChageEmail";
import { setServerErrors } from "@/utils";
import type { ChangeEmailRequest } from "@/api/generated/models";

const getEmailSchema = (t: (key: string) => string) => z.object({
  newEmail: z.string()
    .min(1, { message: t("validation.email_required") })
    .email({ message: t("validation.email_invalid") }),
  currentPassword: z.string()
    .min(1, { message: t("validation.password_required") }),
});

type EmailFormValues = z.infer<ReturnType<typeof getEmailSchema>>;

export const useChageEmailForm = () => {
  const { t, i18n } = useTranslation("account");
  const { mutate: updateEmail, isPending } = useChangeEmail();

  const schema = getEmailSchema(t);

  const form = useForm<EmailFormValues>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      newEmail: "",
      currentPassword: "",
    },
  });

  const onSubmit = (values: EmailFormValues) => {
    const apiData: ChangeEmailRequest = {
      newEmail: values.newEmail,
      currentPassword: values.currentPassword
    };

    updateEmail(
      { data: apiData },
      {
        onSuccess: () => {
          form.reset({ newEmail: "", currentPassword: "" });
        },
        onError: (error) => {
          setServerErrors(
            error, 
            form.setError, 
            t, 
            i18n
          );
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