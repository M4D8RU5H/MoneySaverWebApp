"use client";

import { useAddTransactionForm } from "../../hooks/forms/useAddTransactionForm";
import { TransactionFormInner } from "./TransactionFormInner";

export const AddTransactionForm = ({ onSuccess, defaultWalletId }: { onSuccess?: () => void, defaultWalletId?: string }) => {
  const props = useAddTransactionForm(onSuccess, defaultWalletId);
  return <TransactionFormInner {...props} />;
};