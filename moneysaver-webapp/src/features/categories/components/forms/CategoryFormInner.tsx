"use client";

import { Tag, ArrowLeftRight, Plus, Loader2, AlertCircle, Save } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { IconSelect } from "@/features/visuals/components/IconSelect";
import { ColorSelect } from "@/features/visuals/components/ColorSelect";
import { TransactionType } from "@/api/generated/models";
import type { UseFormReturn } from "react-hook-form";
import type { CategoryFormValues } from "../../hooks/forms/useCategoryFormSchema";
import type { TFunction } from "i18next";

interface Props {
  form: UseFormReturn<CategoryFormValues>;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  isPending: boolean;
  t: TFunction;
  submitLabel?: string;
  isEditMode?: boolean;
}

export const CategoryFormInner = ({ 
  form, 
  onSubmit, 
  isPending, 
  t, 
  submitLabel, 
  isEditMode = false 
}: Props) => {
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

        {/* Category Name */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("form.name.label")}</FormLabel>
              <FormControl>
                <div className="relative">
                  <Tag className={cn(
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

        {/* Transaction Type */}
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("form.type.label")}</FormLabel>
              <Select 
                onValueChange={field.onChange} 
                defaultValue={field.value}
                value={field.value}
                disabled={isEditMode}
              >
                <FormControl>
                  <div className="relative">
                    <ArrowLeftRight className={cn(
                      "absolute left-3 top-3 h-5 w-5 z-10 transition-colors",
                      isEditMode ? "text-muted-foreground/50" : "text-muted-foreground"
                    )} />
                    <SelectTrigger className="pl-10 h-12 text-base">
                      <SelectValue placeholder={t("form.type.label")} />
                    </SelectTrigger>
                  </div>
                </FormControl>
                <SelectContent>
                  <SelectItem value={TransactionType.Expense}>
                    {t("types.Expense")}
                  </SelectItem>
                  <SelectItem value={TransactionType.Income}>
                    {t("types.Income")}
                  </SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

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

        <Button
          type="submit"
          className="w-full h-12 text-base font-semibold mt-4 shadow-md"
          disabled={isPending}
        >
          {isPending ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> {t("form.saving")}</>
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