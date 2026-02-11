"use client";

import { Loader2 } from "lucide-react";
import { useUpdateBudgetForm } from "../../hooks/forms/useUpdateBudgetForm";
import { BudgetFormInner } from "./BudgetFormInner";

interface Props {
  budgetId: string;
  onSuccess?: () => void;
}

export const UpdateBudgetForm = ({ budgetId, onSuccess }: Props) => {
  const { form, submit, isFetching, isUpdating, t, budgetData } = useUpdateBudgetForm(budgetId, onSuccess);

  if (isFetching || !budgetData) {
    return (
      <div className="flex h-72 items-center justify-center">
        <Loader2 className="animate-spin h-10 w-10 text-primary/30" />
      </div>
    );
  }

  return (
    <BudgetFormInner 
      form={form}
      onSubmit={submit}
      isPending={isUpdating}
      t={t}
      submitLabel={t("form.submit_update", "Zapisz zmiany")}
      isCurrencyDisabled={true} 
    />
  );
};