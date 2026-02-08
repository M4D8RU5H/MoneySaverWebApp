"use client";

import * as React from "react";
import { 
  parseISO, 
  startOfMonth, 
  endOfMonth, 
  isBefore, 
  isAfter, 
  startOfDay, 
  endOfDay 
} from "date-fns";
import { cn } from "@/lib/utils";
import { DatePicker } from "./DatePicker";
import { useTranslation } from "react-i18next";

interface DateRangePickerProps {
  from?: string;
  to?: string;
  onUpdate: (range: { from?: Date; to?: Date } | undefined) => void;
  className?: string;
}

export function DateRangePicker({ from, to, onUpdate, className }: DateRangePickerProps) {
  const { t } = useTranslation("common");

  const startDate = React.useMemo(() => from ? parseISO(from) : startOfMonth(new Date()), [from]);
  const endDate = React.useMemo(() => to ? parseISO(to) : endOfMonth(new Date()), [to]);

  return (
    <div className={cn("flex flex-col sm:flex-row items-stretch sm:items-center w-full sm:w-auto", className)}>
      {/* Input Od */}
      <div className="w-full sm:w-auto flex-1 min-w-0">
        <DatePicker
          value={startDate}
          onChange={(date) => date && onUpdate({ from: startOfDay(date), to: endDate })}
          placeholder={t("date_ranges.from")}
          disabled={(date) => isAfter(startOfDay(date), startOfDay(endDate))}
          // Usunięto ramki i tło, wysokość ustawiona na h-8 (by pasowało wewnątrz h-9 z paddingiem lub bez)
          className="w-full sm:w-[110px] lg:w-32 h-8 sm:h-9 text-xs border-none shadow-none bg-transparent px-2 hover:bg-muted/50 rounded-sm" 
        />
      </div>
      
      {/* Separator */}
      <div className="flex items-center justify-center sm:block">
        <span className="hidden sm:block text-muted-foreground text-[10px] font-bold opacity-30 mx-0.5">-</span>
        {/* Pozioma linia na mobile */}
        <div className="block sm:hidden w-full h-[1px] bg-border/40 my-0.5" />
      </div>

      {/* Input Do */}
      <div className="w-full sm:w-auto flex-1 min-w-0">
        <DatePicker
          value={endDate}
          onChange={(date) => date && onUpdate({ from: startDate, to: endOfDay(date) })}
          placeholder={t("date_ranges.to")}
          disabled={(date) => isBefore(startOfDay(date), startOfDay(startDate))}
          className="w-full sm:w-[110px] lg:w-32 h-8 sm:h-9 text-xs border-none shadow-none bg-transparent px-2 hover:bg-muted/50 rounded-sm"
        />
      </div>
    </div>
  );
}