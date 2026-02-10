"use client";

import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  budgetId: string;
  onSuccess?: () => void;
}

export const UpdateBudgetForm = ({ budgetId, onSuccess }: Props) => {
  // Temporary loading state
  const isFetching = false; 
  const isUpdating = false;

  if (isFetching) {
    return (
      <div className="flex h-72 items-center justify-center">
        <Loader2 className="animate-spin h-10 w-10 text-primary/30" />
      </div>
    );
  }

  return (
    <div className="space-y-6 py-4">
      <div className="p-8 border-2 border-dashed rounded-xl text-center text-muted-foreground">
        <p className="font-medium">Update Form for Budget:</p>
        <code className="text-xs bg-muted px-2 py-1 rounded mt-2 block w-fit mx-auto">
          {budgetId}
        </code>
      </div>

      <div className="flex gap-3">
        <Button 
          variant="outline" 
          className="flex-1" 
          onClick={() => onSuccess?.()}
        >
          Cancel
        </Button>
        <Button 
          className="flex-1" 
          disabled={isUpdating}
          onClick={() => onSuccess?.()}
        >
          {isUpdating ? <Loader2 className="mr-2 animate-spin size-4" /> : null}
          Save Changes
        </Button>
      </div>
    </div>
  );
};