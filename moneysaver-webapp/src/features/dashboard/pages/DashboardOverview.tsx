// src/features/dashboard/components/DashboardOverview.tsx
import { Wallet, ArrowUpRight, ArrowDownRight, CreditCard, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatsCard } from "@/components/ui/statscard";
import { useDashboardStats } from "../hooks/useDashboardStats";
import { cn } from "@/lib/utils";

export const DashboardOverview = () => {
  const { balance, cashFlow, budget, isLoading } = useDashboardStats();

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
            Dashboard
          </h1>
          <p className="text-sm lg:text-base text-muted-foreground">
            Witaj z powrotem! Oto podsumowanie Twoich finansów.
          </p>
        </div>
        <Button className="w-full sm:w-auto gap-2 shadow-lg shadow-primary/20 h-11 px-5">
          <Plus className="size-5" /> Dodaj transakcję
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title="Suma środków" 
          amount={balance?.formattedValue ?? "0.00"} 
          changePercentage={balance?.changePercentage}
          changeDescription="ostatnie 30 dni" 
          trend={balance?.trend}
          icon={Wallet}
          isLoading={isLoading}
        />

        <StatsCard 
          title="Przychody (ten miesiąc)" 
          amount={cashFlow?.income.formattedValue ?? "0.00"} 
          changePercentage={cashFlow?.income.changePercentage} 
          changeDescription="vs poprzed. mies."
          trend={cashFlow?.income.trend}
          icon={ArrowUpRight} 
          isLoading={isLoading}
        />

        <StatsCard 
          title="Wydatki (ten miesiąc)" 
          amount={cashFlow?.expense.formattedValue ?? "0.00"} 
          changePercentage={cashFlow?.expense.changePercentage} 
          changeDescription="vs poprzed. mies."
          trend={
            cashFlow?.expense.trend === 'up' ? 'down' : 
            cashFlow?.expense.trend === 'down' ? 'up' : 
            'neutral'
          } 
          icon={ArrowDownRight} 
          isLoading={isLoading}
        />

        <StatsCard 
          title="Budżety (łącznie)" 
          amount={budget?.formattedValue ?? "0 / 0"} 
          changePercentage={budget?.changePercentage} 
          changeDescription="wykorzystany limit"
          trend={budget?.trend}
          icon={CreditCard} 
          isLoading={isLoading}
        />
      </div>

      {/* Charts & Activity Grid */}
      <div className="grid gap-6 lg:grid-cols-7">
        <Card className="col-span-1 lg:col-span-4 border-none shadow-sm bg-card/50">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Struktura wydatków</CardTitle>
          </CardHeader>
          <CardContent className="h-75 lg:h-100 flex items-center justify-center border-2 border-dashed border-muted rounded-xl m-4 mt-0">
            <p className="text-muted-foreground text-sm italic text-center px-4">Miejsce na wykres (Recharts)</p>
          </CardContent>
        </Card>

        <Card className="col-span-1 lg:col-span-3 border-none shadow-sm bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold">Ostatnie transakcje</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs text-primary font-bold">Zobacz wszystkie</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              <TransactionItem title="Subskrypcja Netflix" category="Rozrywka" amount="-55.00" date="Dziś" />
              <TransactionItem title="Przelew: Wynagrodzenie" category="Praca" amount="+7,500.00" date="Wczoraj" isPositive />
              <TransactionItem title="Biedronka" category="Zakupy" amount="-120.40" date="21 Sty" />
              <TransactionItem title="Stacja Paliw Orlen" category="Transport" amount="-250.00" date="20 Sty" />
              <TransactionItem title="Starbucks" category="Gastronomia" amount="-18.50" date="19 Sty" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const TransactionItem = ({ title, category, amount, date, isPositive }: any) => (
  <div className="flex items-center justify-between group">
    <div className="flex items-center gap-3 overflow-hidden">
      <div className={cn(
        "size-10 rounded-xl flex items-center justify-center shrink-0 transition-colors",
        isPositive ? 'bg-emerald-500/10' : 'bg-secondary'
      )}>
        <IconComponent isPositive={isPositive} />
      </div>
      <div className="truncate">
        <p className="text-sm font-semibold truncate leading-none mb-1.5 group-hover:text-primary transition-colors">{title}</p>
        <p className="text-xs text-muted-foreground font-medium">{category}</p>
      </div>
    </div>
    <div className="text-right shrink-0 ml-3">
      <p className={cn("text-sm font-black", isPositive ? 'text-emerald-500' : 'text-foreground')}>
        {isPositive ? '+' : ''}{amount}
      </p>
      <p className="text-[10px] text-muted-foreground mt-1 uppercase font-black">{date}</p>
    </div>
  </div>
);

const IconComponent = ({ isPositive }: { isPositive: boolean }) => (
  <div className={cn("size-2 rounded-full", isPositive ? "bg-emerald-500" : "bg-primary/40")} />
);