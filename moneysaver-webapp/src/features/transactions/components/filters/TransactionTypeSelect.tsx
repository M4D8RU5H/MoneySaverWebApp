"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowDownCircle, ArrowUpCircle, CircleDot } from "lucide-react";
import { TransactionType } from "@/api/generated/models";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

interface Props {
  value: string | null;
  onChange: (v: string | null) => void;
  allowAll?: boolean; 
}

export const TransactionTypeSelect = ({ value, onChange, allowAll = true }: Props) => {
  const { t } = useTranslation("common");

  return (
    <Select
      value={value ?? "ALL"}
      onValueChange={(v) => onChange(v === "ALL" ? null : v)}
    >
      <SelectTrigger 
        className={cn(
          "h-9 w-full sm:w-[130px] text-xs px-3",
          // Ustawiamy strzałkę zawsze po prawej
          "justify-between", 
          // Stylujemy wewnętrzny span tekstu:
          // Mobile: flex-1 (zajmuje miejsce) i text-center (środek)
          // Desktop: text-left (do lewej)
          "[&>span]:flex-1 [&>span]:text-center sm:[&>span]:text-left"
        )}
      >
        <SelectValue placeholder={t("transaction_types.label")} />
      </SelectTrigger>
      
      <SelectContent>
        {allowAll && (
          <SelectItem value="ALL">
            <div className="flex items-center gap-2">
              <CircleDot className="h-3.5 w-3.5 text-muted-foreground" />
              <span>{t("transaction_types.all")}</span>
            </div>
          </SelectItem>
        )}
        
        <SelectItem value={TransactionType.Income}>
          <div className="flex items-center gap-2">
            <ArrowUpCircle className="h-3.5 w-3.5 text-emerald-500" />
            <span>{t("transaction_types.income")}</span>
          </div>
        </SelectItem>

        <SelectItem value={TransactionType.Expense}>
          <div className="flex items-center gap-2">
            <ArrowDownCircle className="h-3.5 w-3.5 text-rose-500" />
            <span>{t("transaction_types.expense")}</span>
          </div>
        </SelectItem>
      </SelectContent>
    </Select>
  );
};