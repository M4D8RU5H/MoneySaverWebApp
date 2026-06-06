"use client";

import { useCreateWalletForm } from "@/features/wallets/hooks/forms/useCreateWalletForm";
import { WalletFormInner } from "./WalletFormInner";

interface Props {
  onSuccess?: () => void;
}

export const CreateWalletForm = ({ onSuccess }: Props) => {
  const { form, submit, isCreating, t } = useCreateWalletForm(onSuccess);

  return (
    <WalletFormInner 
      form={form}
      onSubmit={submit}
      isPending={isCreating}
      t={t}
    />
  );
};