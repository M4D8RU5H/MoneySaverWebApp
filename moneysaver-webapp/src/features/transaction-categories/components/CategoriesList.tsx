import { MoreHorizontal, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useCategories } from "../hooks/useCategories";
import { getIconByKey } from "@/features/visuals/icon-mapper";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { TransactionType } from "@/api/generated/models";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

interface CategoriesListProps {
  type: TransactionType;
}

export const CategoriesList = ({ type }: CategoriesListProps) => {
  const { t } = useTranslation("categories");
  const { data, isLoading, isError } = useCategories({ type });

  if (isLoading) return <CategoriesListSkeleton />;
  if (isError) return <div className="p-4 text-destructive font-medium">{t("list.error_loading")}</div>;

  const categories = data?.categories ?? [];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((category) => {
        const CategoryIcon = getIconByKey(category.iconKey);
        const themeColor = category.colorHex ?? "var(--primary)";

        return (
          <Card 
            key={category.categoryId}
            className="group relative border-none bg-card shadow-sm ring-1 ring-border overflow-hidden transition-all duration-300 hover:shadow-md h-[92px] flex items-center"
          >
            <div 
              className="absolute top-0 left-0 w-1 h-full z-10 transition-all duration-300 ease-in-out group-hover:w-3" 
              style={{ backgroundColor: themeColor }} 
            />
            
            <CardContent className="p-4 pl-7 relative z-20 flex items-center justify-between w-full">
              <div className="flex items-center gap-4">
                <div 
                  className="flex items-center justify-center size-15 rounded-xl shadow-inner transition-transform duration-300 group-hover:scale-110"
                  style={{ 
                    backgroundColor: `${themeColor}15`, 
                    color: themeColor 
                  }}
                >
                  <CategoryIcon className="size-8 stroke-2" />
                </div>

                <div className="space-y-0.5">
                  <h3 className="text-[15px] font-bold tracking-tight text-foreground truncate max-w-40">
                    {category.name}
                  </h3>
                  <p className="text-[11px] font-black text-muted-foreground/40 uppercase tracking-widest">
                    {t(`types.${type}`)}
                  </p>
                </div>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="size-8 p-0 rounded-full hover:bg-muted/50">
                    <MoreHorizontal className="size-4 text-muted-foreground/50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-40">
                  <DropdownMenuItem className="cursor-pointer font-medium">{t("list.actions.edit")}</DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive cursor-pointer font-bold">{t("list.actions.delete")}</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardContent>
          </Card>
        );
      })}

      {/* Przycisk dopasowany do wysokości kafelka (h-[92px]) */}
      <button className="flex items-center justify-center gap-2 p-4 h-23 rounded-xl border-2 border-dashed border-border text-muted-foreground/50 hover:border-primary/50 hover:text-primary transition-all group">
        <Plus className="size-7" />
        <span className="text-[15px] font-bold tracking-tight">{t("list.add_new")}</span>
      </button>
    </div>
  );
};

const CategoriesListSkeleton = () => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {[1, 2, 4, 8].map((i) => (
      <Card key={i} className="h-[92px] p-4 pl-7 flex items-center border-none bg-card/40">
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