"use client";

import { useMemo } from "react";
import { MultiSelect } from "@/components/ui/multi-select";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "react-i18next";
import { useCategories } from "@/features/categories/hooks/api/useCategories";
import { TransactionType } from "@/api/generated/models";
import { cn } from "@/lib/utils";

interface Props {
  value: string[];
  onChange: (value: string[]) => void;
  transactionType?: TransactionType;
  className?: string;
  defaultToAll?: boolean;
  maxCount?: number;
  placeholder?: string;
}

export const CategoryMultiSelect = ({ 
  value, 
  onChange, 
  transactionType,
  className,
  defaultToAll = false,
  maxCount = 3,
  placeholder
}: Props) => {
  const { t } = useTranslation("common");
  const { data, isLoading } = useCategories();

  const options = useMemo(() => {
    const allCategories = data?.categories ?? [];
    
    const filtered = transactionType 
      ? allCategories.filter((cat) => 
          String(cat.type).toLowerCase() === String(transactionType).toLowerCase()
        )
      : allCategories;

    return filtered.map((category) => ({
      label: category.name ?? t("labels.unknown"),
      value: category.categoryId ?? "",
    }));
  }, [data, t, transactionType]);

  const filteredValue = useMemo(() => {
    const safeValue = value || [];
    
    if (!transactionType) return safeValue;

    const optionIds = new Set(options.map(o => o.value));
    return safeValue.filter(id => optionIds.has(id));
  }, [value, options, transactionType]);

  if (isLoading) {
    return <Skeleton className={cn("h-10 w-full", className)} />;
  }

  return (
    <MultiSelect
      placeholder={placeholder ?? t("filters.select_categories")}
      options={options}
      value={filteredValue}
      onValueChange={onChange}
      maxCount={maxCount}
      allSelectedLabel={t("transaction_types.all")}
      className={cn("w-full", className)}
      defaultToAll={defaultToAll}
    />
  );
};