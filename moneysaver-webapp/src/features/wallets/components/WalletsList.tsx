import { Wallet, Plus, MoreHorizontal } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useWallets } from "../hooks/useWallets";
import { formatCurrency } from "@/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

export const WalletsList = () => {
  const { t } = useTranslation("wallets");
  const { data, isLoading, isError } = useWallets();

  if (isLoading) return <WalletsListSkeleton />;

  if (isError) {
    return (
      <div className="p-4 text-center text-destructive bg-destructive/10 rounded-lg">
        {t("list.error_loading")}
      </div>
    );
  }

  const wallets = data?.wallets ?? [];

  return (
    <div className="space-y-4">
      {wallets.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-10 text-muted-foreground">
            <Wallet className="h-10 w-10 mb-2 opacity-20" />
            <p>{t("list.empty_state")}</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {wallets.map((wallet) => (
            <Card key={wallet.walletId} className="relative overflow-hidden transition-all hover:shadow-md">
              <div 
                className="absolute top-0 left-0 w-1 h-full" 
                style={{ backgroundColor: wallet.colorHex ?? "var(--primary)" }} 
              />
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 ml-1">
                <CardTitle className="text-sm font-medium truncate pr-4">
                  {wallet.name}
                </CardTitle>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>{t("list.actions.edit")}</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      {t("list.actions.delete")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardHeader>
              <CardContent className="ml-1">
                <div className="text-2xl font-bold">
                  {formatCurrency(wallet.currentBalance ?? 0, wallet.currency)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {wallet.currency?.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

const WalletsListSkeleton = () => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {[1, 2, 3].map((i) => (
      <Card key={i} className="h-32">
        <CardHeader className="pb-2">
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-8 w-3/4 mb-2" />
          <Skeleton className="h-3 w-1/4" />
        </CardContent>
      </Card>
    ))}
  </div>
);