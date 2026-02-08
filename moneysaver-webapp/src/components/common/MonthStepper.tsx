// src/components/common/MonthStepper.tsx
"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  parseISO, 
  format,
  startOfToday 
} from "date-fns";
import { pl, enUS, de } from "date-fns/locale";
import { toLocalISODate } from "@/utils"; 
import { useTranslation } from "react-i18next"; 

const dateFnsLocales: Record<string, any> = {
  pl: pl,
  en: enUS,
  de: de,
};

interface Props {
  dateFrom?: string | null;
  onUpdate: (range: { from: string; to: string }) => void;
}

export const MonthStepper = ({ dateFrom, onUpdate }: Props) => {
  const { i18n } = useTranslation();
  
  const currentLanguage = i18n.language?.substring(0, 2) || 'en';
  const currentLocale = dateFnsLocales[currentLanguage] || enUS;

  const referenceDate = dateFrom ? parseISO(dateFrom) : startOfToday();

  const handleStep = (direction: 'prev' | 'next') => {
    const newDate = direction === 'prev' 
      ? subMonths(referenceDate, 1) 
      : addMonths(referenceDate, 1);

    onUpdate({
      from: toLocalISODate(startOfMonth(newDate)),
      to: toLocalISODate(endOfMonth(newDate)),
    });
  };

  return (
    <div className="flex items-center px-1">
      <Button 
        variant="ghost" 
        size="icon" 
        className="h-7 w-7" 
        onClick={() => handleStep('prev')}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      
      {/* ZMIANA: MMMM -> LLLL (wymusza mianownik, np. "Styczeń" zamiast "Stycznia") */}
      <span className="text-[11px] font-semibold min-w-25 text-center uppercase tracking-tighter text-muted-foreground capitalize">
        {format(referenceDate, "LLLL yyyy", { locale: currentLocale })}
      </span>

      <Button 
        variant="ghost" 
        size="icon" 
        className="h-7 w-7" 
        onClick={() => handleStep('next')}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
};