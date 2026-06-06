"use client";

import { type TransactionCategoryResponse, TransactionType } from "@/api/generated/models";
import { Card, CardContent } from "@/components/ui/card";
import { CategoryDisplay } from "./CategoryDisplay";
import { CategoryActions } from "./CategoryActions";
import { useTranslation } from "react-i18next";

interface CategoryItemProps {
  category: TransactionCategoryResponse;
  type: TransactionType;
  onEdit: () => void;
  onDelete: () => void;
}

export const CategoryItem = ({ category, type, onEdit, onDelete }: CategoryItemProps) => {
  const { t } = useTranslation("categories");
  const themeColor = category.colorHex ?? "var(--primary)";

  return (
    <Card className="group relative border-none bg-card shadow-sm ring-1 ring-border overflow-hidden transition-all duration-300 hover:shadow-md h-23 flex items-center">
      <div 
        className="absolute top-0 left-0 w-1 h-full z-10 transition-all duration-300 ease-in-out group-hover:w-3" 
        style={{ backgroundColor: themeColor }} 
      />
      
      <CardContent className="p-4 pl-7 relative z-20 flex items-center justify-between w-full">
        <CategoryDisplay 
          category={category} 
          typeLabel={t(`types.${type}`)} 
        />

        <CategoryActions onEdit={onEdit} onDelete={onDelete} />
      </CardContent>
    </Card>
  );
};