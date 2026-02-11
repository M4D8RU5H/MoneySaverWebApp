import { Moon, Sun, User, LogOut, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { SidebarContent } from "./Sidebar";
import { useAccount } from "@/features/account/hooks/api/useAccount";

export const TopBar = () => {
  const { t } = useTranslation(["common", "auth"]);
  const navigate = useNavigate();
  const { data: user } = useAccount();

  const toggleTheme = () => document.documentElement.classList.toggle('dark');

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.info(t("auth:login.logged_out", { defaultValue: "Wylogowano pomyślnie" }));
    navigate("/login");
  };

  const formatUserEmail = (email?: string | null) => {
    if (!email) return "";
    const maxLength = 25;
    return email.length > maxLength ? `${email.substring(0, maxLength)}...` : email;
  };

  const handleProfileClick = () => {
    navigate("/settings");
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
        </div>

        <div className="h-10 w-px bg-border mx-1 hidden xs:block" />

        {/* User Profile Section */}
        <div className="flex items-center gap-3 sm:gap-5 pl-1">
          {/* Email Text - Clickable to Settings */}
          <div 
            className="text-right hidden lg:block leading-tight cursor-pointer hover:opacity-80 transition-opacity"
            onClick={handleProfileClick}
            title={user?.email ?? ""} 
          >
            <p className="text-[15px] font-semibold whitespace-nowrap">
              {formatUserEmail(user?.email)}
            </p>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-3 bg-muted/40 p-1.5 rounded-full border border-border/60 shadow-sm">
            {/* User Icon - Clickable to Settings */}
            <div 
              onClick={handleProfileClick}
              className="size-8 rounded-full bg-primary flex items-center justify-center shadow-md cursor-pointer hover:bg-primary/90 transition-colors"
            >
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