"use client";

import { Loader2 } from "lucide-react";
import { useUpdateTransactionForm } from "../../hooks/forms/useUpdateTransactionForm";
import { TransactionFormInner } from "./TransactionFormInner";

export const UpdateTransactionForm = ({ walletId, transactionId, onSuccess }: { walletId: string, transactionId: string, onSuccess?: () => void }) => {
  const { isFetching, isUpdating, ...props } = useUpdateTransactionForm(walletId, transactionId, onSuccess);

  if (isFetching) {
    return (
      <div className="flex h-72 items-center justify-center">
        <Loader2 className="animate-spin h-10 w-10 text-primary/30" />
      </div>
    );
  }

  return (
    <TransactionFormInner 
      {...props} 
      isPending={isUpdating} 
      isTypeDisabled 
      submitLabel={props.t("form.title.edit")} 
    />
  );
};