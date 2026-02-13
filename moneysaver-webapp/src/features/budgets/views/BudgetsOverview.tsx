"use client";

import { Plus, TrendingDown, Target } from "lucide-react";
import { useTranslation } from "react-i18next";

// Hooks & Logic
import { useBudgetsOverview } from "../hooks/useBudgetsOverview";

// Components
import { BudgetFilterBar } from "../components/BudgetFilterBar";
import { BudgetList } from "../components/list/BudgetList";
import { CreateBudgetForm } from "../components/forms/CreateBudgetForm";
import { UpdateBudgetForm } from "../components/forms/UpdateBudgetForm"; 
import { StatsCard } from "@/components/ui/statscard";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

// Utils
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
    <div className="space-y-6 lg:space-y-8">
      
      {/* Header Section - Identyczny jak w WalletsOverview */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
            {t("overview.title")}
          </h1>
          <p className="text-sm lg:text-base text-muted-foreground">
            {t("overview.description")}
          </p>
        </div>

        {/* Create Budget Dialog */}
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 self-start sm:self-center shadow-lg shadow-primary/20 h-11 px-5">
              <Plus className="size-5 stroke-3" />
              {t("overview.actions.add")}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-125 p-6 gap-6 overflow-y-auto max-h-[90vh]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">
                {t("form.title.add")}
              </DialogTitle>
            </DialogHeader>
            <CreateBudgetForm onSuccess={() => setIsCreateOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title={t("overview.stats.total_limit")} 
          amount={formatCurrency(totalLimit, commonCurrency)} 
          changeDescription={t("overview.stats.converted_to", { code: commonCurrency?.code })}
          icon={Target}
          isLoading={isLoading}
        />
        <StatsCard 
          title={t("overview.stats.total_spent")} 
          amount={formatCurrency(totalSpent, commonCurrency)} 
          changeDescription={t("overview.stats.converted_to", { code: commonCurrency?.code })}
          icon={TrendingDown}
          isLoading={isLoading}
          variant="destructive"
        />
      </div>

      {/* Filters Section */}
      <div className="pt-2">
        <BudgetFilterBar className="p-4 border rounded-xl bg-card/50 backdrop-blur-sm shadow-sm" />
      </div>

      {/* List Title & Count */}
      <div className="flex items-center">
        <h2 className="text-xl font-semibold tracking-tight">
          {t("list.title")} ({budgets.length})
        </h2>
      </div>

      {/* Budget List */}
      <div className="pt-2">
        <BudgetList 
          budgets={budgets}
          isLoading={isLoading}
          onEdit={(id) => setEditingBudgetId(id)}
          onDelete={(id) => handleDelete(id)}
          onView={handleView}
          onComplete={handleComplete}
        />
      </div>

      {/* Edit Budget Dialog */}
      <Dialog 
        open={!!editingBudgetId} 
        onOpenChange={(open) => !open && setEditingBudgetId(null)}
      >
        <DialogContent className="sm:max-w-125 p-6 gap-6 overflow-y-auto max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {t("form.title.edit")}
            </DialogTitle>
          </DialogHeader>
          {editingBudgetId && (
            <UpdateBudgetForm 
              budgetId={editingBudgetId} 
              key={editingBudgetId} 
              onSuccess={() => setEditingBudgetId(null)} 
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};