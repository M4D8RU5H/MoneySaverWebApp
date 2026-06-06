import { NavLink } from "react-router-dom";
import { PiggyBank, Tags, LayoutDashboard, Wallet, ArrowLeftRight, Settings, ShieldCheck, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

// Używamy "id", które odpowiada kluczom w pliku JSON
const NAVIGATION_GROUPS = [
  {
    id: "menu",
    items: [
      { icon: LayoutDashboard, id: "dashboard", path: "/dashboard" },
      { icon: ArrowLeftRight, id: "transactions", path: "/transactions" },
      { icon: Wallet, id: "wallets", path: "/wallets" },
      { icon: PiggyBank, id: "budgets", path: "/budgets" },
      { icon: Tags, id: "categories", path: "/categories" },
      { icon: BarChart3, id: "reports", path: "/reports" },
    ]
  },
  {
    id: "settings",
    items: [
      { icon: Settings, id: "profile", path: "/profile" },
      { icon: ShieldCheck, id: "security", path: "/security" },
    ]
  }
];

export const SidebarContent = () => {
  const { t } = useTranslation("common");

  return (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground">
      {/* Logo Section */}
      <div className="h-20 flex items-center px-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3.5">
          <div className="bg-primary size-10 rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Wallet className="size-6 text-primary-foreground" />
          </div>
          <span className="font-extrabold text-xl tracking-tight">MoneySaver</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-5 space-y-8 overflow-y-auto custom-scrollbar">
        {NAVIGATION_GROUPS.map((group) => (
          <div key={group.id} className="space-y-3">
            <h4 className="px-4 text-[11px] font-black uppercase tracking-wider text-sidebar-foreground/40">
              {t(`nav.groups.${group.id}`)}
            </h4>
            
            <div className="space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => cn(
                    "group flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 text-[14px]",
                    isActive 
                      ? "bg-primary/10 text-primary font-semibold ring-1 ring-primary/20" 
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  )}
                >
                  <item.icon className={cn(
                    "size-5 transition-colors",
                    "group-hover:text-primary"
                  )} />
                  <span className="flex-1">
                    {t(`nav.items.${item.id}`)}
                  </span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </div>
  );
};

export const Sidebar = () => {
  return (
    <aside className="hidden lg:flex w-72 border-r border-sidebar-border flex-col h-full shrink-0">
      <SidebarContent />
    </aside>
  );
};