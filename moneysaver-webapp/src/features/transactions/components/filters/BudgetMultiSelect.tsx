// src/features/transactions/components/filters/BudgetMultiSelect.tsx
"use client";

import { useBudgets } from "@/features/budgets/hooks/useBudgets";
import { MultiSelect } from "@/components/ui/multi-select";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "react-i18next";

interface Props {
  value: string[];
  onChange: (value: string[]) => void;
}

export const BudgetMultiSelect = ({ value, onChange }: Props) => {
  const { t } = useTranslation("common");
  
  /* Fetch budget data from generated API hooks */
  const { data, isLoading } = useBudgets();

  if (isLoading) {
    return <Skeleton className="h-10 w-45" />;
  }

  /* Transform API items into select options */
  const options = data?.budgets?.map((budget) => ({
    label: budget.name ?? "",
    value: budget.budgetId ?? "",
  })) ?? [];

  return (
    <MultiSelect
      placeholder={t("filters.select_budgets")}
      options={options}
      value={value}
      onValueChange={onChange}
      maxCount={1}
      className="min-w-45"
    />
  );
};