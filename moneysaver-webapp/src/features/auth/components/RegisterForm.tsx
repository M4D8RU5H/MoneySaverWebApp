// src/features/auth/components/RegisterForm.tsx
import { useState } from "react";
import { Loader2, Mail, Lock, Eye, EyeOff, Coins } from "lucide-react";
import { Link } from "react-router-dom";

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
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";

import { AuthCard } from "./AuthCard";
import { useRegisterForm } from "../hooks/use-register-form";
import { useSupportedCurrencies } from "@/features/currencies";

export const RegisterForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { form, handleFormSubmit, isRegistering, t } = useRegisterForm();
  const { options: currencyOptions, isLoading: isLoadingCurrencies } = useSupportedCurrencies();

  return (
    <AuthCard 
      title={t("register.title")} 
      description={t("register.description")}
      errors={form.formState.errors}
    >
      <Form {...form}>
        <form onSubmit={handleFormSubmit} className="space-y-4">
          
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

          <FormField
            control={form.control}
            name="currencyCode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("register.currency.label")}</FormLabel>
                <Select 
                  onValueChange={field.onChange} 
                  defaultValue={field.value}
                  disabled={isLoadingCurrencies}
                >
                  <FormControl>
                    <SelectTrigger className="h-11">
                      <div className="flex items-center gap-2">
                        <Coins className="h-5 w-5 text-muted-foreground" />
                        <SelectValue placeholder={isLoadingCurrencies ? "..." : t("register.currency.placeholder")} />
                      </div>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="bg-popover z-50">
                    {currencyOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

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
                      placeholder={t("register.password.placeholder")}
                      {...field} 
                      className="pl-10 pr-10 h-11" 
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-muted-foreground hover:text-foreground shadow-none"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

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
                      placeholder={t("register.confirm_password.placeholder")}
                      {...field} 
                      className="pl-10 pr-10 h-11" 
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            className="w-full h-11 text-base font-semibold mt-2" 
            disabled={isRegistering || isLoadingCurrencies}
          >
            {isRegistering ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t("register.submitting")}
              </>
            ) : (
              t("register.submit")
            )}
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