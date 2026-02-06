"use client";

import { useMemo } from "react";
import { useBudgets } from "@/features/budgets/hooks/useBudgets";
import { MultiSelect } from "@/components/ui/multi-select";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "react-i18next";

interface Props {
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean; // Nowy opcjonalny prop
}

export const BudgetMultiSelect = ({ value, onChange, disabled }: Props) => {
  const { t } = useTranslation("common");
  const { data, isLoading } = useBudgets();

  const options = useMemo(() => 
    data?.budgets?.map((budget) => ({
      label: budget.name ?? t("labels.unknown"),
      value: budget.budgetId ?? "",
    })) ?? [],
  [data, t]);

  if (isLoading) {
    return <Skeleton className="h-10 w-45" />;
  }

  return (
    <MultiSelect
      placeholder={t("filters.select_budgets")}
      options={options}
      value={value}
      onValueChange={onChange}
      maxCount={1}
      allSelectedLabel={t("transaction_types.all")}
      className="min-w-45"
      disabled={disabled} // Przekazanie do bazowego komponentu
    />
  );
};