"use client";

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
  onUpdate: (range: { from: string; to: string }) => void;
}

export const DatePresetSelect = ({ onUpdate }: Props) => {
  const handleValueChange = (value: string) => {
    const preset = value as DateRangePresetType;
    const { fromDate, toDate } = resolveDateRange(preset);
    
    if (fromDate && toDate) {
      onUpdate({ from: fromDate, to: toDate });
    }
  };

  return (
    <Select onValueChange={handleValueChange}>
      <SelectTrigger className="w-40 h-8 text-xs border-none bg-transparent hover:bg-accent focus:ring-0 shadow-none px-2">
        <SelectValue placeholder="Select period" />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(DateRangePreset).map(([key, value]) => (
          <SelectItem 
            key={value} 
            value={value} 
            className="text-xs"
          >
            {key.replace(/([A-Z0-9])/g, ' $1').trim()}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};