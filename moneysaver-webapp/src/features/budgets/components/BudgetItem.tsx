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

  const handleEdit = () => console.log("Edit budget", budget.budgetId);
  const handleDelete = () => console.log("Delete budget", budget.budgetId);

  return (
    <Card className="group relative border bg-card shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div
        className="absolute top-0 left-0 w-1 h-full z-10 transition-all duration-300 ease-in-out group-hover:w-3"
        style={{ backgroundColor: themeColor }}
      />

      <CardContent className="p-5 pl-7 relative z-20">
        <div className="grid grid-cols-[1fr_auto] gap-4">
          <BudgetDisplay budget={budget} variant="default" />
          <div className="-mt-1 -mr-1">
             <BudgetActions onEdit={handleEdit} onDelete={handleDelete} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};