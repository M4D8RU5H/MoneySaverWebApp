import { Wallet, ArrowUpRight, ArrowDownRight, CreditCard, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

export const DashboardOverview = () => {
  useTranslation(["dashboard", "common"]);

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header Section - Stacked on mobile, side-by-side on sm+ */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm lg:text-base text-muted-foreground">Witaj z powrotem! Oto podsumowanie Twoich finansów.</p>
        </div>
        <Button className="w-full sm:w-auto gap-2 shadow-lg shadow-primary/20 h-11 px-5">
          <Plus className="size-5" />
          Dodaj transakcję
        </Button>
      </div>

      {/* Stats Grid - 1 col mobile, 2 cols tablet, 4 cols desktop */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title="Suma oszczędności" 
          amount="24,500.00 PLN" 
          change="+2.5%" 
          trend="up"
          icon={Wallet} 
        />
        <StatsCard 
          title="Przychody (miesiąc)" 
          amount="8,200.00 PLN" 
          change="+12%" 
          trend="up"
          icon={ArrowUpRight} 
        />
        <StatsCard 
          title="Wydatki (miesiąc)" 
          amount="3,150.40 PLN" 
          change="-4%" 
          trend="down"
          icon={ArrowDownRight} 
        />
        <StatsCard 
          title="Aktywne budżety" 
          amount="4 / 6" 
          change="W normie" 
          icon={CreditCard} 
        />
      </div>

      {/* Main Content Grid - Stacked mobile, 7-column layout on large screens */}
      <div className="grid gap-6 lg:grid-cols-7">
        {/* Placeholder na Wykres - Full width on mobile/tablet, spans 4 columns on desktop */}
        <Card className="col-span-1 lg:col-span-4 border-none shadow-sm bg-card/50">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Struktura wydatków</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px] lg:h-[400px] flex items-center justify-center border-2 border-dashed border-muted rounded-xl m-4 mt-0">
            <p className="text-muted-foreground text-sm italic text-center px-4">Miejsce na wykres (Recharts)</p>
          </CardContent>
        </Card>

        {/* Ostatnie transakcje - Spans 3 columns on desktop */}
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

const StatsCard = ({ title, amount, change, icon: Icon, trend }: any) => (
  <Card className="border-none shadow-sm bg-card/50 overflow-hidden">
    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
      <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      <div className="p-2 bg-primary/10 rounded-lg">
        <Icon className="size-4 text-primary" />
      </div>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold tracking-tight">{amount}</div>
      <div className={cn(
        "text-xs mt-2 font-bold inline-flex items-center px-2 py-0.5 rounded-full",
        trend === 'up' ? 'bg-emerald-500/10 text-emerald-500' : 
        trend === 'down' ? 'bg-destructive/10 text-destructive' : 
        'bg-muted text-muted-foreground'
      )}>
        {change}
      </div>
    </CardContent>
  </Card>
);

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