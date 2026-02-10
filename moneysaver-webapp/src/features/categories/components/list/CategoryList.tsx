"use client";

import { useTranslation } from "react-i18next";
import { TransactionType, type TransactionCategoryResponse } from "@/api/generated/models";
import { CategoryItem } from "./CategoryItem";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

interface CategoryListProps {
  categories: TransactionCategoryResponse[];
  type: TransactionType;
  isLoading: boolean;
  isError: boolean;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export const CategoryList = ({ 
  categories, 
  type, 
  isLoading, 
  isError, 
  onEdit, 
  onDelete 
}: CategoryListProps) => {
  const { t } = useTranslation("categories");

  if (isLoading) return <CategoriesListSkeleton />;
  if (isError) return <div className="p-4 text-destructive font-medium">{t("list.error_loading")}</div>;
  
  if (categories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center border rounded-lg border-dashed text-muted-foreground h-48 col-span-full">
        <p>{t("list.empty", "Brak kategorii. Dodaj pierwszą kategorię!")}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((category) => (
        <CategoryItem 
          key={category.categoryId} 
          category={category} 
          type={type} 
          onEdit={() => onEdit(category.categoryId!)}
          onDelete={() => onDelete(category.categoryId!)}
        />
      ))}
    </div>
  );
};

const CategoriesListSkeleton = () => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {[1, 2, 3, 4].map((i) => (
      <Card key={i} className="h-23 p-4 pl-7 flex items-center border-none bg-card/40">
        <div className="flex items-center gap-4 w-full">
          <Skeleton className="size-15 rounded-xl shrink-0" />
          <div className="space-y-2 w-full">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-12" />
          </div>
        </div>
      </Card>
    ))}
  </div>
);