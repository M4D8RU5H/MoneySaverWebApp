"use client";

import { MoreHorizontal } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface BudgetActionsProps {
  onEdit?: () => void;
  onDelete?: () => void;
}

export const BudgetActions = ({ onEdit, onDelete }: BudgetActionsProps) => {
  const { t } = useTranslation("budgets");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="size-8 p-0 -mt-2 -mr-2 rounded-full hover:bg-muted/50 focus:ring-offset-0"
        >
          <MoreHorizontal className="size-5 text-muted-foreground/50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem onClick={onEdit} className="cursor-pointer font-medium">
          {t("list.actions.edit")}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={onDelete}
          className="text-destructive cursor-pointer font-bold focus:text-destructive"
        >
          {t("list.actions.delete")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};