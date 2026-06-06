"use client";

import { Loader2, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CurrencySelect } from "@/features/currencies/components/CurrencySelect";
import { useGetMe } from "@/api/generated/user/user";
import { useChangeDefaultCurrencyForm } from "../../hooks/forms/useChangeDefaultCurrenctForm";

export const ChangeDefaultCurrencyForm = () => {
  const { data: userData } = useGetMe();
  const currentCurrency = userData?.defaultCurrency?.code ?? undefined;
  const { form, submit, isPending, t } = useChangeDefaultCurrencyForm(currentCurrency);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Coins className="h-5 w-5" />
          {t("currency_update.title")}
        </CardTitle>
        <CardDescription>
          {t("currency_update.description")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={submit} className="space-y-4 max-w-md" autoComplete="off">
            <FormField
              control={form.control}
              name="currencyCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("currency_update.label_currency")}</FormLabel>
                  <FormControl>
                    <CurrencySelect 
                      value={field.value} 
                      onChange={field.onChange}
                      disabled={isPending}
                      error={!!form.formState.errors.currencyCode}
                    />
                  </FormControl>
                  {currentCurrency && (
                    <FormDescription>
                      {t("currency_update.current_hint")}: <strong>{currentCurrency}</strong>
                    </FormDescription>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              disabled={isPending || !form.formState.isDirty}
            >
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t("common.save")}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};