import { MoreHorizontal } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface WalletActionsProps {
  onEdit?: () => void;
  onDelete?: () => void;
}

export const WalletActions = ({ onEdit, onDelete }: WalletActionsProps) => {
  const { t } = useTranslation("wallets");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="size-10 p-0 -mt-2 -mr-2 rounded-full hover:bg-muted/50"
        >
          <MoreHorizontal className="size-6 text-muted-foreground/50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem onClick={onEdit} className="cursor-pointer font-medium">
          {t("list.actions.edit")}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={onDelete}
          className="text-destructive cursor-pointer font-bold"
        >
          {t("list.actions.delete")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};