"use client";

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
}

export const WalletSelect = ({ value, onChange, placeholder, error }: WalletSelectProps) => {
  const { data, isLoading } = useWallets();
  const wallets = data?.wallets ?? [];

  if (isLoading) {
    return <Skeleton className="h-16 w-full rounded-md" />;
  }

  return (
    <Select 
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