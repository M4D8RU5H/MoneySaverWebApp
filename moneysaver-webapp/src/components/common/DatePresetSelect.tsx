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

  const handleValueChange = (newValue: string) => {
    const preset = newValue as DateRangePresetType;
    const { fromDate, toDate } = resolveDateRange(preset);
    
    if (fromDate && toDate) {
      onUpdate({ from: fromDate, to: toDate }, newValue);
    }
  };

  return (
    <Select value={value ?? undefined} onValueChange={handleValueChange}>
      <SelectTrigger className="w-40 h-8 text-xs border-none bg-transparent hover:bg-accent focus:ring-0 shadow-none px-2">
        <SelectValue placeholder={t("date_ranges.placeholder")} />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(DateRangePreset).map(([, presetValue]) => (
          <SelectItem 
            key={presetValue} 
            value={presetValue} 
            className="text-xs"
          >
            {t(`date_ranges.${presetValue.charAt(0).toLowerCase() + presetValue.slice(1)}`)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};