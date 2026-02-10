import { useTranslation } from "react-i18next";
import { useWallets } from "../../hooks/api/useWallets";
import { WalletItem } from "./WalletItem";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export const WalletList = () => {
  const { t } = useTranslation("wallets");
  const { data, isLoading, isError } = useWallets();

  if (isLoading) return <WalletsListSkeleton />;
  if (isError) return <div className="p-4 text-destructive">{t("list.error_loading")}</div>;

  const wallets = data?.wallets ?? [];

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {wallets.map((wallet) => (
        <WalletItem key={wallet.walletId} wallet={wallet} />
      ))}
    </div>
  );
};

// Co-located Skeleton component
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