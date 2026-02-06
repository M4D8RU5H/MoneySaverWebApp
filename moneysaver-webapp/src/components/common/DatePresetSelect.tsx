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

interface Props {
  value?: string | null;
  onUpdate: (range: { from: string; to: string }, preset: string) => void;
}

export const DatePresetSelect = ({ value, onUpdate }: Props) => {
  const { t } = useTranslation("common");

  // Normalizujemy wartość przychodzącą do małych liter dla pewności dopasowania
console.log("DatePresetSelect Value:", value);
  console.log("Available Presets:", Object.values(DateRangePreset).map(v => v.toLowerCase()));

  const normalizedValue = value?.toLowerCase() || "";
  

  const handleValueChange = (newValue: string) => {
    // newValue będzie teraz małe, np. "last30days"
    // resolveDateRange musi to obsłużyć (zazwyczaj obsłuży, jeśli rzutujesz na typ)
    const { fromDate, toDate } = resolveDateRange(newValue as DateRangePresetType);
    
    if (fromDate && toDate) {
      onUpdate({ from: fromDate, to: toDate }, newValue);
    }
  };

  return (
    <Select value={normalizedValue} onValueChange={handleValueChange}>
      <SelectTrigger className="w-40 h-8 text-xs border-none bg-transparent hover:bg-accent focus:ring-0 shadow-none px-2">
        <SelectValue placeholder={t("date_ranges.placeholder")} />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(DateRangePreset).map(([, presetValue]) => {
          // Normalizujemy klucz do małych liter (np. "Last30Days" -> "last30days")
          const lowerKey = presetValue.toLowerCase();
          
          return (
            <SelectItem 
              key={lowerKey} 
              value={lowerKey} 
              className="text-xs"
            >
              {/* Klucz tłumaczenia też bierzemy z małych liter */}
              {t(`date_ranges.${lowerKey}`)}
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
};