"use client"

import { useWallets } from "@/features/wallets/hooks/useWallets";
import { MultiSelect } from "@/components/ui/multi-select";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "react-i18next";

interface Props {
  value: string[];
  onChange: (value: string[]) => void;
}

export const WalletMultiSelect = ({ value, onChange }: Props) => {
  const { t } = useTranslation("common");
  const { data, isLoading } = useWallets();

  if (isLoading) {
    return <Skeleton className="h-10 w-50" />;
  }

  /* Ensure label and value are always strings using nullish coalescing */
  const options = data?.wallets?.map(wallet => ({
    label: wallet.name ?? "Unknown",
    value: wallet.walletId ?? ""
  })) ?? [];

  return (
    <MultiSelect
      placeholder={t("filters.select_wallets")}
      options={options}
      value={value}
      onValueChange={onChange}
      maxCount={2}
    />
  );
};