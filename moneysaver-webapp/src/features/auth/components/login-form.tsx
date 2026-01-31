import { useState } from "react"; // Dodany hook stanu
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, Wallet, Mail, Lock, Eye, EyeOff } from "lucide-react"; // Import ikon oka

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

const formSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
}) satisfies z.ZodType<LoginUserRequest>;

export const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { mutate: login, isPending } = useLogin();

  const form = useForm<LoginUserRequest>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "", password: "" },
  });

  function onSubmit(values: LoginUserRequest) {
    login({ data: values });
  }

  return (
    <Card className="w-full sm:max-w-120 shadow-2xl border-none ring-1 ring-black/5">
      <CardHeader className="space-y-1 text-center">
        <div className="mx-auto bg-primary text-white p-3 rounded-2xl w-fit mb-4 shadow-lg shadow-primary/20">
          <Wallet className="h-6 w-6" />
        </div>
        <CardTitle className="text-2xl font-bold tracking-tight">MoneySaver</CardTitle>
        <CardDescription>Manage your wealth with precision</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            
            {/* Email Field */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                      <Input 
                        type="email" 
                        placeholder="email@example.com" 
                        {...field} 
                        className="pl-10 h-11" 
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Password Field */}
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <div className="flex items-center justify-between">
                    <FormLabel>Password</FormLabel>
                    <span className="text-xs text-primary hover:underline cursor-pointer font-medium">
                      Forgot password?
                    </span>
                  </div>
                  <FormControl>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                      <Input 
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••" 
                        {...field} 
                        className="pl-10 pr-10 h-11" 
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Submit Button */}
            <div className="pt-4">
              <Button type="submit" className="w-full h-11 text-base font-semibold" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isPending ? "Signing in..." : "Sign In"}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};