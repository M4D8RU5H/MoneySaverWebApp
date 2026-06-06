"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Props {
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
  className?: string;
}

export const PaginationBar = ({
  currentPage,
  totalPages,
  hasNextPage,
  hasPreviousPage,
  onPageChange,
  isLoading,
  className
}: Props) => {
  if (totalPages <= 1) return null;

  return (
    <div className={cn("flex items-center justify-between border-t py-4 mt-4", className)}>
      <div className="text-sm text-muted-foreground">
        Strona <span className="font-medium text-foreground">{currentPage}</span> z <span className="font-medium text-foreground">{totalPages}</span>
      </div>
      
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!hasPreviousPage || isLoading}
          className="h-8 gap-1"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Poprzednia</span>
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNextPage || isLoading}
          className="h-8 gap-1"
        >
          <span className="hidden sm:inline">Następna</span>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};