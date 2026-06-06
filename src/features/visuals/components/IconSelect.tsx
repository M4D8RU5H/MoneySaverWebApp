"use client";

import { useIcons } from "../hooks/useIcons";
import { getIconByKey } from "@/features/visuals/utils/icon-mapper";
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

interface IconSelectProps {
  value?: string;
  onChange: (value: string) => void;
  error?: boolean;
  disabled?: boolean;
  className?: string;
}

export const IconSelect = ({ 
  value, 
  onChange, 
  error, 
  disabled, 
  className 
}: IconSelectProps) => {
  const { t } = useTranslation("common");
  const { icons, isLoading } = useIcons();

  const options = useMemo(() => {
    if (value && !icons.includes(value)) {
      return [value, ...icons];
    }
    return icons;
  }, [icons, value]);

  if (isLoading) {
    return <Skeleton className={cn("h-16 w-full rounded-md", className)} />;
  }

  const SelectedIcon = value ? getIconByKey(value) : null;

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
          {SelectedIcon ? (
            <SelectedIcon className="size-5 text-primary" />
          ) : (
            <div className="size-5" />
          )}
          <SelectValue placeholder={t("placeholders.select_icon")}>
             {value && <span className="sr-only">{value}</span>}
          </SelectValue>
        </div>
      </SelectTrigger>

      <SelectContent className="max-h-80 shadow-2xl">
        <div className="grid grid-cols-4 gap-2 p-2">
          {options.map((iconKey) => {
            const Icon = getIconByKey(iconKey);
            return (
              <SelectItem
                key={iconKey}
                value={iconKey}
                className="flex items-center justify-center p-2 cursor-pointer focus:bg-accent rounded-md"
              >
                <Icon className="size-6 shrink-0" />
              </SelectItem>
            );
          })}
        </div>
      </SelectContent>
    </Select>
  );
};