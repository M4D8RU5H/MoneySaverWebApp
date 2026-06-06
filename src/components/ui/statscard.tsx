"use client";

import { type LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

interface StatsCardProps {
  title: string;
  amount: string;
  changePercentage?: string;
  changeDescription?: string; 
  trend?: 'up' | 'down' | 'neutral';
  icon: LucideIcon;
  isLoading?: boolean;
  className?: string;
  // DODAŁEM VARIANT
  variant?: 'default' | 'destructive'; 
}

export const StatsCard = ({ 
  title, 
  amount, 
  changePercentage, 
  changeDescription,
  icon: Icon, 
  trend, 
  isLoading,
  className,
  variant = 'default', // Domyślna wartość
}: StatsCardProps) => {
  if (isLoading) return <StatsCardSkeleton className={className} />;

  // Dynamiczne klasy dla ikony w zależności od wariantu
  const iconWrapperStyles = variant === 'destructive' 
    ? "bg-destructive/10 text-destructive" 
    : "bg-primary/10 text-primary";

  return (
    <Card className={cn("border-none shadow-sm bg-card/50 overflow-hidden", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className={cn("p-2 rounded-lg transition-colors", iconWrapperStyles)}>
          <Icon className="size-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold tracking-tight">{amount}</div>
        
        {(changePercentage || changeDescription) && (
          <div className="flex items-center gap-2 mt-2">
            {changePercentage && (
              <div className={cn(
                "text-xs font-bold inline-flex items-center px-2 py-0.5 rounded-full",
                trend === 'up' ? 'bg-emerald-500/10 text-emerald-500' : 
                trend === 'down' ? 'bg-destructive/10 text-destructive' : 
                'bg-muted text-muted-foreground'
              )}>
                {changePercentage}
              </div>
            )}
            
            {changeDescription && (
              <span className="text-[10px] text-muted-foreground font-medium">
                {changeDescription}
              </span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const StatsCardSkeleton = ({ className }: { className?: string }) => (
  <Card className={cn("border-none shadow-sm bg-card/50", className)}>
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="size-8 rounded-lg" />
    </CardHeader>
    <CardContent>
      <Skeleton className="h-8 w-32 mb-2" />
      <Skeleton className="h-4 w-16 rounded-full" />
    </CardContent>
  </Card>
);