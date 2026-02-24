"use client";

import * as React from "react";
import { useWallets } from "../../hooks/api/useWallets";
import { WalletDisplay } from "./WalletDisplay";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface WalletSelectProps {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: boolean;
  autoSelect?: boolean; // <--- 1. DODANY PROP
}

export const WalletSelect = ({ value, onChange, placeholder, error, autoSelect = true }: WalletSelectProps) => {
  const { data, isLoading } = useWallets();
  const wallets = data?.wallets ?? [];

  React.useEffect(() => {
    // 2. BLOKADA DLA EDYCJI
    if (!autoSelect) return;

    if (!isLoading && wallets.length > 0) {
      const stringValue = value ? String(value) : undefined;
      const isValid = wallets.some((w) => String(w.walletId) === stringValue);

      if (!stringValue || !isValid) {
        onChange(String(wallets[0].walletId));
      }
    }
  }, [isLoading, wallets, value, onChange, autoSelect]);

  if (isLoading) {
    return <Skeleton className="h-16 w-full rounded-md" />;
  }

  return (
    <Select 
      key={wallets.length ? "loaded" : "loading"} 
      value={value ? String(value) : undefined} 
      onValueChange={onChange}
    >
      <SelectTrigger className={cn("h-16", error && "border-destructive ring-destructive")}>
        <SelectValue placeholder={placeholder || "Wybierz portfel"} />
      </SelectTrigger>
      <SelectContent className="max-h-75 overflow-y-auto overflow-x-hidden">
        {wallets.map((wallet) => (
          <SelectItem 
            key={wallet.walletId} 
            value={String(wallet.walletId)}
            className="h-12 cursor-pointer focus:bg-accent"
          >
            <WalletDisplay wallet={wallet} variant="compact" />
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};