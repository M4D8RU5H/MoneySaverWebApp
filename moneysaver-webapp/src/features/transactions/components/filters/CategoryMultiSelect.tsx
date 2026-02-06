"use client";

import { MultiSelect } from "@/components/ui/multi-select";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "react-i18next";
import { useCategories } from "@/features/categories/hooks/useCategories";
interface Props {
  value: string[];
  onChange: (value: string[]) => void;
}

export const CategoryMultiSelect = ({ value, onChange }: Props) => {
  const { t } = useTranslation("common");
  
  /* Use custom categories hook */
  const { data, isLoading } = useCategories();

  if (isLoading) {
    return <Skeleton className="h-10 w-50" />;
  }

  /* Map and ensure non-nullable strings for MultiSelect options */
  const options = data?.categories?.map((category) => ({
    label: category.name ?? "Unknown",
    value: category.categoryId ?? "",
  })) ?? [];

  return (
    <MultiSelect
      placeholder={t("filters.select_categories")}
      options={options}
      value={value}
      onValueChange={onChange}
      maxCount={2}
      className="min-w-50"
    />
  );
};