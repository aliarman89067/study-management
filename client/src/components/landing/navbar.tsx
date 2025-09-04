"use client";
import Link from "next/link";
import Image from "next/image";
import { Button } from "../ui/button";
import { useEffect, useState } from "react";
import {
  CloudIcon,
  LoaderIcon,
  LucideIcon,
  MoonIcon,
  SunIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { getAuth } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export const Navbar = () => {
  const router = useRouter();
  const auth = getAuth();

  const [isEmailPending, setIsEmailPending] = useState(false);

  const [greeting, setGreeting] = useState<null | {
    greeting: string;
    icon: LucideIcon;
  }>(null);

  useEffect(() => {
    const getGreeting = () => {
      const hour = new Date().getHours();

      if (hour >= 5 && hour < 12) {
        return { greeting: "Good Morning", icon: SunIcon };
      } else if (hour >= 12 && hour < 18) {
        return { greeting: "Good Afternoon", icon: CloudIcon };
      } else if (hour >= 18 && hour < 22) {
        return { greeting: "Good Evening", icon: MoonIcon };
      } else {
        return { greeting: "Good Night", icon: MoonIcon };
      }
    };

    setGreeting(getGreeting());
  }, []);

  const handleVerify = async () => {
    if (!auth.isAuthorized) return;
    try {
      setIsEmailPending(true);
      await authClient.emailOtp.sendVerificationOtp(
        {
          email: auth.user.email,
          type: "email-verification",
        },
        {
          onSuccess: () => {
            router.push(`/verify-email/${auth.user.email}`);
          },
          onError: ({ error }) => {
            toast.error(error.message);
          },
        }
      );
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setIsEmailPending(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {auth.isAuthorized && !auth.isVerified && (
        <div className="h-7 w-full rounded-full bg-dark-text flex items-center justify-center text-center gap-1 mt-2">
          <p className="text-white text-sm text-center">
            Please verify your email to continue. It just take a minute.
          </p>{" "}
          <button
            disabled={isEmailPending}
            onClick={handleVerify}
            className="text-white bg-transparent p-0 border-none outline-none font-medium text-sm underline cursor-pointer"
          >
            {isEmailPending ? "Please wait...." : "Verify Now."}
          </button>
        </div>
      )}
      <div className="flex items-center justify-between w-full mt-4">
        <Link href="/">
          <Image src="/logo.svg" alt="Logo" width={35} height={35} />
        </Link>
        <div>
          {greeting && (
            <span className="text-dark-text text-base tracking-wide flex items-center gap-1">
              {greeting.greeting}
              <greeting.icon className="size-4" />
            </span>
          )}
        </div>
        {auth.isPending ? (
          <div className="bg-muted w-10 h-10 rounded-full flex items-center justify-center">
            <LoaderIcon className="text-gray-400 animate-spin size-5" />
          </div>
        ) : auth.isAuthorized ? (
          <ProfileDropdown />
        ) : (
          <Button onClick={() => router.push("/login")}>Login</Button>
        )}
      </div>
    </div>
  );
};

const ProfileDropdown = () => {
  const auth = getAuth();
  if (!auth.isAuthorized) return;
  const handleLogout = async () => {
    authClient.signOut(
      {},
      {
        onSuccess: () => {
          // TODO: handle private pages redirection after logout
        },
      }
    );
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Avatar className="w-10 h-10 shrink-0 cursor-pointer">
          <AvatarImage src={auth.user.image ?? ""} alt="Profile Image" />
          <AvatarFallback>{auth.user.name.substring(0, 2)}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <Link href="/dashboard">
          <DropdownMenuItem>Dashboard</DropdownMenuItem>
        </Link>
        <Link href="/profile">
          <DropdownMenuItem>Profile</DropdownMenuItem>
        </Link>
        <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
