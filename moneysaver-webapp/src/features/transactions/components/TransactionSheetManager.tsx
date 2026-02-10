"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { TransactionList } from "./list/TransactionList";
import { AddTransactionForm } from "./forms/AddTransactionForm";
import { UpdateTransactionForm } from "./forms/UpdateTransactionForm";
import { useTranslation } from "react-i18next";
import type { TransactionListItemResponse } from "@/api/generated/models";

interface TransactionSheetManagerProps {
  transactions: TransactionListItemResponse[];
  isLoading: boolean;
}

export const TransactionSheetManager = ({ transactions, isLoading }: TransactionSheetManagerProps) => {
  const { t } = useTranslation("transactions");
  
  // 1. Stan sterujący widocznością formularzy
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingParams, setEditingParams] = useState<{ 
    transactionId: string; 
    walletId: string 
  } | null>(null);

  const closeUpdate = () => setEditingParams(null);
  const closeAdd = () => setIsAddOpen(false);

  return (
    <>
      {/* 2. Przekazujemy funkcje ustawiające stan do Twojej listy */}
      <TransactionList 
        transactions={transactions}
        isLoading={isLoading}
        onAddClick={() => setIsAddOpen(true)}
        onEdit={(params) => setEditingParams(params)}
      />

      {/* 3. FIZYCZNY KOMPONENT PANELU DODAWANIA */}
      <Sheet open={isAddOpen} onOpenChange={setIsAddOpen}>
        <SheetContent side="right" className="w-full sm:max-w-[450px] overflow-y-auto">
          <SheetHeader className="mb-6">
            <SheetTitle>{t("form.title.add", "Dodaj transakcję")}</SheetTitle>
          </SheetHeader>
          <AddTransactionForm onSuccess={closeAdd} />
        </SheetContent>
      </Sheet>

      {/* 4. FIZYCZNY KOMPONENT PANELU EDYCJI */}
      <Sheet open={!!editingParams} onOpenChange={(open) => !open && closeUpdate()}>
        <SheetContent side="right" className="w-full sm:max-w-[450px] overflow-y-auto">
          <SheetHeader className="mb-6">
            <SheetTitle>{t("form.title.edit", "Edytuj transakcję")}</SheetTitle>
          </SheetHeader>
          
          {/* Formularz montuje się tylko gdy mamy parametry (odpala fetchowanie danych) */}
          {editingParams && (
            <UpdateTransactionForm 
              walletId={editingParams.walletId}
              transactionId={editingParams.transactionId}
              onSuccess={closeUpdate}
            />
          )}
        </SheetContent>
      </Sheet>
    </>
  );
};