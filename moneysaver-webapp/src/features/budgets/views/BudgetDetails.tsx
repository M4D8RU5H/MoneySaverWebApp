"use client";

import { useState } from "react";
import { 
  ArrowLeft, MoreVertical, Pencil, Trash2, 
  Calendar, PieChart, Info, Scale, Activity, Coins, FileText,
  CheckCircle, AlertTriangle 
} from "lucide-react";
import { Link } from "react-router-dom";
import { parseISO, isPast } from "date-fns"; 

// UI Components
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { StatsCard } from "@/components/ui/statscard";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

// Feature Components
import { TransactionFilterBar } from "@/features/transactions/components/TransactionFilterBar";
import { TransactionList } from "@/features/transactions/components/list/TransactionList";
import { UpdateBudgetForm } from "../components/forms/UpdateBudgetForm"; 
import { UpdateTransactionForm } from "@/features/transactions/components/forms/UpdateTransactionForm"; // Dodany import
import { PaginationBar } from "@/components/common/PaginationBar";
import { CompleteBudgetDialog } from "../components/dialogs/CompleteBudgetDialog";
import { DeleteBudgetDialog } from "../components/dialogs/DeleteBudgetDialog";

// Hook & Utils
import { useBudgetDetails } from "../hooks/useBudgetDetails";
import { useCompleteBudget } from "../hooks/api/useCompleteBudget"; 
import { formatCurrency } from "@/utils";
import { cn } from "@/lib/utils";
import { getIconByKey } from "@/features/visuals/utils/icon-mapper";

export const BudgetDetails = ({ budgetId }: { budgetId: string }) => {
  const {
    t, budget, transactions, currency, pagination, isLoading, 
    isEditBudgetOpen, setIsEditBudgetOpen,
    editingTransactionParams, setEditingTransactionParams, // Odbieramy parametry edycji
    onPageChange, handleDeleteBudget, refreshAll,
    isDeletingBudget, handleToggleSelection, selectedIds, isSelectionMode 
  } = useBudgetDetails(budgetId);

  const { mutate: updateStatus, isPending: isUpdatingStatus } = useCompleteBudget();
  
  const [isCompleteDialogOpen, setIsCompleteDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const BudgetIcon = getIconByKey(budget?.iconKey ?? "");
  const budgetColor = budget?.colorHex ?? "var(--primary)";
  const percentage = budget?.spentPercentage ?? 0;
  
  const isCompleted = String(budget?.status) === "2" || budget?.status === "Completed";
  const isExpired = !isCompleted && budget?.endDate && isPast(parseISO(budget.endDate));

  const handleCompleteConfirm = () => {
    updateStatus(
      { id: budgetId }, 
      { 
        onSuccess: () => {
          setIsCompleteDialogOpen(false);
          refreshAll();
        } 
      }
    );
  };

  const getProgressColorClasses = (percent: number) => {
    if (isCompleted) return "text-muted-foreground bg-muted/10 border-muted"; 
    if (percent > 100) return "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20";
    if (percent > 80) return "text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-500/10 border-orange-200 dark:border-orange-500/20";
    if (percent > 50) return "text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-500/10 border-yellow-200 dark:border-yellow-500/20";
    return "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20";
  };

  const visibleFilters = isCompleted 
    ? ["date", "date:presets", "date:month", "date:range"] 
    : ["date", "date:presets", "date:month", "date:range", "category", "wallet", "amount"];

  return (
    <div className="space-y-6 lg:space-y-8 pb-10">
      {/* HEADER - bez zmian */}
      <div className="flex flex-col gap-4">
        <Link 
          to="/budgets" 
          className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors w-fit"
        >
          <ArrowLeft className="size-4" />
          {t("budgets:details.back_to_list")}
        </Link>

        {isExpired && (
          <Alert variant="destructive" className="bg-orange-50/50 border-orange-200 text-orange-800 dark:bg-orange-900/10 dark:border-orange-900/30 dark:text-orange-300">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>{t("budgets:details.expired.title")}</AlertTitle>
            <AlertDescription className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-1">
              <span>{t("budgets:details.expired.description")}</span>
              <Button 
                variant="outline" 
                size="sm" 
                className="h-8 border-orange-300 hover:bg-orange-100 dark:border-orange-800 dark:hover:bg-orange-900/20 text-orange-700 dark:text-orange-300 whitespace-nowrap font-bold"
                onClick={() => setIsCompleteDialogOpen(true)}
              >
                {t("budgets:actions.complete_now")}
              </Button>
            </AlertDescription>
          </Alert>
        )}

        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div 
              className={cn("size-14 rounded-2xl flex items-center justify-center shadow-sm shrink-0 transition-all", isCompleted && "grayscale opacity-80")}
              style={{ backgroundColor: `${budgetColor}20`, color: budgetColor }}
            >
              <BudgetIcon className="size-7 stroke-[1.5]" />
            </div>
            
            <div className="space-y-1.5 flex flex-col">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
                  {budget?.name ?? t("common:loading")}
                </h1>
                
                <Badge 
                  variant={isCompleted ? "secondary" : "outline"} 
                  className={cn(
                    "font-bold px-2.5 py-0.5",
                    !isCompleted && "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-500/25",
                    isCompleted && "bg-muted text-muted-foreground"
                  )}
                >
                  {isCompleted 
                    ? `${t("budgets:details.status.completed")}: ${budget?.endDate}` 
                    : t("budgets:details.status.active")
                  }
                </Badge>

                {percentage >= 100 && !isCompleted && (
                  <Badge variant="destructive" className="font-bold">{t("budgets:list.status.over_budget")}</Badge>
                )}
              </div>

              {budget?.description && (
                <p className="text-sm text-muted-foreground flex items-start gap-2 max-w-2xl leading-relaxed">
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
                
                <DropdownMenuItem 
                  onClick={() => setIsCompleteDialogOpen(true)}
                  disabled={isCompleted}
                  className={cn(isCompleted && "opacity-50 cursor-not-allowed")}
                >
                  <CheckCircle className="size-4 mr-2" /> 
                  {t("budgets:list.actions.complete")}
                </DropdownMenuItem>

                <DropdownMenuSeparator />
                
                <DropdownMenuItem onClick={() => setIsDeleteDialogOpen(true)} className="text-destructive focus:text-destructive font-bold">
                  <Trash2 className="size-4 mr-2" /> 
                  {t("budgets:list.actions.delete")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* STATS GRID - bez zmian */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
        <StatsCard title={t("budgets:details.limit")} amount={formatCurrency(budget?.limit ?? 0, currency)} icon={Scale} isLoading={isLoading} />
        <StatsCard title={t("budgets:details.spent")} amount={formatCurrency(budget?.spentAmount ?? 0, currency)} icon={PieChart} isLoading={isLoading} />
        <StatsCard title={t("budgets:details.remaining")} amount={formatCurrency(budget?.remainingAmount ?? 0, currency)} icon={Info} isLoading={isLoading} />
        <StatsCard title={t("budgets:form.currency.label")} amount={currency?.code ?? "---"} changeDescription={currency?.code ?? ""} icon={Coins} isLoading={isLoading} />
        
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

      {/* TRANSACTIONS SECTION */}
      <div className="space-y-4 pt-4">
        {isCompleted && (
          <Alert className="bg-blue-50/50 border-blue-200 dark:bg-blue-900/10 dark:border-blue-900/30">
            <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <AlertTitle className="text-blue-800 dark:text-blue-300 font-bold text-sm">
              {t("budgets:details.historical_data.title")}
            </AlertTitle>
            <AlertDescription className="text-blue-700 dark:text-blue-400 text-xs leading-relaxed">
              {t("budgets:details.historical_data.description")}
            </AlertDescription>
          </Alert>
        )}

        <div className="rounded-xl border bg-card/50 p-4 shadow-sm backdrop-blur-sm">
           <TransactionFilterBar 
             keyPrefix={`budget_${budgetId}`} 
             include={visibleFilters as any} 
           />
        </div>

        <div className="min-h-100 flex flex-col justify-between">
           <TransactionList 
             transactions={transactions} 
             isLoading={isLoading}
             readOnly={isCompleted} 
             onEdit={(params) => setEditingTransactionParams(params)} // POPRAWKA: Przekazanie onEdit
             onToggleSelection={handleToggleSelection}
             selectedIds={selectedIds}
           />
           <PaginationBar 
             currentPage={pagination.pageNumber} totalPages={pagination.totalPages} 
             onPageChange={onPageChange} isLoading={isLoading} 
             hasNextPage={pagination.hasNextPage} hasPreviousPage={pagination.hasPreviousPage} 
           />
        </div>
      </div>

      {/* EDIT BUDGET DIALOG */}
      {!isCompleted && (
        <Dialog open={isEditBudgetOpen} onOpenChange={setIsEditBudgetOpen}>
          <DialogContent className="sm:max-w-125 p-6 overflow-y-auto max-h-[90vh]">
            <DialogHeader><DialogTitle>{t("budgets:form.title.edit")}</DialogTitle></DialogHeader>
            <UpdateBudgetForm budgetId={budgetId} onSuccess={() => { setIsEditBudgetOpen(false); refreshAll(); }} />
          </DialogContent>
        </Dialog>
      )}

      {/* POPRAWKA: Dialog edycji transakcji */}
      <Dialog 
        open={!!editingTransactionParams} 
        onOpenChange={(open) => !open && setEditingTransactionParams(null)}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {t("transactions:form.title.edit")}
            </DialogTitle>
          </DialogHeader>
          
          {editingTransactionParams && (
            <UpdateTransactionForm 
              walletId={editingTransactionParams.walletId}
              transactionId={editingTransactionParams.transactionId}
              onSuccess={() => {
                setEditingTransactionParams(null);
                refreshAll();
              }}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* INNE DIALOGI - bez zmian */}
      <CompleteBudgetDialog 
        open={isCompleteDialogOpen}
        onOpenChange={setIsCompleteDialogOpen}
        onConfirm={handleCompleteConfirm}
        isLoading={isUpdatingStatus}
      />

      <DeleteBudgetDialog 
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        budgetName={budget?.name ?? undefined}
        onConfirm={handleDeleteBudget}
        isLoading={isDeletingBudget}
      />
    </div>
  );
};