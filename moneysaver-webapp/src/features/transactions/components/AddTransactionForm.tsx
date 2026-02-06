import React from "react";
import { CalendarIcon, Loader2, FileText, Banknote, ArrowRightLeft } from "lucide-react";
import { format } from "date-fns";
import { pl } from "date-fns/locale";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea"; // Added Textarea import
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

        {/* Amount */}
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

        {/* Wallet & Category Side by Side */}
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

        {/* Date Picker */}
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
                      type="button"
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
                <PopoverContent
                  className="w-auto p-0"
                  align="center"
                  side="bottom"
                  sideOffset={8}
                  avoidCollisions={true} 
                  collisionPadding={10}  
                  style={{ maxHeight: 'var(--radix-popover-content-available-height)', overflowY: 'auto' }}
                >
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={(date) => {
                      setIsCalendarOpen(false);
                      if (date) field.onChange(date);
                    }}
                    disabled={(date) => date < new Date("1900-01-01")}
                    initialFocus
                    fixedWeeks
                    locale={pl}
                    className="p-3"
                    classNames={{
                      months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                      month: "space-y-4",
                      caption: "flex justify-center pt-1 relative items-center h-10",
                      caption_label: "text-sm font-semibold",
                      nav: "flex items-center justify-between absolute left-1/2 -translate-x-1/2 w-52 h-9",
                      nav_button: "h-9 w-9 bg-transparent p-0 opacity-50 hover:opacity-100 z-20",
                      nav_button_previous: "",
                      nav_button_next: "",
                      table: "w-full border-collapse space-y-1",
                      head_row: "flex",
                      head_cell: "text-muted-foreground rounded-md w-12 font-normal text-[0.85rem]",
                      row: "flex w-full mt-2",
                      cell: "h-12 w-12 text-center text-sm p-0 relative focus-within:relative focus-within:z-20",
                      day: "h-12 w-12 p-0 font-normal aria-selected:opacity-100 hover:bg-accent rounded-md",
                      day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                      day_today: "bg-accent text-accent-foreground font-bold",
                    }}
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />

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
                    className="pl-10 min-h-[100px] resize-none py-3"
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