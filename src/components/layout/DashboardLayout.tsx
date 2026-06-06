import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar"; 
import { TopBar } from "./Topbar";

export const DashboardLayout = () => {
  return (
    <div className="flex h-screen w-full bg-background overflow-hidden text-foreground">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar />
        
        <main className="flex-1 overflow-y-auto bg-muted/20 custom-scrollbar">
          <div className="container mx-auto p-4 sm:p-6 lg:p-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};