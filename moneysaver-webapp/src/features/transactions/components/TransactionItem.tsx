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
}

export const TransactionItem = ({ 
  data, 
  onEdit, 
  onDelete, 
  className,
  isSelected,
  onToggleSelection
}: TransactionItemProps) => {
  return (
    <div 
      className={cn(
        "group flex items-center justify-between p-3 bg-card border rounded-xl transition-all duration-200",
        isSelected ? "bg-primary/5 border-primary/30" : "hover:bg-accent/30 hover:border-accent",
        className
      )}
    >
      {/* 1. Checkbox */}
      {onToggleSelection && (
        <div className="mr-3 shrink-0 flex items-center justify-center">
          <Checkbox 
            checked={isSelected}
            onCheckedChange={() => onToggleSelection()}
            onClick={(e) => e.stopPropagation()}
            className="size-5 border-muted-foreground/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
          />
        </div>
      )}

      {/* 2. DATA */}
      <div className="flex-1 min-w-0 mr-2 cursor-default">
         <TransactionDisplay data={data} />
      </div>

      {/* 3. ACTIONS */}
      <div className="shrink-0">
         <TransactionActions onEdit={onEdit} onDelete={onDelete} />
      </div>
    </div>
  );
};