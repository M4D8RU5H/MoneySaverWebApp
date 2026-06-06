"use client";

import { useCreateCategoryForm } from "../../hooks/forms/useCreateCategoryForm";
import { CategoryFormInner } from "./CategoryFormInner";

interface Props {
  onSuccess?: () => void;
}

export const CreateCategoryForm = ({ onSuccess }: Props) => {
  const { form, submit, isCreating, t } = useCreateCategoryForm(onSuccess);

  return (
    <CategoryFormInner 
      form={form}
      onSubmit={submit}
      isPending={isCreating}
      t={t}
    />
  );
};