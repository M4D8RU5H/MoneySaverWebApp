"use client";

import { useTranslation } from "react-i18next";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  DateRangePreset, 
  type DateRangePresetType, 
  resolveDateRange 
} from "@/utils";
import { cn } from "@/lib/utils";

interface Props {
  value?: string | null;
  onUpdate: (range: { from: string; to: string }, preset: string) => void;
}

export const DatePresetSelect = ({ value, onUpdate }: Props) => {
  const { t } = useTranslation("common");

  const activePreset = Object.values(DateRangePreset).find(
    (preset) => preset.toLowerCase() === (value?.toLowerCase() ?? "")
  ) || DateRangePreset.Last30Days;

  const handleValueChange = (newValue: string) => {
    const { fromDate, toDate } = resolveDateRange(newValue as DateRangePresetType);
    if (fromDate && toDate) {
      onUpdate({ from: fromDate, to: toDate }, newValue);
    }
  };

  return (
    <Select value={activePreset} onValueChange={handleValueChange}>
      <SelectTrigger 
        className={cn(
          "h-9 text-xs border-none bg-transparent hover:bg-accent/50 focus:ring-0 shadow-none px-2",
          "w-full sm:w-[160px]",
          // Strzałka na prawo
          "justify-between",
          // Tekst na środku (mobile) / po lewej (desktop)
          "[&>span]:flex-1 [&>span]:text-center sm:[&>span]:text-left"
        )}
      >
        <SelectValue placeholder={t("date_ranges.placeholder")} />
      </SelectTrigger>
      
      <SelectContent align="start">
        {Object.entries(DateRangePreset).map(([, presetValue]) => {
          const translationKey = presetValue.toLowerCase();
          return (
            <SelectItem 
              key={presetValue} 
              value={presetValue} 
              className="text-xs"
            >
              {t(`date_ranges.${translationKey}`)}
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
};