import { type TransactionCategoryResponse, TransactionType } from "@/api/generated/models";
import { Card, CardContent } from "@/components/ui/card";
import { CategoryDisplay } from "./CategoryDisplay";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

interface CategoryItemProps {
  category: TransactionCategoryResponse;
  type: TransactionType;
}

export const CategoryItem = ({ category, type }: CategoryItemProps) => {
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
};