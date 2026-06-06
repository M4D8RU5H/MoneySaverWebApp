"use client";

import type { WalletListItemResponse } from "@/api/generated/models";
import { Card, CardContent } from "@/components/ui/card";
import { WalletDisplay } from "./WalletDisplay"; 
import { WalletActions } from "./WalletActions"; 

interface WalletItemProps {
  wallet: WalletListItemResponse;
  onEdit: () => void;
  onDelete: () => void;
  onView: () => void; // Dodany prop do nawigacji
}

export const WalletItem = ({ wallet, onEdit, onDelete, onView }: WalletItemProps) => {
  const themeColor = wallet.colorHex ?? "var(--primary)";

  return (
    <Card 
      onClick={onView}
      className="group relative cursor-pointer border-none bg-card shadow-md ring-1 ring-border overflow-hidden transition-all duration-300 hover:shadow-xl hover:ring-primary/20"
    >
      {/* Decorative colored strip */}
      <div
        className="absolute top-0 left-0 w-1.5 h-full z-10 transition-all duration-300 ease-in-out group-hover:w-4 opacity-90 group-hover:opacity-100"
        style={{
          backgroundColor: themeColor,
          boxShadow: `2px 0 15px ${themeColor}30`,
        }}
      />

      <CardContent className="p-6 pl-10 relative z-20">
        <div className="flex justify-between items-start">
          <WalletDisplay wallet={wallet} variant="default" />
          
          {/* Actions Container */}
          <div 
            className="opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-200"
            // Zatrzymujemy propagację, aby kliknięcie w akcje nie odpalało onClick z Card
            onClick={(e) => e.stopPropagation()}
          >
             <WalletActions onEdit={onEdit} onDelete={onDelete} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};