"use client";

import * as React from "react";
import { format } from "date-fns";
import { pl } from "date-fns/locale";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
// USUNIĘTO: import { FormControl } from "@/components/ui/form";

interface DatePickerProps {
  value?: Date;
  onChange: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: (date: Date) => boolean;
  className?: string;
  id?: string; // Opcjonalnie, dla lepszej współpracy z labelami
}

export const DatePicker = ({
  value,
  onChange,
  placeholder,
  disabled,
  className,
  id,
}: DatePickerProps) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        {/* USUNIĘTO: <FormControl> wrapper */}
        <Button
          id={id}
          variant={"outline"}
          type="button"
          className={cn(
            "h-9 w-full pl-3 text-left font-normal rounded-md border-input hover:bg-accent",
            !value && "text-muted-foreground",
            className
          )}
        >
          {value ? (
            format(value, "PPP", { locale: pl })
          ) : (
            <span>{placeholder}</span>
          )}
          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
        </Button>
        {/* USUNIĘTO: </FormControl> */}
      </PopoverTrigger>
      <PopoverContent
        className="w-auto p-0"
        align="center"
        side="bottom"
        sideOffset={8}
        avoidCollisions={true}
        collisionPadding={10}
      >
        <Calendar
          mode="single"
          selected={value}
          onSelect={(date) => {
            setIsOpen(false);
            if (date) onChange(date);
          }}
          disabled={disabled || ((date) => date < new Date("1900-01-01"))}
          initialFocus
          fixedWeeks
          locale={pl}
          className="p-3"
          classNames={{
            months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
            month: "space-y-4",
            caption: "flex justify-center pt-1 relative items-center h-10",
            caption_label: "text-sm font-semibold",
            nav: "flex items-center justify-between absolute left-1/2 -translate-x-1/2 w-52 h-9",
            nav_button: "h-9 w-9 bg-transparent p-0 opacity-50 hover:opacity-100 z-20",
            nav_button_previous: "",
            nav_button_next: "",
            table: "w-full border-collapse space-y-1",
            head_row: "flex",
            head_cell: "text-muted-foreground rounded-md w-12 font-normal text-[0.85rem]",
            row: "flex w-full mt-2",
            cell: "h-12 w-12 text-center text-sm p-0 relative focus-within:relative focus-within:z-20",
            day: "h-12 w-12 p-0 font-normal aria-selected:opacity-100 hover:bg-accent rounded-md",
            day_selected:
              "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
            day_today: "bg-accent text-accent-foreground font-bold",
          }}
        />
      </PopoverContent>
    </Popover>
  );
};