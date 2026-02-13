"use client";

import { Plus, TrendingDown, Target, Wallet } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useBudgetsOverview } from "../hooks/useBudgetsOverview";
import { BudgetFilterBar } from "../components/BudgetFilterBar";
import { BudgetList } from "../components/list/BudgetList";
import { CreateBudgetForm } from "../components/forms/CreateBudgetForm";
import { UpdateBudgetForm } from "../components/forms/UpdateBudgetForm"; 
import { StatsCard } from "@/components/ui/statscard";
import { Button } from "@/components/ui/button";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { formatCurrency } from "@/utils";

export const BudgetsOverview = () => {
  const { t } = useTranslation("budgets");
  
  const {
    budgets, 
    totalLimit, 
    totalSpent, 
    commonCurrency, 
    isLoading,
    isCreateOpen, 
    setIsCreateOpen, 
    editingBudgetId, 
    setEditingBudgetId, 
    handleDelete,
    handleView,
    handleComplete
  } = useBudgetsOverview();

  return (
    <div className="space-y-6 lg:space-y-10 pb-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-primary">
            <Wallet className="size-6 lg:size-8" />
            <h1 className="text-2xl lg:text-4xl font-black tracking-tight">
              {t("overview.title")}
            </h1>
          </div>
          <p className="text-sm lg:text-base text-muted-foreground font-medium">
            {t("overview.description")}
          </p>
        </div>

        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="gap-2 shadow-xl shadow-primary/20 h-12 px-6 font-bold transition-all hover:scale-105">
              <Plus className="size-5 stroke-[3]" />
              {t("overview.actions.add")}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-125 p-0 gap-0 overflow-hidden border-none shadow-2xl">
            <div className="bg-primary p-6 text-primary-foreground">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black tracking-tight flex items-center gap-2">
                  <Plus className="size-6" />
                  {t("form.title.add")}
                </DialogTitle>
              </DialogHeader>
            </div>
            <div className="p-6 overflow-y-auto max-h-[80vh] bg-background">
              <CreateBudgetForm onSuccess={() => setIsCreateOpen(false)} />
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title={t("overview.stats.total_limit")} 
          amount={formatCurrency(totalLimit, commonCurrency)} 
          changeDescription={commonCurrency ? t("overview.stats.converted_to", { code: commonCurrency.code }) : "---"}
          icon={Target}
          isLoading={isLoading}
          variant="default"
        />
        <StatsCard 
          title={t("overview.stats.total_spent")} 
          amount={formatCurrency(totalSpent, commonCurrency)} 
          changeDescription={commonCurrency ? t("overview.stats.converted_to", { code: commonCurrency.code }) : "---"}
          icon={TrendingDown}
          isLoading={isLoading}
          variant="destructive"
        />
      </div>

      <div className="space-y-6">
        <div className="sticky top-0 z-20 pt-2 pb-1 bg-background/95 backdrop-blur-md">
          <BudgetFilterBar className="p-2 border-2 rounded-2xl bg-card/40 shadow-sm border-muted/50" />
        </div>

        <div className="relative min-h-[400px]">
          <BudgetList 
            budgets={budgets}
            isLoading={isLoading}
            onEdit={(id) => setEditingBudgetId(id)}
            onDelete={(id) => handleDelete(id)}
            onView={handleView}
            onComplete={handleComplete}
          />
        </div>
      </div>

      <Dialog 
        open={!!editingBudgetId} 
        onOpenChange={(open) => !open && setEditingBudgetId(null)}
      >
        <DialogContent className="sm:max-w-125 p-0 gap-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-amber-500 p-6 text-white">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black tracking-tight">
                {t("form.title.edit")}
              </DialogTitle>
            </DialogHeader>
          </div>
          <div className="p-6 overflow-y-auto max-h-[80vh] bg-background">
            {editingBudgetId && (
              <UpdateBudgetForm 
                budgetId={editingBudgetId} 
                key={editingBudgetId} 
                onSuccess={() => setEditingBudgetId(null)} 
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};