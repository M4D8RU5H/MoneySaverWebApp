"use client";

import * as React from "react";
import { useCategories } from "../../hooks/api/useCategories";
import { CategoryDisplay } from "./CategoryDisplay";
import { TransactionType } from "@/api/generated/models";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

interface CategorySelectProps {
  type: TransactionType;
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: boolean;
  autoSelect?: boolean; // Prop blokujący nadpisywanie w trybie edycji
}

export const CategorySelect = ({
  type,
  value,
  onChange,
  placeholder,
  error,
  autoSelect = true,
}: CategorySelectProps) => {
  const { data, isLoading } = useCategories({ type });
  const categories = data?.categories ?? [];

  React.useEffect(() => {
    if (!autoSelect) return; // W trybie edycji komponent jest głuchy na auto-wybór

    if (!isLoading && categories.length > 0) {
      const stringValue = value ? String(value) : undefined;
      const isValid = categories.some((c) => String(c.categoryId) === stringValue);

      if (!stringValue || !isValid) {
        onChange(String(categories[0].categoryId));
      }
    }
  }, [isLoading, categories, value, onChange, autoSelect]);

  if (isLoading) {
    return <Skeleton className="h-16 w-full rounded-xl" />;
  }

  return (
    <Select 
      // TO JEST TEN BRAKUJĄCY KLUCZ: Wymusza odświeżenie wizualne Radixa, gdy wpadnie ID z bazy!
      key={`${type}-${value}-${categories.length}`} 
      value={value ? String(value) : undefined} 
      onValueChange={onChange}
    >
      <SelectTrigger
        className={cn(
          "h-16 rounded-xl transition-colors",
          error && "border-destructive ring-destructive"
        )}
      >
        <SelectValue placeholder={placeholder || "Wybierz kategorię"} />
      </SelectTrigger>
      
      <SelectContent className="max-h-87.5 overflow-y-auto bg-popover/95 backdrop-blur-sm">
        {categories.map((category) => (
          <SelectItem 
            key={category.categoryId} 
            value={String(category.categoryId)}
            className="h-12 focus:bg-accent cursor-pointer"
          >
            <CategoryDisplay category={category} variant="compact" />
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};