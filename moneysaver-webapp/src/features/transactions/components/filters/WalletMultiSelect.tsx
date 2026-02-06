"use client";

import { useEffect, useMemo } from "react";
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

  /**
   * Automatically select all available wallets if no selection is present.
   */
  useEffect(() => {
    if (!isLoading && options.length > 0 && (!value || value.length === 0)) {
      onChange(options.map(o => o.value));
    }
  }, [isLoading, options, value.length, onChange]);

  if (isLoading) {
    return <Skeleton className="h-10 w-50" />;
  }

  return (
    <MultiSelect
      placeholder={t("filters.select_wallets")}
      options={options}
      value={value}
      onValueChange={onChange}
      maxCount={1}
      allSelectedLabel={t("transaction_types.all")}
      className="min-w-50"
    />
  );
};