import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useCategories } from "../hooks/useCategories";
import { TransactionType } from "@/api/generated/models";
import { CategoryItem } from "./CategoryItem";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

interface CategoryListProps {
  type: TransactionType;
}

export const CategoryList = ({ type }: CategoryListProps) => {
  const { t } = useTranslation("categories");
  const { data, isLoading, isError } = useCategories({ type });

  if (isLoading) return <CategoriesListSkeleton />;
  if (isError) return <div className="p-4 text-destructive font-medium">{t("list.error_loading")}</div>;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {data?.categories?.map((category) => (
        <CategoryItem key={category.categoryId} category={category} type={type} />
      ))}

      <button className="flex items-center justify-center gap-2 p-4 h-23 rounded-xl border-2 border-dashed border-border text-muted-foreground/50 hover:border-primary/50 hover:text-primary transition-all group">
        <Plus className="size-7" />
        <span className="text-[15px] font-bold tracking-tight">{t("list.add_new")}</span>
      </button>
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