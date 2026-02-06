"use client";

import { useEffect, useMemo } from "react";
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

  /* 1. Generujemy opcje na podstawie wybranego typu */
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

  /* 2. Automatyczne zaznaczanie wszystkich dostępnych opcji */
  useEffect(() => {
    // Jeśli dane są załadowane i mamy dostępne opcje
    if (!isLoading && options.length > 0) {
      const allValues = options.map(o => o.value);
      
      // Sprawdzamy, czy obecna długość zaznaczenia różni się od dostępnych opcji
      // To zapobiega zapętleniu, ale wymusza zaznaczenie przy każdej zmianie filtrów (typu)
      if (value.length !== allValues.length) {
        onChange(allValues);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options, isLoading, onChange]); 
  // Reagujemy na zmianę 'options', co dzieje się przy zmianie 'transactionType'

  if (isLoading) {
    return <Skeleton className="h-10 w-50" />;
  }

  return (
    <MultiSelect
      placeholder={t("filters.select_categories")}
      options={options}
      value={value}
      onValueChange={onChange}
      maxCount={1}
      allSelectedLabel={t("transaction_types.all")}
      className="min-w-50"
    />
  );
};  