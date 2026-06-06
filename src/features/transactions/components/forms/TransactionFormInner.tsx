"use client";

import { Loader2, FileText, Banknote, ArrowRightLeft, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TransactionType } from "@/api/generated/models";
import { WalletSelect } from "@/features/wallets/components/list/WalletSelect";
import { CategorySelect } from "@/features/categories/components/list/CategorySelect";
import { DatePicker } from "@/components/common/DatePicker";
import type { UseFormReturn } from "react-hook-form";
import type { TransactionFormValues } from "../../hooks/forms/useTransactionFormSchema";
import type { TFunction } from "i18next";

interface Props {
  form: UseFormReturn<TransactionFormValues>;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  isPending: boolean;
  t: TFunction;
  submitLabel?: string;
  isTypeDisabled?: boolean;
}

export const TransactionFormInner = ({ 
  form, 
  onSubmit, 
  isPending, 
  t, 
  submitLabel, 
  isTypeDisabled 
}: Props) => {
  const currentType = form.watch("type");
  const globalError = form.formState.errors.root?.message;

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-5 p-1">
        
        {globalError && (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-destructive/10 text-destructive text-sm font-medium border border-destructive/20">
            <AlertCircle className="h-4 w-4" />
            <p>{globalError}</p>
          </div>
        )}

        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <Tabs value={field.value} onValueChange={v => !isTypeDisabled && field.onChange(v)}>
                <TabsList className="grid w-full grid-cols-2 h-11">
                  <TabsTrigger 
                    value={TransactionType.Expense} 
                    disabled={isTypeDisabled && field.value !== TransactionType.Expense}
                  >
                    {t("types.Expense")}
                  </TabsTrigger>
                  <TabsTrigger 
                    value={TransactionType.Income} 
                    disabled={isTypeDisabled && field.value !== TransactionType.Income}
                  >
                    {t("types.Income")}
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="amount"
          render={({ field: { onChange, value, ...fieldProps } }) => (
            <FormItem>
              <FormLabel>{t("form.amount.label")}</FormLabel>
              <div className="relative">
                <Banknote className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input 
                  {...fieldProps}
                  type="text"
                  inputMode="decimal" 
                  placeholder="0.00" 
                  className="pl-10 h-12 text-lg font-medium placeholder:text-muted-foreground/40 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" 
                  value={value ?? ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === "" || /^\d*\.?\d{0,2}$/.test(val)) {
                      onChange(val);
                    }
                  }}
                />
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField 
            control={form.control} 
            name="walletId" 
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel>{t("form.wallet.label")}</FormLabel>
                <WalletSelect 
                  value={field.value} 
                  onChange={field.onChange} 
                  error={!!fieldState.error}
                  autoSelect={!isTypeDisabled}
                />
                <FormMessage />
              </FormItem>
            )} 
          />
          <FormField 
            control={form.control} 
            name="categoryId" 
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel>{t("form.category.label")}</FormLabel>
                <CategorySelect 
                  type={currentType} 
                  value={field.value} 
                  onChange={field.onChange} 
                  error={!!fieldState.error}
                  autoSelect={!isTypeDisabled}
                />
                <FormMessage />
              </FormItem>
            )} 
          />
        </div>

        <FormField control={form.control} name="date" render={({ field }) => (
          <FormItem>
            <FormLabel>{t("form.date.label")}</FormLabel>
            <DatePicker value={field.value} onChange={field.onChange} className="h-12 w-full" />
            <FormMessage />
          </FormItem>
        )} />

        <FormField control={form.control} name="description" render={({ field: { value, ...fieldProps } }) => (
          <FormItem>
            <FormLabel>{t("form.description.label")}</FormLabel>
            <div className="relative">
              <FileText className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Textarea {...fieldProps} value={value ?? ""} className="pl-10 min-h-24 py-3 resize-none" />
            </div>
            <FormMessage />
          </FormItem>
        )} />

        <Button type="submit" className="w-full h-12 text-base font-semibold" disabled={isPending}>
          {isPending ? <Loader2 className="mr-2 animate-spin" /> : <ArrowRightLeft className="mr-2 h-5 w-5" />}
          {submitLabel || t("form.submit")}
        </Button>
      </form>
    </Form>
  );
};