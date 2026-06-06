"use client";

import { Loader2 } from "lucide-react";
import { useUpdateWalletForm } from "@/features/wallets/hooks/forms/useUpdateWalletForm";
import { WalletFormInner } from "./WalletFormInner";

interface Props {
  walletId: string;
  onSuccess?: () => void;
}

export const UpdateWalletForm = ({ walletId, onSuccess }: Props) => {
  const { form, submit, isUpdating, isFetching, t } = useUpdateWalletForm(walletId, onSuccess);

  if (isFetching) {
    return (
      <div className="flex h-72 items-center justify-center">
        <Loader2 className="animate-spin h-10 w-10 text-primary/30" />
      </div>
    );
  }

  return (
    <WalletFormInner 
      form={form}
      onSubmit={submit}
      isPending={isUpdating}
      t={t}
      submitLabel={t("form.title.edit", "Zapisz zmiany")}
      isCurrencyDisabled={true} 
    />
  );
};