"use client";
import { getAuth } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Separator } from "../ui/separator";
import { DASHBOARD_TOPICS } from "@/constants";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { ChevronDownIcon, CreditCardIcon, LogOutIcon } from "lucide-react";

export const DashboardSidebar = () => {
  const { state } = useSidebar();

  return (
    <Sidebar>
      <DashboardSidebarHeader />
      <Separator className="border-gray-200 bg-gray-200" />
      <DashboardSidebarContent />
      <DashboardSidebarFooter />
    </Sidebar>
  );
};

const DashboardSidebarHeader = () => {
  return (
    <SidebarHeader className="h-[50px] flex flex-row items-center justify-between">
      <Link href="/" className="flex items-center gap-2 w-fit">
        <Image
          src="/logo.svg"
          alt="Logo"
          width={40}
          height={40}
          className="w-5 h-5 object-contain"
        />
        <span className="text-dark-text font-medium">Study Management</span>
      </Link>
    </SidebarHeader>
  );
};

const DashboardSidebarContent = () => {
  const router = useRouter();
  return (
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupContent className="space-y-2.5">
          <SidebarGroupLabel className="text-light-text text-sm">
            All Tools
          </SidebarGroupLabel>
          {DASHBOARD_TOPICS.map((item) => (
            <SidebarMenuItem key={item.id} className="list-none">
              <SidebarMenuButton
                onClick={() => router.push(item.href)}
                className="flex items-center gap-2 py-[18px] bg-dark-text hover:bg-dark-text/90 active:bg-dark-text active:text-white text-white hover:text-white cursor-pointer"
              >
                {item.title}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  );
};

const DashboardSidebarFooter = () => {
  const auth = getAuth();
  const router = useRouter();
  if (!auth.isAuthorized) return;

  const handleLogout = () => {
    authClient.signOut(
      {},
      {
        onSuccess: () => {
          router.push("/");
        },
      }
    );
  };

  return (
    <SidebarFooter>
      <DropdownMenu>
        <DropdownMenuTrigger
          asChild
          className="rounded-lg border border-border/10 p-3 gap-2 w-full flex items-center justify-between bg-primary hover:bg-primary/80 overflow-hidden"
        >
          <div className="flex flex-col gap-2 w-full">
            <div className="flex items-center justify-between gap-2">
              <Avatar>
                <AvatarImage
                  src={auth.user.image ?? ""}
                  alt="User Profile Image"
                />
                <AvatarFallback>
                  {auth.user.name.substring(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col gap-0.5 text-left overflow-hidden flex-1 min-w-0">
                <p className="text-sm truncate text-white w-full">
                  {auth.user.name}
                </p>
                <p className="text-xs truncate text-white w-fit">
                  {auth.user.email}
                </p>
              </div>
              <ChevronDownIcon className="size-4 shrink-0 text-white" />
            </div>
            <Button asChild variant="secondary">
              Get Subscription
            </Button>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" side="right" className="w-72">
          <DropdownMenuLabel>
            <div className="flex flex-col gap-1">
              <span className="font-medium truncate">{auth.user.name}</span>
              <span className="text-sm font-normal text-muted-foreground truncate">
                {auth.user.email}
              </span>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="cursor-pointer flex items-center justify-between">
            Billing
            <CreditCardIcon className="sze-4" />
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={handleLogout}
            className="cursor-pointer flex items-center justify-between"
          >
            Logout
            <LogOutIcon className="sze-4" />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarFooter>
  );
};
