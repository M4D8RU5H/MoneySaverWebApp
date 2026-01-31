import { Search, Bell, Moon, Sun, User, LogOut, Menu } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { SidebarContent } from "./Sidebar";

export const TopBar = () => {
  const { t } = useTranslation(["common", "auth"]);
  const navigate = useNavigate();

  const toggleTheme = () => document.documentElement.classList.toggle('dark');

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.info(t("auth:login.logged_out", { defaultValue: "Wylogowano pomyślnie" }));
    navigate("/login");
  };

  return (
    <header className="h-20 border-b border-border bg-card/50 backdrop-blur-md px-4 sm:px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4 flex-1">
        {/* Mobile Menu Trigger */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="size-11 text-sidebar-foreground/60">
                <Menu className="size-8" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-72 border-none">
              <SidebarContent />
            </SheetContent>
          </Sheet>
        </div>

        {/* Search Section - ukryty na bardzo małych ekranach */}
        <div className="hidden md:flex items-center w-full max-w-md group">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-sidebar-foreground/40 group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder={t("common:nav.search_placeholder", { defaultValue: "Szukaj..." })} 
              className="h-12 pl-12 text-base bg-background/50 border-none ring-1 ring-border focus-visible:ring-2 focus-visible:ring-primary/50 transition-all rounded-xl"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {/* Actions Section */}
        <div className="flex items-center gap-1 sm:gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleTheme} 
            className="size-11 text-sidebar-foreground/60 hover:text-primary transition-colors rounded-xl"
          >
            <Sun className="size-8 dark:hidden" />
            <Moon className="size-8 hidden dark:block" />
          </Button>
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="size-11 text-sidebar-foreground/60 relative hover:text-primary transition-colors rounded-xl"
          >
            <Bell className="size-7" />
            <span className="absolute top-2.5 right-2.5 size-2.5 bg-destructive rounded-full border-2 border-background" />
          </Button>
        </div>

        <div className="h-10 w-px bg-border mx-1 hidden xs:block" />

        {/* User Profile Section */}
        <div className="flex items-center gap-3 sm:gap-5 pl-1">
          <div className="text-right hidden lg:block leading-tight">
            <p className="text-[15px] font-semibold whitespace-nowrap">Jan Kowalski</p>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Premium</p>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-3 bg-muted/40 p-1.5 rounded-full border border-border/60 shadow-sm">
            <div className="size-8 rounded-full bg-primary flex items-center justify-center shadow-md">
              <User className="size-5 text-primary-foreground" />
            </div>
            
            <button 
              onClick={handleLogout}
              className="size-8 flex items-center justify-center rounded-full text-sidebar-foreground/60 hover:bg-destructive/10 hover:text-destructive transition-all group"
              title={t("common:nav.logout")}
            >
              <LogOut className="size-5 group-hover:-translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};