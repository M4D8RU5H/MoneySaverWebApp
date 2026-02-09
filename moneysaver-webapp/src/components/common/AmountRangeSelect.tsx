"use client";

import { Input } from "@/components/ui/input";
import { Banknote } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

interface Props {
  minAmount: number | null;
  maxAmount: number | null;
  onChange: (min: number | null, max: number | null) => void;
}

export const AmountFilter = ({ minAmount, maxAmount, onChange }: Props) => {
  const { t } = useTranslation("common");
  
  const [min, setMin] = useState<string>("");
  const [max, setMax] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  
  const isInternalUpdate = useRef(false);
  const isUserTyping = useRef(false);

  const formatForInput = (val: number | null) => {
    if (val === null) return "";
    return Number(Math.round(val * 100) / 100).toString();
  };

  useEffect(() => {
    if (!isInternalUpdate.current && !isUserTyping.current) {
      setMin(formatForInput(minAmount));
      setMax(formatForInput(maxAmount));
      setError(null);
    }
  }, [minAmount, maxAmount]);

  useEffect(() => {
    const handler = setTimeout(() => {
      const parseValue = (val: string) => {
        if (val === "" || val === "-") return null;
        const num = parseFloat(val);
        if (isNaN(num)) return null;
        return Math.round(num * 100) / 100;
      };

      const parsedMin = parseValue(min);
      const parsedMax = parseValue(max);

      // --- Validate amount range ---
      if (parsedMin !== null && parsedMax !== null && parsedMin > parsedMax) {
        setError(t("filters.errors.invalid_amount_range"));
        isInternalUpdate.current = true; 
        setTimeout(() => { isUserTyping.current = false; }, 100);
        return; 
      } else {
        setError(null);
      }

      // --- Update props ---
      if (parsedMin !== minAmount || parsedMax !== maxAmount) {
        isInternalUpdate.current = true;
        onChange(parsedMin, parsedMax);
        setTimeout(() => { isUserTyping.current = false; }, 100);
      }
    }, 600);

    return () => clearTimeout(handler);
  }, [min, max, minAmount, maxAmount, onChange, t]);

  const handleInputChange = (value: string, setter: (v: string) => void) => {
    isUserTyping.current = true;
  
    if (value === "" || /^-?\d*[.,]?\d{0,2}$/.test(value)) {
      const normalizedValue = value.replace(",", ".");
      setter(normalizedValue);
      if (error) setError(null); 
    }
  };

  return (
    <div className="relative group">
      <div className={cn(
        "flex items-center bg-background border rounded-md px-2 gap-1 shadow-sm h-9 w-full sm:w-auto transition-all",
        "focus-within:ring-1 focus-within:ring-ring",
        error ? "border-destructive focus-within:ring-destructive" : ""
      )}>
        <Banknote className={cn(
          "h-3.5 w-3.5 opacity-70 shrink-0",
          error ? "text-destructive" : "text-muted-foreground"
        )} />
        
        <Input
          placeholder={t("filters.placeholders.min")}
          inputMode="decimal" 
          value={min}
          onChange={(e) => handleInputChange(e.target.value, setMin)}
          className={cn(
            "h-full border-none bg-transparent p-0 text-xs focus-visible:ring-0 shadow-none placeholder:text-muted-foreground/50",
            "flex-1 sm:flex-none sm:w-20",
            "text-center sm:text-right sm:pr-1" 
          )}
        />
        
        <span className="text-muted-foreground text-[10px] opacity-50 shrink-0 px-0.5">-</span>
        
        <Input
          placeholder={t("filters.placeholders.max")}
          inputMode="decimal"
          value={max}
          onChange={(e) => handleInputChange(e.target.value, setMax)}
          className={cn(
            "h-full border-none bg-transparent p-0 text-xs focus-visible:ring-0 shadow-none placeholder:text-muted-foreground/50",
            "flex-1 sm:flex-none sm:w-20",
            "text-center sm:text-right sm:pr-1"
          )}
        />
      </div>

      {error && (
        <div className="absolute top-full left-0 mt-1 w-full bg-destructive/90 text-destructive-foreground text-[10px] px-2 py-1 rounded shadow-lg z-50 text-center animate-in fade-in slide-in-from-top-1 pointer-events-none">
          {error}
        </div>
      )}
    </div>
  );
};
