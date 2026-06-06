"use client";

import { useState } from "react";
import { Loader2, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { AuthCard } from "./AuthCard";
import { useRegisterForm } from "../hooks/useRegisterForm";
import { CurrencySelect } from "@/features/currencies/components/CurrencySelect";

export const RegisterForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { form, onSubmit, isRegistering, t } = useRegisterForm();

  return (
    <AuthCard 
      title={t("register.title")} 
      description={t("register.description")} 
      errors={form.formState.errors}
    >
      <Form {...form}>
        <form onSubmit={onSubmit} className="space-y-4">
          
          {/* Email */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("register.email.label")}</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <Input {...field} placeholder={t("register.email.placeholder")} className="pl-10 h-11" />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Password */}
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("register.password.label")}</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <Input 
                      type={showPassword ? "text" : "password"} 
                      {...field} 
                      placeholder={t("register.password.placeholder")} 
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

          {/* Confirm Password */}
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("register.confirm_password.label")}</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <Input 
                      type={showPassword ? "text" : "password"} 
                      {...field} 
                      placeholder={t("register.confirm_password.placeholder")} 
                      className="pl-10 h-11" 
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Currency Select */}
          <FormField
            control={form.control}
            name="currencyCode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("register.currency.label")}</FormLabel>
                <FormControl>
                  <CurrencySelect 
                    value={field.value} 
                    onChange={field.onChange} 
                    error={!!form.formState.errors.currencyCode}
                    disabled={isRegistering}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            className="w-full h-11 mt-2 text-base font-semibold" 
            disabled={isRegistering}
          >
            {isRegistering && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isRegistering ? t("register.submitting") : t("register.submit")}
          </Button>

          <p className="text-center text-sm text-muted-foreground mt-4">
            {t("register.already_have_account")}{" "}
            <Link to="/login" className="text-primary font-bold hover:underline">
              {t("register.login_link")}
            </Link>
          </p>
        </form>
      </Form>
    </AuthCard>
  );
};