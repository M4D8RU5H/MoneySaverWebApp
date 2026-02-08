"use client";

import { useMemo } from "react";
import { MultiSelect } from "@/components/ui/multi-select";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "react-i18next";
import { useCategories } from "@/features/categories/hooks/useCategories";
import { TransactionType } from "@/api/generated/models";

interface Props {
  value: string[];
  onChange: (value: string[]) => void;
  transactionType?: TransactionType;
}

export const CategoryMultiSelect = ({ value, onChange, transactionType }: Props) => {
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

  if (isLoading) {
    // ZMIANA: h-9 i responsywność
    return <Skeleton className="h-9 w-full sm:w-[200px]" />;
  }

  return (
    <MultiSelect
      placeholder={t("filters.select_categories")}
      options={options}
      value={value}
      onValueChange={onChange}
      maxCount={1}
      allSelectedLabel={t("transaction_types.all")}
      // ZMIANA: Pełna szerokość na mobile, 200px na desktopie
      className="w-full sm:w-[200px]"
      defaultToAll={true}
    />
  );
};