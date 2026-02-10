"use client";

import { Loader2 } from "lucide-react";

interface Props {
  categoryId: string;
  onSuccess?: () => void;
}

/**
 * Temporary implementation to prevent import errors in CategoriesOverview.
 */
export const UpdateCategoryForm = ({ categoryId, onSuccess }: Props) => {
  return (
    <div className="flex flex-col items-center justify-center p-10 space-y-4 text-center border-2 border-dashed rounded-xl">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Loader2 className="size-4 animate-spin" />
        <p className="text-sm font-medium">Edit Category Form Implementation Pending</p>
      </div>
      <p className="text-xs text-muted-foreground/60">
        Editing ID: <span className="font-mono">{categoryId}</span>
      </p>
    </div>
  );
};