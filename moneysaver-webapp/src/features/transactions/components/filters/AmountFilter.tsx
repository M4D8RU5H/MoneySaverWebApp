// features/transactions/components/filters/AmountFilter.tsx
"use client";

import { Input } from "@/components/ui/input";
import { Banknote } from "lucide-react";
import { useEffect, useState } from "react";

interface Props {
  minAmount: number | null;
  maxAmount: number | null;
  onChange: (min: number | null, max: number | null) => void;
}

export const AmountFilter = ({ minAmount, maxAmount, onChange }: Props) => {
  const [min, setMin] = useState<string>(minAmount?.toString() ?? "");
  const [max, setMax] = useState<string>(maxAmount?.toString() ?? "");

  useEffect(() => {
    setMin(minAmount?.toString() ?? "");
    setMax(maxAmount?.toString() ?? "");
  }, [minAmount, maxAmount]);

  useEffect(() => {
    const handler = setTimeout(() => {
      const minVal = min === "" ? null : parseFloat(parseFloat(min).toFixed(2));
      const maxVal = max === "" ? null : parseFloat(parseFloat(max).toFixed(2));
      
      if (minVal !== minAmount || maxVal !== maxAmount) {
        onChange(minVal, maxVal);
      }
    }, 500);

    return () => clearTimeout(handler);
  }, [min, max]);

  const handleInputChange = (value: string, setter: (v: string) => void) => {
    // Regex: pozwala na cyfry oraz kropkę z max 2 cyframi po niej
    if (value === "" || /^\d*\.?\d{0,2}$/.test(value)) {
      setter(value);
    }
  };

  return (
    <div className="flex items-center bg-background border rounded-md px-2 gap-1 shadow-sm focus-within:ring-1 focus-within:ring-ring">
      <Banknote className="h-3.5 w-3.5 text-muted-foreground" />
      <Input
        placeholder="Min"
        type="number"
        step="0.01" // Sugestia dla przeglądarki
        value={min}
        onChange={(e) => handleInputChange(e.target.value, setMin)}
        className="h-8 w-16 border-none bg-transparent p-1 text-xs focus-visible:ring-0 shadow-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />
      <span className="text-muted-foreground text-[10px]">-</span>
      <Input
        placeholder="Max"
        type="number"
        step="0.01"
        value={max}
        onChange={(e) => handleInputChange(e.target.value, setMax)}
        className="h-8 w-16 border-none bg-transparent p-1 text-xs focus-visible:ring-0 shadow-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />
    </div>
  );
};