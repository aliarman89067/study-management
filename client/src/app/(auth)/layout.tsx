"use client";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { ReactNode } from "react";

const AuthLayout = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  return (
    <div className="relative flex items-center justify-center w-full min-h-screen px-2 py-10 sm:p-10 md:p-6 bg-white">
      <Button
        onClick={() => router.push("/")}
        className="absolute top-3 left-3 text-white flex"
      >
        <ChevronLeft className="size-4" />
        Back
      </Button>
      <div className="relative w-full max-w-sm lg:max-w-3xl z-10">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
