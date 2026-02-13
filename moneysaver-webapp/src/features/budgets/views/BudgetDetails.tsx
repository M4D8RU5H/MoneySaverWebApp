"use client";

import { 
  ArrowLeft, MoreVertical, Pencil, Trash2, 
  Target, Calendar, PieChart, Info, Scale, Activity, Coins, FileText
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle, 
  AlertDialogTrigger 
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { StatsCard } from "@/components/ui/statscard";
import { TransactionFilterBar } from "@/features/transactions/components/TransactionFilterBar";
import { TransactionList } from "@/features/transactions/components/list/TransactionList";
import { UpdateBudgetForm } from "../components/forms/UpdateBudgetForm"; 
import { PaginationBar } from "@/components/common/PaginationBar";
import { useBudgetDetails } from "../hooks/useBudgetDetails";
import { formatCurrency } from "@/utils";
import { cn } from "@/lib/utils";

export const BudgetDetails = ({ budgetId }: { budgetId: string }) => {
  const {
    t, budget, transactions, currency, pagination, isLoading, isDeletingBudget,
    isEditBudgetOpen, setIsEditBudgetOpen, onPageChange, handleDeleteBudget, refreshAll
  } = useBudgetDetails(budgetId);

  const budgetColor = budget?.colorHex ?? "#000000";
  const percentage = budget?.spentPercentage ?? 0;
  
  const isCompleted = String(budget?.status) === "2" || budget?.status === "Completed";

  const getProgressColorClasses = (percent: number) => {
    if (percent > 100) return "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20";
    if (percent > 80) return "text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-500/10 border-orange-200 dark:border-orange-500/20";
    if (percent > 50) return "text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-500/10 border-yellow-200 dark:border-yellow-500/20";
    return "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20";
  };

  return (
    <div className="space-y-6 lg:space-y-8 pb-10">
      {/* --- HEADER --- */}
      <div className="flex flex-col gap-4">
        <Link to="/budgets" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors w-fit">
          <ArrowLeft className="size-4" />
          {t("budgets:details.back_to_list")}
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div 
              className="size-14 rounded-2xl flex items-center justify-center shadow-sm shrink-0"
              style={{ backgroundColor: `${budgetColor}20`, color: budgetColor }}
            >
              <Target className="size-7" />
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
                  {budget?.name ?? t("common:loading")}
                </h1>
                
                <Badge 
                  variant={isCompleted ? "secondary" : "outline"} 
                  className={cn(
                    "font-bold px-2.5 py-0.5",
                    !isCompleted && "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-500/25"
                  )}
                >
                  {isCompleted ? t("budgets:details.status.completed") : t("budgets:details.status.active")}
                </Badge>

                {percentage >= 100 && !isCompleted && (
                  <Badge variant="destructive" className="font-bold">{t("budgets:list.status.over_budget")}</Badge>
                )}
              </div>

              {budget?.description && (
                <p className="text-sm text-muted-foreground flex items-start gap-2 max-w-2xl">
                  <FileText className="size-4 mt-0.5 shrink-0 opacity-50" />
                  {budget.description}
                </p>
              )}

              <div className="flex items-center gap-2 text-muted-foreground text-xs font-medium">
                <Calendar className="size-3.5" />
                <span>{budget?.startDate} — {budget?.endDate}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon"><MoreVertical className="size-4" /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem 
                  onClick={() => setIsEditBudgetOpen(true)}
                  disabled={isCompleted}
                  className={cn(isCompleted && "opacity-50 cursor-not-allowed")}
                >
                  <Pencil className="size-4 mr-2" /> 
                  {t("budgets:list.actions.edit")}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive focus:text-destructive">
                      <Trash2 className="size-4 mr-2" /> 
                      {t("budgets:list.actions.delete")}
                    </DropdownMenuItem>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>{t("budgets:delete_confirm.title")}</AlertDialogTitle>
                      <AlertDialogDescription>{t("budgets:delete_confirm.description", { name: budget?.name })}</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>{t("budgets:delete_confirm.cancel")}</AlertDialogCancel>
                      <AlertDialogAction onClick={handleDeleteBudget} className="bg-destructive hover:bg-destructive/90" disabled={isDeletingBudget}>
                        {isDeletingBudget ? t("common:processing") : t("budgets:delete_confirm.confirm")}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* --- STATS GRID --- */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
        <StatsCard title={t("budgets:details.limit")} amount={formatCurrency(budget?.limit ?? 0, currency)} icon={Scale} isLoading={isLoading} />
        <StatsCard title={t("budgets:details.spent")} amount={formatCurrency(budget?.spentAmount ?? 0, currency)} icon={PieChart} isLoading={isLoading} />
        <StatsCard title={t("budgets:details.remaining")} amount={formatCurrency(budget?.remainingAmount ?? 0, currency)} icon={Info} isLoading={isLoading} />
        <StatsCard title={t("budgets:form.currency.label")} amount={currency?.code ?? "---"} changeDescription={currency?.code ?? ""} icon={Coins} isLoading={isLoading} />
        
        {/* Realizacja - Kolorowany kafel */}
        <div className={cn(
          "relative flex flex-col justify-between p-6 rounded-xl border shadow-sm overflow-hidden transition-colors",
          getProgressColorClasses(percentage)
        )}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider opacity-90">{t("budgets:details.progress")}</span>
            <Activity className="size-4 opacity-70" />
          </div>
          <div className="mt-4">
            <span className="text-3xl font-black tracking-tight">{Math.round(percentage)}%</span>
          </div>
        </div>
      </div>

      {/* --- TRANSACTIONS --- */}
      <div className="space-y-4 pt-4">
        <div className="rounded-xl border bg-card/50 p-4 shadow-sm backdrop-blur-sm">
           <TransactionFilterBar 
             keyPrefix={`budget_${budgetId}`} 
             include={["date", "date:presets", "date:month", "date:range", "type", "category", "wallet", "amount"]} 
           />
        </div>

        <div className="min-h-100 flex flex-col justify-between">
           <TransactionList transactions={transactions} isLoading={isLoading} />
           <PaginationBar 
              currentPage={pagination.pageNumber} totalPages={pagination.totalPages} 
              onPageChange={onPageChange} isLoading={isLoading} 
              hasNextPage={pagination.hasNextPage} hasPreviousPage={pagination.hasPreviousPage} 
           />
        </div>
      </div>

      {/* --- MODALS --- */}
      {!isCompleted && (
        <Dialog open={isEditBudgetOpen} onOpenChange={setIsEditBudgetOpen}>
          <DialogContent className="sm:max-w-125 p-6 overflow-y-auto max-h-[90vh]">
            <DialogHeader><DialogTitle>{t("budgets:form.title.edit")}</DialogTitle></DialogHeader>
            <UpdateBudgetForm budgetId={budgetId} onSuccess={() => { setIsEditBudgetOpen(false); refreshAll(); }} />
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};