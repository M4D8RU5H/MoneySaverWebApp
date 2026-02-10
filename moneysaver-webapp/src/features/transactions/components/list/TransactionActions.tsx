// src/features/transactions/components/TransactionActions.tsx
import { useState } from "react";
import { MoreHorizontal, Edit, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface TransactionActionsProps {
  onEdit?: () => void;
  onDelete?: () => void;
}

export const TransactionActions = ({ onEdit, onDelete }: TransactionActionsProps) => {
  const { t } = useTranslation("transactions");
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAlertOpen(true);
  };

  const handleConfirmDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete?.();
    setIsAlertOpen(false);
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 rounded-full hover:bg-muted/50 data-[state=open]:bg-muted"
          >
            <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuItem 
            onClick={(e) => { e.stopPropagation(); onEdit?.(); }} 
            className="cursor-pointer gap-2"
          >
             <Edit className="h-4 w-4 text-muted-foreground/70" />
             {t("list.actions.edit", "Edytuj")}
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={handleDeleteClick}
            className="text-destructive focus:text-destructive cursor-pointer gap-2 font-medium"
          >
             <Trash2 className="h-4 w-4" />
             {t("list.actions.delete", "Usuń")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("list.actions.delete_confirm.title", "Czy na pewno chcesz usunąć tę transakcję?")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("list.actions.delete_confirm.description", "Tej operacji nie można cofnąć.")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={(e) => e.stopPropagation()}>
              {t("list.actions.delete_confirm.cancel", "Anuluj")}
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleConfirmDelete} 
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {t("list.actions.delete_confirm.confirm", "Usuń")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};