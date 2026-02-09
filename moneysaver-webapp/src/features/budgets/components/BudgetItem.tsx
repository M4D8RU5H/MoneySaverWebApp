"use client";

import { type BudgetListItemResponse } from "@/api/generated/models";
import { Card, CardContent } from "@/components/ui/card";
import { BudgetDisplay } from "./BudgetDisplay";
import { BudgetActions } from "./BudgetActions";

interface BudgetItemProps {
  budget: BudgetListItemResponse;
}

export const BudgetItem = ({ budget }: BudgetItemProps) => {
  const themeColor = budget.colorHex ?? "var(--primary)";

  return (
    <Card className="group relative border bg-card shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
      <div
        className="absolute top-0 left-0 w-1.5 h-full z-10 transition-all duration-300 ease-in-out group-hover:w-3"
        style={{ backgroundColor: themeColor }}
      />

      <div className="absolute top-2 right-2 z-30 transition-opacity duration-200 opacity-100 lg:opacity-0 lg:group-hover:opacity-100">
         <BudgetActions 
            onEdit={() => console.log("edit")} 
            onDelete={() => console.log("delete")} 
         />
      </div>

      <CardContent className="p-6 pl-9 relative z-20">
        <BudgetDisplay budget={budget} variant="default" />
      </CardContent>
    </Card>
  );
};