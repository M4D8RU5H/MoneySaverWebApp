"use client";

import { Tag, Loader2, AlertCircle, Plus } from "lucide-react"; 
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TransactionType } from "@/api/generated/models";

import { IconSelect } from "@/features/visuals/components/IconSelect";
import { ColorSelect } from "@/features/visuals/components/ColorSelect";
import { useCreateCategoryForm } from "../../hooks/forms/useCreateCategoryForm";

interface Props {
  onSuccess?: () => void;
}

export const CreateCategoryForm = ({ onSuccess }: Props) => {
  const { form, submit, isCreating, t } = useCreateCategoryForm();

  const globalError = form.formState.errors.root?.message;

  return (
    <Form {...form}>
      <form onSubmit={submit(onSuccess)} className="space-y-5 p-1">
        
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

        {/* Transaction Type Switcher (Income / Expense) */}
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("form.type.label")}</FormLabel>
              <FormControl>
                <Tabs
                  value={field.value}
                  onValueChange={field.onChange}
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
          disabled={isCreating}
        >
          {isCreating ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> {t("form.creating")}</>
          ) : (
            <><Plus className="mr-2 h-5 w-5" /> {t("form.submit")}</>
          )}
        </Button>
      </form>
    </Form>
  );
};