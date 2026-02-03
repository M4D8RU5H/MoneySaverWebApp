import { Wallet, MoreHorizontal } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useWallets } from "../hooks/useWallets";
import { formatCurrency } from "@/utils";
import { getIconByKey } from "@/features/visuals/utils/icon-mapper";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

export const WalletList = () => {
  const { t } = useTranslation("wallets");
  const { data, isLoading, isError } = useWallets();

  if (isLoading) return <WalletsListSkeleton />;
  if (isError) return <div className="p-4 text-destructive">{t("list.error_loading")}</div>;

  const wallets = data?.wallets ?? [];

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {wallets.map((wallet) => {
        const WalletIcon = getIconByKey(wallet.iconKey ?? ""); 
        const themeColor = wallet.colorHex ?? "var(--primary)";
        
        return (
          <Card 
            key={wallet.walletId} 
            className="group relative border-none bg-card shadow-md ring-1 ring-border overflow-hidden transition-all duration-300 hover:shadow-xl"
          >
            <div 
              className="absolute top-0 left-0 w-1.5 h-full z-10 transition-all duration-300 ease-in-out group-hover:w-4 opacity-90 group-hover:opacity-100" 
              style={{ 
                backgroundColor: themeColor,
                boxShadow: `2px 0 15px ${themeColor}30` 
              }} 
            />
            
            <CardContent className="p-6 pl-10 relative z-20">
              <div className="flex justify-between items-start">
                <div className="flex flex-col gap-6">
                  <div 
                    className="flex items-center justify-center size-16 rounded-2xl shadow-inner transition-transform duration-300"
                    style={{ 
                      backgroundColor: `${themeColor}20`, 
                      color: themeColor 
                    }}
                  >
                    <WalletIcon className="size-10 stroke-[1.5]" />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-[13px] font-black text-muted-foreground/60 tracking-[0.15em] uppercase">
                      {wallet.name}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold tracking-tight text-foreground">
                        {formatCurrency(wallet.currentBalance ?? 0, wallet.currency)}
                      </span>
                      <span className="text-[12px] font-black text-muted-foreground/30 uppercase">
                        {wallet.currency?.code}
                      </span>
                    </div>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="size-10 p-0 -mt-2 -mr-2 rounded-full hover:bg-muted/50">
                      <MoreHorizontal className="size-6 text-muted-foreground/50" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-44">
                    <DropdownMenuItem className="cursor-pointer font-medium">{t("list.actions.edit")}</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive cursor-pointer font-bold">{t("list.actions.delete")}</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

const WalletsListSkeleton = () => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {[1, 2, 3].map((i) => (
      <Card key={i} className="h-48 p-6 pl-10">
        <div className="space-y-6">
          <Skeleton className="size-16 rounded-2xl" />
          <div className="space-y-3">
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-8 w-44" />
          </div>
        </div>
      </Card>
    ))}
  </div>
);