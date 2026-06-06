"use client";

import { PiggyBank, FileText, Banknote, Plus, Loader2, AlertCircle, Save, Wallet, Tag } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { CurrencySelect } from "@/features/currencies/components/CurrencySelect";
import { IconSelect } from "@/features/visuals/components/IconSelect";
import { ColorSelect } from "@/features/visuals/components/ColorSelect";
import { WalletMultiSelect } from "@/components/common/WalletMultiSelect";
import { CategoryMultiSelect } from "@/components/common/CategoryMultiSelect";
import { DatePicker } from "@/components/common/DatePicker";
import type { UseFormReturn } from "react-hook-form";
import type { BudgetFormValues } from "@/features/budgets/hooks/forms/useBudgetFormSchema";
import type { TFunction } from "i18next";

interface Props {
  form: UseFormReturn<BudgetFormValues>;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  isPending: boolean;
  t: TFunction;
  submitLabel?: string;
  isCurrencyDisabled?: boolean;
}

export const BudgetFormInner = ({ 
  form, 
  onSubmit, 
  isPending, 
  t, 
  submitLabel, 
  isCurrencyDisabled
}: Props) => {
  const globalError = form.formState.errors.root?.message;

  const startDate = form.watch("startDate");
  const endDate = form.watch("endDate");

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-5 p-1">
        
        {globalError && (
          <div 
            role="alert"
            className="flex items-center gap-3 p-3 rounded-lg bg-destructive/10 text-destructive text-sm font-medium border border-destructive/20 animate-in slide-in-from-top-1"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <p>{globalError}</p>
          </div>
        )}

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("form.name.label")}</FormLabel>
              <FormControl>
                <div className="relative">
                  <PiggyBank className={cn(
                    "absolute left-3 top-3 h-5 w-5 transition-colors",
                    form.formState.errors.name ? "text-destructive" : "text-muted-foreground"
                  )} />
                  <Input
                    placeholder={t("form.name.placeholder")}
                    className="pl-10 h-12 text-base font-medium"
                    {...field}
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="limit"
            render={({ field: { value, onChange, ...fieldProps } }) => (
              <FormItem>
                <FormLabel>{t("form.limit.label")}</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Banknote className={cn(
                      "absolute left-3 top-3 h-5 w-5 transition-colors",
                      form.formState.errors.limit ? "text-destructive" : "text-muted-foreground"
                    )} />
                    <Input
                      type="text"
                      inputMode="decimal"
                      placeholder="0.00"
                      className={cn(
                        "pl-10 h-12 text-base",
                        "[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      )}
                      value={value ?? ""} 
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === "" || /^\d*\.?\d{0,2}$/.test(val)) {
                          onChange(val);
                        }
                      }}
                      {...fieldProps}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="currencyCode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("form.currency.label")}</FormLabel>
                <FormControl>
                  <CurrencySelect
                    value={field.value}
                    onChange={field.onChange}
                    className="h-12"
                    error={!!form.formState.errors.currencyCode}
                    disabled={isCurrencyDisabled} // <--- 3. Przekazano do selecta
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="startDate"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>{t("form.start_date.label")}</FormLabel>
                <FormControl>
                  <DatePicker 
                    value={field.value} 
                    onChange={field.onChange}
                    placeholder={t("form.date.placeholder")}
                    className="h-12 w-full" 
                    disabled={(date) => endDate ? date > endDate : false}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="endDate"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>{t("form.end_date.label")}</FormLabel>
                <FormControl>
                  <DatePicker 
                    value={field.value} 
                    onChange={field.onChange}
                    placeholder={t("form.date.placeholder")} 
                    className="h-12 w-full"
                    disabled={(date) => startDate ? date < startDate : false}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="walletIdsToAssign"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-2">
                 <Wallet className="size-4 text-muted-foreground" />
                 {t("form.wallets.label")}
              </FormLabel>
              <FormControl>
                <WalletMultiSelect
                  value={field.value}
                  onChange={field.onChange}
                  className="w-full"
                  placeholder={t("form.wallets.placeholder")}
                  defaultToAll={true}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="transactionCategoryIdsToAssign"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-2">
                 <Tag className="size-4 text-muted-foreground" />
                 {t("form.categories.label")}
              </FormLabel>
              <FormControl>
                <CategoryMultiSelect
                  value={field.value}
                  onChange={field.onChange}
                  transactionType="Expense"
                  className="w-full"
                  placeholder={t("form.categories.placeholder")}
                  defaultToAll={false} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="iconKey"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("form.icon.label")}</FormLabel>
                <FormControl>
                  <IconSelect
                    value={field.value}
                    onChange={field.onChange}
                    className="h-12"
                    error={!!form.formState.errors.iconKey}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="colorHex"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("form.color.label")}</FormLabel>
                <FormControl>
                  <ColorSelect
                    value={field.value}
                    onChange={field.onChange}
                    className="h-12"
                    error={!!form.formState.errors.colorHex}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field: { value, ...fieldProps } }) => (
            <FormItem>
              <FormLabel>{t("form.description.label")}</FormLabel>
              <FormControl>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Textarea
                    {...fieldProps}
                    value={value ?? ""}
                    placeholder={t("form.description.placeholder")}
                    className="pl-10 min-h-24 resize-none py-3 text-base"
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full h-12 text-base font-semibold mt-4 shadow-md"
          disabled={isPending}
        >
          {isPending ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> {t("form.saving", "Zapisywanie...")}</>
          ) : (
            <>
              {submitLabel ? <Save className="mr-2 h-5 w-5" /> : <Plus className="mr-2 h-5 w-5" />} 
              {submitLabel || t("form.submit")}
            </>
          )}
        </Button>
      </form>
    </Form>
  );
};