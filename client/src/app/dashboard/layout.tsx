import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardSidebarTrigger } from "@/components/dashboard/sidebar-trigger";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ReactNode } from "react";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  return (
    <SidebarProvider>
      <main className="flex gap-2 w-full">
        <DashboardSidebar />
        <div className="flex flex-col w-full pt-2">
          <DashboardSidebarTrigger />
          {children}
        </div>
      </main>
    </SidebarProvider>
  );
};

export default DashboardLayout;
