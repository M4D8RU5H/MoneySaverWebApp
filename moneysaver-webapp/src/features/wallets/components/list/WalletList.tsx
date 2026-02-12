"use client";

import { useTranslation } from "react-i18next";
import { WalletItem } from "./WalletItem";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import type { WalletListItemResponse } from "@/api/generated/models";

interface WalletListProps {
  wallets: WalletListItemResponse[];
  isLoading: boolean;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void; // Dodany prop dla nawigacji do szczegółów
}

export const WalletList = ({ 
  wallets, 
  isLoading, 
  onEdit, 
  onDelete, 
  onView 
}: WalletListProps) => {
  const { t } = useTranslation("wallets");

  if (isLoading) return <WalletsListSkeleton />;

  if (wallets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center border rounded-lg border-dashed text-muted-foreground h-48">
        <p>{t("list.empty", "Brak portfeli. Dodaj pierwszy portfel!")}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {wallets.map((wallet) => (
        <WalletItem 
          key={wallet.walletId} 
          wallet={wallet} 
          // Przekazujemy funkcję onView, którą WalletItem powinien 
          // wywołać np. przy kliknięciu w kontener karty
          onView={() => onView(wallet.walletId!)}
          onEdit={() => onEdit(wallet.walletId!)}
          onDelete={() => onDelete(wallet.walletId!)}
        />
      ))}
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