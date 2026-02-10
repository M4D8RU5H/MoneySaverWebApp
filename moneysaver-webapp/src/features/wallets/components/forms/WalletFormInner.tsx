"use client";

import { Wallet, FileText, Banknote, Plus, Loader2, AlertCircle, Save } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { CurrencySelect } from "@/features/currencies/components/CurrencySelect";
import { IconSelect } from "@/features/visuals/components/IconSelect";
import { ColorSelect } from "@/features/visuals/components/ColorSelect";
import type { UseFormReturn } from "react-hook-form";
import type { WalletFormValues } from "@/features/wallets/hooks/forms/useWalletFormSchema";
import type { TFunction } from "i18next";

interface Props {
  form: UseFormReturn<WalletFormValues>;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  isPending: boolean;
  t: TFunction;
  submitLabel?: string;
  isCurrencyDisabled?: boolean;
}

export const WalletFormInner = ({ form, onSubmit, isPending, t, submitLabel, isCurrencyDisabled }: Props) => {
  const globalError = form.formState.errors.root?.message;

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-5 p-1">
        
        {/* Global Error Message */}
        {globalError && (
          <div 
            role="alert"
            className="flex items-center gap-3 p-3 rounded-lg bg-destructive/10 text-destructive text-sm font-medium border border-destructive/20 animate-in slide-in-from-top-1"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <p>{globalError}</p>
          </div>
        )}

        {/* Wallet Name */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("form.name.label")}</FormLabel>
              <FormControl>
                <div className="relative">
                  <Wallet className={cn(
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

        {/* Balance & Currency */}
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="initialBalance"
            render={({ field: { value, onChange, ...fieldProps } }) => (
              <FormItem>
                <FormLabel>{t("form.balance.label")}</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Banknote className={cn(
                      "absolute left-3 top-3 h-5 w-5 transition-colors",
                      form.formState.errors.initialBalance ? "text-destructive" : "text-muted-foreground"
                    )} />
                    <Input
                      type="text" // regex control
                      inputMode="decimal"
                      placeholder="0.00"
                      className={cn(
                        "pl-10 h-12 text-base",
                        "[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      )}
                      // Allows showing empty string or the numeric value
                      value={value ?? ""} 
                      onChange={(e) => {
                        const val = e.target.value;
                        // Regex allows: 
                        // 1. Empty string ""
                        // 2. Just a minus sign "-" (for typing negatives)
                        // 3. Optional minus, digits, optional dot, max 2 decimals
                        if (val === "" || val === "-" || /^-?\d*\.?\d{0,2}$/.test(val)) {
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
                    disabled={isCurrencyDisabled}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Icon & Color Selection */}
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

        {/* Description */}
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
                    className="pl-10 min-h-25 resize-none py-3 text-base"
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