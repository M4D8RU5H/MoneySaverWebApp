"use client";

import { type CurrencyListItemResponse } from "@/api/generated/models";
import { Card, CardContent } from "@/components/ui/card";
import { CurrencyDisplay } from "./CurrencyDisplay";
import { Button } from "@/components/ui/button"; 
import { MoreVertical } from "lucide-react";

interface CurrencyItemProps {
  currency: CurrencyListItemResponse;
}

export const CurrencyItem = ({ currency }: CurrencyItemProps) => {
  const themeColor = "var(--primary)";

  return (
    <Card className="group relative border-none bg-card shadow-md ring-1 ring-border overflow-hidden transition-all duration-300 hover:shadow-xl">
      <div
        className="absolute top-0 left-0 w-1.5 h-full z-10 transition-all duration-300 ease-in-out group-hover:w-4 opacity-90 group-hover:opacity-100 bg-primary"
        style={{
          boxShadow: `2px 0 15px ${themeColor}30`,
        }}
      />

      <CardContent className="p-6 pl-10 relative z-20">
        <div className="flex justify-between items-start">
          <CurrencyDisplay currency={currency} variant="default" />
          
          {/* Optional: Actions placeholder */}
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
             <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};