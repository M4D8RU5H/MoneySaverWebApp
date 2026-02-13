import { type TransactionListItemResponse } from "@/api/generated/models";
import { TransactionDisplay } from "./TransactionDisplay";
import { TransactionActions } from "./TransactionActions";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";

interface TransactionItemProps {
  data: TransactionListItemResponse;
  onEdit?: () => void;
  onDelete?: () => void;
  className?: string;
  onToggleSelection?: () => void; 
  isSelected?: boolean;
  readOnly?: boolean; // 1. Nowy prop
}

export const TransactionItem = ({ 
  data, 
  onEdit, 
  onDelete, 
  className,
  isSelected,
  onToggleSelection,
  readOnly
}: TransactionItemProps) => {
  return (
    <div 
      className={cn(
        "group flex items-center justify-between p-3 bg-card border rounded-xl transition-all duration-200",
        // 2. Warunkowe style:
        // - Jeśli zaznaczony: styl aktywny
        // - Jeśli readOnly: brak efektów hover, kursor domyślny, lekka przezroczystość
        // - Jeśli standardowy (aktywny): efekty hover
        isSelected 
          ? "bg-primary/5 border-primary/30" 
          : readOnly 
            ? "opacity-90 cursor-default" 
            : "hover:bg-accent/30 hover:border-accent",
        className
      )}
    >
      {/* 3. Checkbox - widoczny tylko jeśli NIE jest readOnly i przekazano handler */}
      {!readOnly && onToggleSelection && (
        <div className="mr-3 shrink-0 flex items-center justify-center">
          <Checkbox 
            checked={isSelected}
            onCheckedChange={() => onToggleSelection()}
            onClick={(e) => e.stopPropagation()}
            className="size-5 border-muted-foreground/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
          />
        </div>
      )}

      {/* 4. DATA - Wyświetlanie informacji */}
      <div className="flex-1 min-w-0 mr-2">
         <TransactionDisplay data={data} />
      </div>

      {/* 5. ACTIONS - Ukryte całkowicie w trybie readOnly */}
      {!readOnly && (
        <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
           <TransactionActions onEdit={onEdit} onDelete={onDelete} />
        </div>
      )}
    </div>
  );
};