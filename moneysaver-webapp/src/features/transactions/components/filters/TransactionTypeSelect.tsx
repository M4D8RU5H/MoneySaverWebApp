"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowDownCircle, ArrowUpCircle, CircleDot } from "lucide-react";

interface Props {
  value: string | null;
  onChange: (v: string | null) => void;
  allowAll?: boolean; 
}

export const TransactionTypeSelect = ({ value, onChange, allowAll = true }: Props) => {
  return (
    <Select
      value={value ?? "ALL"}
      onValueChange={(v) => onChange(v === "ALL" ? null : v)}
    >
      <SelectTrigger className="h-8 w-32.5 text-xs">
        <SelectValue placeholder="Typ" />
      </SelectTrigger>
      <SelectContent>
        {allowAll && (
          <SelectItem value="ALL">
            <div className="flex items-center gap-2">
              <CircleDot className="h-3.5 w-3.5 text-muted-foreground" />
              <span>Wszystkie</span>
            </div>
          </SelectItem>
        )}
        <SelectItem value="INCOME">
          <div className="flex items-center gap-2">
            <ArrowUpCircle className="h-3.5 w-3.5 text-emerald-500" />
            <span>Przychody</span>
          </div>
        </SelectItem>
        <SelectItem value="EXPENSE">
          <div className="flex items-center gap-2">
            <ArrowDownCircle className="h-3.5 w-3.5 text-rose-500" />
            <span>Wydatki</span>
          </div>
        </SelectItem>
      </SelectContent>
    </Select>
  );
};