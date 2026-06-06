"use client";

import { Loader2, Lock, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useDeleteAccountForm } from "../../hooks/forms/useDeleteAccountForm";

interface Props {
  onCancel: () => void;
}

export const DeleteAccountForm = ({ onCancel }: Props) => {
  const { form, submit, isDeleting, userEmail, t } = useDeleteAccountForm(onCancel);

  return (
    <Form {...form}>
      <form onSubmit={submit} className="space-y-4" autoComplete="off">
        
        {/* Warning */}
        <div className="bg-destructive/10 border border-destructive/20 rounded-md p-3 flex gap-3 items-start text-sm text-destructive dark:text-red-400">
          <AlertTriangle className="size-5 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold">{t("danger_zone.warning_title")}</p>
            <p className="opacity-90">{t("danger_zone.warning_text")}</p>
          </div>
        </div>

        {/* Password Field */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("form.password.label")}</FormLabel>
              <FormControl>
                <div className="relative">
                  <Lock className={cn(
                    "absolute left-3 top-2.5 h-4 w-4 transition-colors",
                    form.formState.errors.password ? "text-destructive" : "text-muted-foreground"
                  )} />
                  <Input
                    type="password"
                    placeholder={t("form.password.placeholder")}
                    className="pl-9"
                    autoComplete="new-password"
                    {...field}
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Confirmation Text Field (Email) */}
        <FormField
          control={form.control}
          name="confirmation"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                {t("form.confirmation.label")}
              </FormLabel>
              <FormControl>
                <Input
                  placeholder={userEmail}
                  className="font-mono" 
                  autoComplete="one-time-code"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end gap-3 pt-2">
          <Button 
            type="button" 
            variant="outline" 
            onClick={onCancel} 
            disabled={isDeleting}
          >
            {t("common.cancel")}
          </Button>
          <Button 
            type="submit" 
            variant="destructive" 
            disabled={isDeleting || !form.formState.isValid}
          >
            {isDeleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t("danger_zone.confirm_button")}
          </Button>
        </div>
      </form>
    </Form>
  );
};