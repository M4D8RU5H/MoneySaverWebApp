"use client";

import { useMemo } from "react";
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

  const options = useMemo(() => 
    data?.wallets?.map(wallet => ({
      label: wallet.name ?? t("labels.unknown"),
      value: wallet.walletId ?? ""
    })) ?? [], 
  [data, t]);

  if (isLoading) {
    // ZMIANA: h-9 i responsywna szerokość
    return <Skeleton className="h-9 w-full sm:w-[200px]" />;
  }

  return (
    <MultiSelect
      placeholder={t("filters.select_wallets")}
      options={options}
      value={value}
      onValueChange={onChange}
      maxCount={1}
      allSelectedLabel={t("transaction_types.all")}
      // ZMIANA: Pełna szerokość na mobile, 200px na desktopie
      className="w-full sm:w-[200px]"
      defaultToAll={true}
    />
  );
};