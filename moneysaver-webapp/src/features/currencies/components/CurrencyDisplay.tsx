"use client";

import { type CurrencyListItemResponse } from "@/api/generated/models";
import { cn } from "@/lib/utils";

interface CurrencyDisplayProps {
  currency: CurrencyListItemResponse;
  variant?: "default" | "compact";
  className?: string;
}

export const CurrencyDisplay = ({ currency, variant = "default", className }: CurrencyDisplayProps) => {
  const displaySymbol = currency.symbol || currency.code?.substring(0, 1) || "$";

  if (variant === "compact") {
    return (
      <div className={cn("flex items-center gap-3", className)}>
        <div 
          className="flex items-center justify-center size-8 rounded-md bg-primary/10 text-primary font-bold text-sm"
        >
          {displaySymbol}
        </div>
        <div className="flex flex-col items-start text-sm leading-tight">
          <span className="font-medium">{currency.code}</span>
          <span className="text-xs text-muted-foreground truncate max-w-35">
            {currency.description}
          </span>
        </div>
      </div>
    );
  }

  // Default variant (used in Cards)
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div
        className="flex items-center justify-center size-16 rounded-2xl shadow-inner bg-primary/10 text-primary transition-transform duration-300"
      >
        <span className="text-2xl font-bold">{displaySymbol}</span>
      </div>

      <div className="space-y-1.5">
        <h3 className="text-[13px] font-black text-muted-foreground/60 tracking-[0.15em] uppercase">
          {currency.code}
        </h3>
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold tracking-tight text-foreground line-clamp-1">
            {currency.description}
          </span>
        </div>
      </div>
    </div>
  );
};