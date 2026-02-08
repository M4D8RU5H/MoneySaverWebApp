"use client";

import { Loader2, FileText, Banknote, ArrowRightLeft, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea"; 
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TransactionType } from "@/api/generated/models";

import { WalletSelect } from "@/features/wallets/components/WalletSelect";
import { CategorySelect } from "@/features/categories/components/CategorySelect";
import { DatePicker } from "@/components/common/DatePicker";
import { useAddTransactionForm } from "../hooks/useAddTransactionForm";

interface Props {
  onSuccess?: () => void;
  defaultWalletId?: string;
}

export const AddTransactionForm = ({ onSuccess, defaultWalletId }: Props) => {
  const { form, onSubmit, isPending, t } = useAddTransactionForm(onSuccess, defaultWalletId);
  const currentType = form.watch("type");
  const globalError = form.formState.errors.root?.message;

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-5 p-1">
        
        {/* Global Error Alert */}
        {globalError && (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-destructive/10 text-destructive text-sm font-medium border border-destructive/20 animate-in slide-in-from-top-1">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <p>{globalError}</p>
          </div>
        )}

        {/* 1. Transaction Type */}
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Tabs
                  value={field.value}
                  onValueChange={(v) => {
                    field.onChange(v);
                    form.setValue("categoryId", ""); // Reset kategorii przy zmianie typu
                  }}
                  className="w-full"
                >
                  <TabsList className="grid w-full grid-cols-2 h-11">
                    <TabsTrigger value={TransactionType.Expense} className="font-semibold">
                      {t("types.Expense")}
                    </TabsTrigger>
                    <TabsTrigger value={TransactionType.Income} className="font-semibold">
                      {t("types.Income")}
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 2. Amount - Z walidacją "on the fly" */}
        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("form.amount.label")}</FormLabel>
              <FormControl>
                <div className="relative">
                  <Banknote className={cn(
                    "absolute left-3 top-3 h-5 w-5 transition-colors",
                    form.formState.errors.amount ? "text-destructive" : "text-muted-foreground"
                  )} />
                  <Input
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    className="pl-10 h-12 text-lg font-medium"
                    {...field}
                    onChange={(e) => {
                      const val = e.target.value;
                      // REGEX: Tylko dodatnie liczby, max 2 miejsca po przecinku
                      if (val === "" || /^\d*\.?\d{0,2}$/.test(val)) {
                        field.onChange(val);
                      }
                    }}
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 3. Wallet & Category Side by Side */}
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="walletId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("form.wallet.label")}</FormLabel>
                <FormControl>
                  <WalletSelect
                    value={field.value}
                    onChange={field.onChange}
                    error={!!form.formState.errors.walletId}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="categoryId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("form.category.label")}</FormLabel>
                <FormControl>
                  <CategorySelect
                    type={currentType}
                    value={field.value}
                    onChange={field.onChange}
                    error={!!form.formState.errors.categoryId}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* 4. Date & Description */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
           <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>{t("form.date.label")}</FormLabel>
                <FormControl>
                  <DatePicker 
                    value={field.value} 
                    onChange={field.onChange}
                    placeholder={t("form.date.placeholder")}
                    className="h-12" 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <div className="hidden sm:block opacity-0 pointer-events-none">
            {/* Spacer for desktop grid alignment */}
          </div>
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
                    className="pl-10 min-h-24 resize-none py-3"
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full h-12 text-base font-semibold mt-2 shadow-md"
          disabled={isPending}
        >
          {isPending ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> {t("form.submitting")}</>
          ) : (
            <><ArrowRightLeft className="mr-2 h-5 w-5" /> {t("form.submit")}</>
          )}
        </Button>
      </form>
    </Form>
  );
};