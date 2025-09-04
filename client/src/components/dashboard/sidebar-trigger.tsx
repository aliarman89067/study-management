"use client";
import { PanelLeftCloseIcon, PanelLeftIcon } from "lucide-react";
import { Button } from "../ui/button";
import { useSidebar } from "../ui/sidebar";

export const DashboardSidebarTrigger = () => {
  const { state, toggleSidebar, isMobile } = useSidebar();
  return (
    <Button variant="outline" className="size-9" onClick={toggleSidebar}>
      {state === "collapsed" || isMobile ? (
        <PanelLeftIcon className="size-4" />
      ) : (
        <PanelLeftCloseIcon className="size-4" />
      )}
    </Button>
  );
};
