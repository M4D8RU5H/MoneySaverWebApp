"use client";

import { useCreateBudgetForm } from "../../hooks/forms/useCreateBudgetForm";
import { BudgetFormInner } from "./BudgetFormInner";

interface Props {
  onSuccess?: () => void;
}

export const CreateBudgetForm = ({ onSuccess }: Props) => {
  const { form, submit, isCreating, t } = useCreateBudgetForm(onSuccess);

  return (
    <BudgetFormInner 
      form={form}
      onSubmit={submit}
      isPending={isCreating}
      t={t}
    />
  );
};