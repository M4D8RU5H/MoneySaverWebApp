"use client";

import { useState } from "react";
import { MoreHorizontal, Edit, Trash2, CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { CompleteBudgetDialog } from "../dialogs/CompleteBudgetDialog";
import { DeleteBudgetDialog } from "../dialogs/DeleteBudgetDialog";

interface BudgetActionsProps {
  onEdit: () => void;
  onDelete: () => void;
  onComplete: () => void;
  isCompleted?: boolean;
  budgetName?: string;
}

export const BudgetActions = ({ onEdit, onDelete, onComplete, isCompleted, budgetName }: BudgetActionsProps) => {
  const { t } = useTranslation("budgets");
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  const [isCompleteAlertOpen, setIsCompleteAlertOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="size-8 p-0 -mt-2 -mr-2 rounded-full hover:bg-muted/50 focus:ring-offset-0 data-[state=open]:bg-muted"
          >
            <MoreHorizontal className="size-5 text-muted-foreground/50" />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          {!isCompleted && (
            <>
              <DropdownMenuItem 
                onClick={(e) => { e.stopPropagation(); onEdit(); }} 
                className="cursor-pointer font-medium gap-2"
              >
                <Edit className="size-4 text-muted-foreground/70" />
                {t("list.actions.edit")}
              </DropdownMenuItem>

              <DropdownMenuItem 
                onClick={(e) => { e.stopPropagation(); setIsCompleteAlertOpen(true); }}
                className="cursor-pointer font-medium gap-2"
              >
                <CheckCircle2 className="size-4" />
                {t("list.actions.complete")}
              </DropdownMenuItem>

              <DropdownMenuSeparator />
            </>
          )}

          <DropdownMenuItem
            onClick={(e) => { e.stopPropagation(); setIsDeleteAlertOpen(true); }}
            className="text-destructive focus:text-destructive cursor-pointer font-bold gap-2"
          >
            <Trash2 className="size-4" />
            {t("list.actions.delete")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DeleteBudgetDialog 
        open={isDeleteAlertOpen} 
        onOpenChange={setIsDeleteAlertOpen} 
        onConfirm={onDelete} 
        budgetName={budgetName}
      />

      <CompleteBudgetDialog 
        open={isCompleteAlertOpen} 
        onOpenChange={setIsCompleteAlertOpen} 
        onConfirm={onComplete} 
      />
    </>
  );
};