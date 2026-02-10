"use client";

import { Loader2 } from "lucide-react";
import { useUpdateCategoryForm } from "../../hooks/forms/useUpdateCategoryForm";
import { CategoryFormInner } from "./CategoryFormInner";

interface Props {
  categoryId: string;
  onSuccess?: () => void;
}

export const UpdateCategoryForm = ({ categoryId, onSuccess }: Props) => {
  const { 
    form, 
    submit, 
    isFetching, 
    isUpdating, 
    t, 
    categoryData 
  } = useUpdateCategoryForm(categoryId, onSuccess);

  if (isFetching || !categoryData) {
    return (
      <div className="flex h-60 items-center justify-center">
        <Loader2 className="animate-spin h-8 w-8 text-primary/30" />
      </div>
    );
  }

  return (
    <CategoryFormInner 
      form={form}
      onSubmit={submit}
      isPending={isUpdating}
      t={t}
      submitLabel={t("form.actions.save_changes")}
      isEditMode={true}
    />
  );
};