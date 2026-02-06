// src/components/common/DateRangePicker.tsx
"use client";

import * as React from "react";
import { format, parseISO } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { type DateRange } from "react-day-picker";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface DateRangePickerProps {
  from?: string;
  to?: string;
  onUpdate: (range: { from?: Date; to?: Date } | undefined) => void;
  showPresets?: boolean;
  className?: string;
}

export function DateRangePicker({
  from,
  to,
  onUpdate,
  showPresets = false,
  className,
}: DateRangePickerProps) {
  const date: DateRange | undefined = React.useMemo(() => ({
    from: from ? parseISO(from) : undefined,
    to: to ? parseISO(to) : undefined,
  }), [from, to]);

  const [open, setOpen] = React.useState(false);

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-60 h-8 justify-start text-left font-normal text-xs",
              !date?.from && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-3.5 w-3.5" />
            {date?.from ? (
              date.to ? (
                <>{format(date.from, "dd.MM.yy")} - {format(date.to, "dd.MM.yy")}</>
              ) : (format(date.from, "dd.MM.yy"))
            ) : (
              <span>Select date range</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={(range) => onUpdate(range ? { from: range.from, to: range.to } : undefined)}
            numberOfMonths={showPresets ? 2 : 1}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}