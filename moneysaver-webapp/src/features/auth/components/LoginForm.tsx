import { useState } from "react";
import { Loader2, Mail, Lock, Eye, EyeOff } from "lucide-react";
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
import { AuthCard } from "./AuthCard";
import { useLoginForm } from "../hooks/use-login-form";

export const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  // Destrukturyzujemy handleFormSubmit, który jest już opakowany w form.handleSubmit
  const { form, handleFormSubmit, isPending, t } = useLoginForm();

  return (
    <AuthCard 
      title={t("login.title")} 
      description={t("login.description")}
      // Przekazujemy błędy bezpośrednio ze stanu formularza
      errors={form.formState.errors}
    >
      <Form {...form}>
        {/* Używamy handleFormSubmit wyciągniętego z hooka */}
        <form onSubmit={handleFormSubmit} className="space-y-4">
          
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
                      {...field} 
                      placeholder={t("login.email.placeholder")} 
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

          <p className="text-center text-sm text-muted-foreground mt-4">
            {t("login.no_account")}{" "}
            <Link to="/register" className="text-primary font-bold hover:underline">
              {t("login.register_link")}
            </Link>
          </p>
        </form>
      </Form>
    </AuthCard>
  );
};