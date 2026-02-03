"use client"

import React from "react";
import { CalendarIcon, Loader2, FileText, Banknote, ArrowRightLeft } from "lucide-react";
import { format } from "date-fns";
import { pl } from "date-fns/locale";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TransactionType } from "@/api/generated/models";

import { WalletSelect } from "@/features/wallets/components/WalletSelect";
import { CategorySelect } from "@/features/categories/components/CategorySelect";
import { useAddTransactionForm } from "../hooks/useAddTransactionForm";

interface Props {
  onSuccess?: () => void;
  defaultWalletId?: string;
}

export const AddTransactionForm = ({ onSuccess, defaultWalletId }: Props) => {
  const { form, onSubmit, isPending, t } = useAddTransactionForm(onSuccess, defaultWalletId);
  const currentType = form.watch("type");

  const [isCalendarOpen, setIsCalendarOpen] = React.useState(false);

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-5 p-1">
        
        {/* Transaction Type Switcher */}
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
                    form.setValue("categoryId", "");
                  }} 
                  className="w-full"
                >
                  <TabsList className="grid w-full grid-cols-2 h-11">
                    <TabsTrigger value={TransactionType.Expense} className="text-sm font-semibold">
                      {t("types.Expense")}
                    </TabsTrigger>
                    <TabsTrigger value={TransactionType.Income} className="text-sm font-semibold">
                      {t("types.Income")}
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Amount with strict decimal validation */}
        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("form.amount.label")}</FormLabel>
              <FormControl>
                <div className="relative">
                  <Banknote className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input 
                    type="number" 
                    step="0.01" 
                    placeholder="0.00" 
                    {...field} 
                    onKeyDown={(e) => {
                      if (["-", "e", "E", "+"].includes(e.key)) {
                        e.preventDefault();
                      }
                    }}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (value.includes(".")) {
                        const [, decimals] = value.split(".");
                        if (decimals.length > 2) return;
                      }
                      field.onChange(value);
                    }}
                    className={cn(
                      "pl-10 h-12 text-lg font-medium",
                      "[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    )} 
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

        <FormField
          control={form.control}
          name="date"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>{t("form.date.label")}</FormLabel>
              <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "h-12 w-full pl-3 text-left font-normal rounded-md border-input hover:bg-accent",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        format(field.value, "PPP", { locale: pl })
                      ) : (
                        <span>{t("form.date.placeholder")}</span>
                      )}
                      <CalendarIcon className="ml-auto h-5 w-5 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-3" align="center">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={(date) => {
                      setIsCalendarOpen(false);
                      if (date) field.onChange(date);
                    }}
                    disabled={(date) => date < new Date("1900-01-01")}
                    initialFocus
                    locale={pl}
                    className="p-3"
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Expandable Description */}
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
                    className="pl-10 min-h-[80px] resize-y" 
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
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t("form.submitting")}
            </>
          ) : (
            <>
              <ArrowRightLeft className="mr-2 h-5 w-5" />
              {t("form.submit")}
            </>
          )}
        </Button>
      </form>
    </Form>
  );
};