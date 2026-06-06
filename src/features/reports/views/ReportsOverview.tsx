"use client";

import { PieChart as PieIcon, LayoutDashboard } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TransactionFilterBar } from "@/features/transactions/components/TransactionFilterBar";
import { CashFlowSummary } from "../components/CashFlowSummary";
import { CashFlowTrendsChart } from "../components/CashFlowTrendsChart";
import { CategoryStructureChart } from "../components/CategoryStructureChart";
import { useReportsOverview } from "../hooks/useReportsOverview";

export const ReportsOverview = () => {
  const { t } = useTranslation(["reports", "common"]);
  const { 
    activeTab, 
    setActiveTab, 
    summaryParams, 
    structureParams, 
    structureType 
  } = useReportsOverview();

  return (
    <div className="space-y-8 pb-10">
      <header>
        <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
          {t("reports:overview.title", "Raporty i analizy")}
        </h1>
        <p className="text-sm text-muted-foreground">
          {t("reports:overview.subtitle", "Przeglądaj trendy i strukturę swoich finansów.")}
        </p>
      </header>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid h-11 w-full max-w-100 grid-cols-2 p-1 bg-muted/50">
          <TabsTrigger value="overview" className="gap-2 text-xs font-bold uppercase tracking-wider">
            <LayoutDashboard className="size-3.5" />
            {t("reports:tabs.overview", "Przegląd")}
          </TabsTrigger>
          <TabsTrigger value="structure" className="gap-2 text-xs font-bold uppercase tracking-wider">
            <PieIcon className="size-3.5" />
            {t("reports:tabs.structure", "Struktura")}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="rounded-xl border bg-card/50 p-4 shadow-sm backdrop-blur-sm">
            <TransactionFilterBar 
              keyPrefix="rep_sum" 
              include={["date", "date:month", "date:presets", "date:range"]} 
            />
          </div>

          <CashFlowSummary params={summaryParams} />
          
          <div className="h-140">
            <CashFlowTrendsChart 
              params={summaryParams} 
              title={t("reports:charts.trends_title", "Trend przepływów pieniężnych")} 
            />
          </div>
        </TabsContent>

        <TabsContent value="structure" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="rounded-xl border bg-card/50 p-4 shadow-sm backdrop-blur-sm">
            <TransactionFilterBar 
              keyPrefix="rep_str" 
              typeMode="strict"
              include={["date", "date:month", "date:presets", "date:range", "type"]} 
            />
          </div>

          <div className="grid grid-cols-1">
            <CategoryStructureChart 
              key={`structure-${structureType}-${structureParams.fromDate}-${structureParams.toDate}`}
              type={structureType}
              params={structureParams}
              title={structureType === "Income" 
                ? t("reports:charts.structure_income", "Struktura przychodów") 
                : t("reports:charts.structure_expense", "Struktura wydatków")
              }
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};