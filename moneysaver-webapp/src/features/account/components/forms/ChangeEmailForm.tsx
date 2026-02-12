"use client";

import { Loader2, Mail, Lock } from "lucide-react";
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
import { useChageEmailForm } from "../../hooks/forms/useChangeEmailForm";

export const ChangeEmailForm = () => {
  const { form, submit, isPending, isValid, t } = useChageEmailForm();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("email_update.title")}</CardTitle>
        <CardDescription>
          {t("email_update.description")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={submit} className="space-y-4 max-w-md" autoComplete="off">
            
            <FormField
              control={form.control}
              name="newEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("email_update.label_new_email")}</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input 
                        placeholder={t("email_update.placeholder_email")} 
                        className="pl-9" 
                        autoComplete="off" 
                        {...field} 
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="currentPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("email_update.label_password")}</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input 
                        type="password" 
                        placeholder={t("email_update.placeholder_password")} 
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

            <Button type="submit" disabled={isPending || !isValid}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t("email_update.button")}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};