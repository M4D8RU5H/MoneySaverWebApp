"use client";

import { useColors } from "../hooks/useColors";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import { useMemo } from "react";

interface ColorSelectProps {
  value?: string;
  onChange: (value: string) => void;
  error?: boolean;
  disabled?: boolean;
  className?: string;
}

export const ColorSelect = ({ 
  value, 
  onChange, 
  error, 
  disabled, 
  className 
}: ColorSelectProps) => {
  const { t } = useTranslation("common");
  const { colors, isLoading } = useColors();

  const options = useMemo(() => {
    if (value && !colors.includes(value)) {
      return [value, ...colors];
    }
    return colors;
  }, [colors, value]);

  if (isLoading) {
    return <Skeleton className={cn("h-16 w-full rounded-md", className)} />;
  }

  return (
    <Select value={value} onValueChange={onChange} disabled={disabled}>
      <SelectTrigger 
        className={cn(
          "h-16",
          error && "border-destructive ring-destructive", 
          className
        )}
      >
        <div className="flex items-center gap-3">
          {value ? (
            <div 
              className="size-6 rounded-full border border-black/10 shrink-0" 
              style={{ backgroundColor: value }}
            />
          ) : (
             <div className="size-6 rounded-full border border-dashed border-muted-foreground/30 shrink-0" />
          )}
          <SelectValue placeholder={t("placeholders.select_color")}>
             {value && <span className="sr-only">{value}</span>}
          </SelectValue>
        </div>
      </SelectTrigger>

      <SelectContent className="max-h-80 shadow-2xl">
        <div className="grid grid-cols-5 gap-2 p-3">
          {options.map((hex) => (
            <SelectItem
              key={hex}
              value={hex}
              className="flex justify-center items-center cursor-pointer focus:bg-accent rounded-full p-2"
            >
              <div 
                className="size-8 rounded-full border border-black/10 transition-transform hover:scale-110" 
                style={{ backgroundColor: hex }}
              />
            </SelectItem>
          ))}
        </div>
      </SelectContent>
    </Select>
  );
};