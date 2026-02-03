import { type TransactionCategoryResponse } from "@/api/generated/models";
import { getIconByKey } from "@/features/visuals/utils/icon-mapper";
import { cn } from "@/lib/utils";

interface CategoryDisplayProps {
  category: TransactionCategoryResponse;
  variant?: "default" | "compact";
  className?: string;
  typeLabel?: string; // Przekazujemy sformatowany label z i18n
}

export const CategoryDisplay = ({ category, variant = "default", className, typeLabel }: CategoryDisplayProps) => {
  const CategoryIcon = getIconByKey(category.iconKey);
  const themeColor = category.colorHex ?? "var(--primary)";

  if (variant === "compact") {
    return (
      <div className={cn("flex items-center gap-3", className)}>
        <div 
          className="flex items-center justify-center size-8 rounded-lg"
          style={{ backgroundColor: `${themeColor}15`, color: themeColor }}
        >
          <CategoryIcon className="size-5 stroke-2" />
        </div>
        <span className="font-medium text-sm">{category.name}</span>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <div 
        className="flex items-center justify-center size-15 rounded-xl shadow-inner transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: `${themeColor}15`, color: themeColor }}
      >
        <CategoryIcon className="size-8 stroke-2" />
      </div>

      <div className="space-y-0.5">
        <h3 className="text-[15px] font-bold tracking-tight text-foreground truncate max-w-40">
          {category.name}
        </h3>
        {typeLabel && (
          <p className="text-[11px] font-black text-muted-foreground/40 uppercase tracking-widest">
            {typeLabel}
          </p>
        )}
      </div>
    </div>
  );
};