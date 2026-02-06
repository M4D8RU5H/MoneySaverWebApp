"use client";

import { useEffect } from "react";
import { useCurrencies } from "../hooks/useCurrencies"; 
import { CurrencyDisplay } from "./CurrencyDisplay";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface CurrencySelectProps {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: boolean;
  disabled?: boolean;
  className?: string; 
}

export const CurrencySelect = ({ 
  value, 
  onChange, 
  placeholder, 
  error, 
  disabled,
  className 
}: CurrencySelectProps) => {
  const { data, isLoading } = useCurrencies();
  const currencies = data?.currencies ?? [];

  useEffect(() => {
    if (!isLoading && currencies.length > 0 && !value) {
      // Find PLN or fallback to the first available currency
      const defaultCurrency = currencies.find(c => c.code === "PLN") || currencies[0];
      
      if (defaultCurrency?.code) {
        onChange(defaultCurrency.code);
      }
    }
  }, [isLoading, currencies, value, onChange]);

  if (isLoading) {
    // Match the skeleton height to the trigger via className if provided
    return <Skeleton className={cn("h-16 w-full rounded-md", className)} />;
  }

  return (
    <Select value={value} onValueChange={onChange} disabled={disabled}>
      <SelectTrigger 
        className={cn(
          "h-16", // Default height
          error && "border-destructive ring-destructive",
          className // Allow overrides from props
        )}
      >
        <SelectValue placeholder={placeholder || "Select currency"} />
      </SelectTrigger>
      
      <SelectContent className="max-h-75 overflow-y-auto overflow-x-hidden shadow-2xl">
        {currencies.map((currency) => (
          <SelectItem 
            key={currency.code} 
            value={currency.code!}
            className="h-12 cursor-pointer focus:bg-accent"
          >
            <CurrencyDisplay currency={currency} variant="compact" />
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};