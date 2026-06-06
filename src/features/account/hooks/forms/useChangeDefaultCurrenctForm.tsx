import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import * as z from "zod";
import { useChangeDefaultCurrency } from "@/features/account/hooks/api/useChangeDefaultCurrency";
import { setServerErrors } from "@/utils";
import type { ChangeDefaultCurrencyRequest } from "@/api/generated/models";

const getCurrencySchema = (t: (key: string) => string) => z.object({
  currencyCode: z.string().length(3, { message: t("validation.currency_invalid") }),
});

type CurrencyFormValues = z.infer<ReturnType<typeof getCurrencySchema>>;

export const useChangeDefaultCurrencyForm = (initialCurrency?: string) => {
  const { t, i18n } = useTranslation("account");
  const { mutate: changeCurrency, isPending } = useChangeDefaultCurrency();

  const form = useForm<CurrencyFormValues>({
    resolver: zodResolver(getCurrencySchema(t)),
    defaultValues: {
      currencyCode: initialCurrency || "",
    },
  });

  // Sync form with initialCurrency once it's loaded from API
  useEffect(() => {
    if (initialCurrency) {
      form.reset({ currencyCode: initialCurrency });
    }
  }, [initialCurrency, form]);

  const onSubmit = (values: CurrencyFormValues) => {
    const apiData: ChangeDefaultCurrencyRequest = {
      currencyCode: values.currencyCode,
    };

    changeCurrency(
      { data: apiData },
      {
        onError: (error) => {
          setServerErrors(error, form.setError, t, i18n, { 
            'CurrencyCode': 'currencyCode' 
          });
        },
      }
    );
  };

  return {
    form,
    submit: form.handleSubmit(onSubmit),
    isPending,
    t
  };
};