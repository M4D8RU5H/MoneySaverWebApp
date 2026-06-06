"use client";

import { useMemo } from "react";
import { useWallets } from "@/features/wallets/hooks/api/useWallets";
import { MultiSelect } from "@/components/ui/multi-select";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

interface Props {
  value: string[];
  onChange: (value: string[]) => void;
  className?: string;
  defaultToAll?: boolean;
  maxCount?: number;
  placeholder?: string;
}

export const WalletMultiSelect = ({ 
  value, 
  onChange, 
  className,
  defaultToAll = false,
  maxCount = 3,
  placeholder
}: Props) => {
  const { t } = useTranslation("common");
  const { data, isLoading } = useWallets();

  const options = useMemo(() => 
    data?.wallets?.map(wallet => ({
      label: wallet.name ?? t("labels.unknown"),
      value: wallet.walletId ?? ""
    })) ?? [], 
  [data, t]);

  if (isLoading) {
    return <Skeleton className={cn("h-10 w-full", className)} />;
  }

  return (
    <MultiSelect
      placeholder={placeholder ?? t("filters.select_wallets")}
      options={options}
      value={value}
      onValueChange={onChange}
      maxCount={maxCount}
      allSelectedLabel={t("transaction_types.all")}
      className={cn("w-full", className)} 
      defaultToAll={defaultToAll}
    />
  );
};