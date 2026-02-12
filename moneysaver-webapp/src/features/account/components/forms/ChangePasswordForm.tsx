"use client";

import { useState } from "react";
import { Loader2, Lock, ShieldCheck, Eye, EyeOff } from "lucide-react";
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useChangePasswordForm } from "../../hooks/forms/useChangePasswordForm";

export const ChangePasswordForm = () => {
  const { form, submit, isPending, isValid, t } = useChangePasswordForm();
  
  // Only two states needed now
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("password_change.title")}</CardTitle>
        <CardDescription>
          {t("password_change.description")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={submit} className="space-y-4 max-w-md" autoComplete="off">
            
            {/* Current Password - Independent toggle */}
            <FormField
              control={form.control}
              name="currentPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("password_change.label_current")}</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input 
                        type={showCurrent ? "text" : "password"}
                        placeholder={t("password_change.placeholder_current")} 
                        className="pl-9 pr-10" 
                        {...field} 
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrent(!showCurrent)}
                        className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground"
                      >
                        {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* New Password - Toggle controls this AND the confirm field */}
            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("password_change.label_new")}</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input 
                        type={showNew ? "text" : "password"}
                        placeholder={t("password_change.placeholder_new")} 
                        className="pl-9 pr-10" 
                        {...field} 
                      />
                      <button
                        type="button"
                        onClick={() => setShowNew(!showNew)}
                        className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground"
                      >
                        {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Confirm New Password - Type depends on showNew state, no icon here */}
            <FormField
              control={form.control}
              name="confirmNewPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("password_change.label_confirm")}</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <ShieldCheck className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input 
                        type={showNew ? "text" : "password"}
                        placeholder={t("password_change.placeholder_confirm")} 
                        className="pl-9" 
                        {...field} 
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" disabled={isPending || !isValid}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t("password_change.button")}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import * as z from "zod";
import { useChangePassword } from "@/features/account/hooks/api/useChangePassword";
import { setServerErrors } from "@/utils";
import type { ChangePasswordRequest } from "@/api/generated/models";

const getPasswordSchema = (t: (key: string) => string) => z.object({
  currentPassword: z.string()
    .min(1, { message: t("validation.password_required") }),
  newPassword: z.string()
    .min(8, { message: t("validation.password_too_short") }),
  confirmNewPassword: z.string()
    .min(1, { message: t("validation.confirm_password_required") }),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: t("validation.passwords_must_match"),
  path: ["confirmNewPassword"],
});

type PasswordFormValues = z.infer<ReturnType<typeof getPasswordSchema>>;

export const useChangePasswordForm = () => {
  const { t, i18n } = useTranslation("account");
  const { mutate: changePassword, isPending } = useChangePassword();

  const form = useForm<PasswordFormValues>({
    resolver: zodResolver(getPasswordSchema(t)),
    mode: "onChange",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  const onSubmit = (values: PasswordFormValues) => {
    const apiData: ChangePasswordRequest = {
      currentPassword: values.currentPassword,
      newPassword: values.newPassword,
      confirmNewPassword: values.confirmNewPassword
    };

    changePassword(
      { data: apiData },
      {
        onSuccess: () => {
          form.reset({
            currentPassword: "",
            newPassword: "",
            confirmNewPassword: "",
          });
        },
        onError: (error) => {
          setServerErrors(error, form.setError, t, i18n);
        },
      }
    );
  };

  return {
    form,
    submit: form.handleSubmit(onSubmit),
    isPending,
    isValid: form.formState.isValid,
    t
  };
};
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useChangePassword as useChangePasswordOrval, getGetMeQueryKey } from '@/api/generated/user/user';
import { useTranslation } from 'react-i18next';

export const useChangePassword = () => {
  const { t } = useTranslation("account");
  const queryClient = useQueryClient();

  return useChangePasswordOrval({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: getGetMeQueryKey(),
        });

        toast.success(t("messages.password_change_success"));
      },
    },
  });
};