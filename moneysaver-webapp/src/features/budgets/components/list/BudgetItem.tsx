"use client";

import { type BudgetListItemResponse } from "@/api/generated/models";
import { Card, CardContent } from "@/components/ui/card";
import { BudgetDisplay } from "./BudgetDisplay";
import { BudgetActions } from "./BudgetActions";

interface BudgetItemProps {
  budget: BudgetListItemResponse;
  onEdit: () => void;
  onDelete: () => void;
  onComplete: () => void; // Dodano onComplete
  onView: () => void;
}

export const BudgetItem = ({ 
  budget, 
  onEdit, 
  onDelete, 
  onComplete, // Destrukturyzacja nowej akcji
  onView 
}: BudgetItemProps) => {
  const themeColor = budget.colorHex ?? "var(--primary)";
  
  // Logika identyfikacji statusu (zgodna z tą w szczegółach)
  const isCompleted = budget.status?.toString() === "2" || budget.status === "Completed";

  return (
    <Card 
      onClick={onView}
      className="group relative cursor-pointer border bg-card shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
    >
      <div
        className="absolute top-0 left-0 w-1.5 h-full z-10 transition-all duration-300 ease-in-out group-hover:w-3"
        style={{ backgroundColor: themeColor }}
      />

      <div 
        className="absolute top-2 right-2 z-30 transition-opacity duration-200 opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
        onClick={(e) => e.stopPropagation()} 
      >
         <BudgetActions 
            onEdit={onEdit} 
            onDelete={onDelete} 
            onComplete={onComplete} // Przekazanie akcji
            isCompleted={isCompleted} // Przekazanie statusu
         />
      </div>

      <CardContent className="p-6 pl-9 relative z-20">
        <BudgetDisplay budget={budget} variant="default" />
      </CardContent>
    </Card>
  );
};