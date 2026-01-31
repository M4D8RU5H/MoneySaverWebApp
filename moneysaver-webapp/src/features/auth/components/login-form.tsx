import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, Wallet, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import type { LoginUserRequest } from "@/api/generated/models";
import { useLogin } from "../hooks/use-login";
import { getErrorMessage } from "@/lib/i18n/get-error-message";

export const LoginForm = () => {
  const { t, i18n } = useTranslation("auth");
  const [showPassword, setShowPassword] = useState(false);
  const { mutate: login, isPending } = useLogin();

  const formSchema = z.object({
    email: z.string().email({ message: t("errors.validation.invalid_email") }),
    password: z.string().min(6, { message: t("errors.validation.password_too_short") }),
  }) satisfies z.ZodType<LoginUserRequest>;

  const form = useForm<LoginUserRequest>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "", password: "" },
  });

  function onSubmit(values: LoginUserRequest) {
    login({ data: values }, {
      onError: (error) => {
        const message = getErrorMessage(error, t, i18n);
        const apiError = (error as any)?.response?.data;
        const firstError = apiError?.errors?.[0];

        if (firstError?.propertyName) {
          const fieldName = firstError.propertyName.toLowerCase() as keyof LoginUserRequest;
          form.setError(fieldName, { type: "server", message });
        } else {
          form.setError("root", { message });
        }
      }
    });
  }

  return (
    <Card className="w-full sm:max-w-md shadow-2xl border-none bg-card text-card-foreground">
      <CardHeader className="space-y-1 text-center">
        <div className="mx-auto bg-primary text-primary-foreground p-3 rounded-2xl w-fit mb-4 shadow-lg">
          <Wallet className="h-6 w-6" />
        </div>
        <CardTitle className="text-2xl font-bold tracking-tight">
          {t("login.title")}
        </CardTitle>
        <CardDescription>
          {t("login.description")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            
            {form.formState.errors.root && (
              <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm font-medium animate-in fade-in">
                {form.formState.errors.root.message}
              </div>
            )}

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("login.email.label")}</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                      <Input 
                        type="email" 
                        placeholder={t("login.email.placeholder")}
                        {...field} 
                        className="pl-10 h-11" 
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("login.password.label")}</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                      <Input 
                        type={showPassword ? "text" : "password"}
                        placeholder={t("login.password.placeholder")}
                        {...field} 
                        className="pl-10 pr-10 h-11" 
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              variant="default"
              className="w-full h-11 text-base font-semibold mt-2" 
              disabled={isPending}
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t("login.signing_in")}
                </>
              ) : (
                t("login.submit")
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};