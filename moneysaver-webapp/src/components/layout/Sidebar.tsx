import { NavLink } from "react-router-dom";
import { LayoutDashboard, Wallet, ArrowLeftRight, PieChart, Settings, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

const NAVIGATION_GROUPS = [
  {
    title: "menu",
    items: [
      { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
      { icon: ArrowLeftRight, label: "Transactions", path: "/transactions" },
      { icon: Wallet, label: "Wallets", path: "/wallets" },
      { icon: PieChart, label: "Budgets", path: "/budgets" },
      { icon: PieChart, label: "Kategorie transakcji", path: "/transaction-categories" },
    ]
  },
  {
    title: "settings",
    items: [
      { icon: Settings, label: "settings", path: "/settings" },
      { icon: ShieldCheck, label: "security", path: "/security" },
    ]
  }
];

// 1. SidebarContent jako osobny komponent eksportowany
export const SidebarContent = () => {
  const { t } = useTranslation("common");

  return (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground">
      <div className="h-20 flex items-center px-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3.5">
          <div className="bg-primary size-10 rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Wallet className="size-6 text-primary-foreground" />
          </div>
          <span className="font-extrabold text-xl tracking-tight">MoneySaver</span>
        </div>
      </div>

      <nav className="flex-1 p-5 space-y-10 overflow-y-auto custom-scrollbar">
        {NAVIGATION_GROUPS.map((group) => (
          <div key={group.title} className="space-y-3">
            <h4 className="px-3 text-xs font-black uppercase tracking-[0.2em] text-sidebar-foreground/50">
              {t(`nav.groups.${group.title}`, { defaultValue: group.title })}
            </h4>
            
            <div className="space-y-1.5">
              {group.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => cn(
                    "group flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 text-[15px] mb-1",
                    isActive 
                      ? "bg-sidebar-primary/10 text-sidebar-primary font-bold ring-1 ring-sidebar-primary/25" 
                      : "text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  )}
                >
                  <item.icon className={cn(
                    "size-5.5 transition-colors",
                    "group-hover:text-sidebar-foreground"
                  )} />
                  <span className="flex-1">
                    {t(`nav.${item.label}`, { defaultValue: item.label })}
                  </span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>
      
      <div className="p-5 mt-auto">
        <div className="bg-sidebar-accent/40 rounded-2xl p-5 border border-sidebar-border/50">
          <p className="text-xs font-black text-sidebar-foreground/40 uppercase tracking-wider mb-3">
            Status Systemu
          </p>
          <div className="flex items-center gap-3.5">
            <div className="relative flex size-2.5">
              <div className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <div className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
            </div>
            <span className="text-sm font-semibold text-sidebar-foreground/90">
              Operacyjny
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 2. Główny Sidebar (Desktopowy)
export const Sidebar = () => {
  return (
    <aside className="hidden lg:flex w-72 border-r border-sidebar-border flex-col h-full shrink-0">
      <SidebarContent />
    </aside>
  );
};