"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Card, CardContent } from "@/components/ui/card";
import CatAnimation from "../../../public/animations/Loader cat.json";
import LottiFiles from "react-lottie-player";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { OctagonAlertIcon } from "lucide-react";
import { toast } from "sonner";

interface Props {
  email: string;
}

export const EmailVerifyView = ({ email }: Props) => {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [code, setCode] = useState("");

  const handleVerify = async () => {
    try {
      setIsPending(true);
      await authClient.emailOtp.verifyEmail(
        {
          email,
          otp: code,
        },
        {
          onSuccess: () => {
            router.replace("/dashboard");
          },
          onError: ({ error }) => {
            setError(error.message);
          },
        }
      );
    } catch (error) {
      console.log(error);
      setError("Something went wrong. Please try again later.");
    } finally {
      setIsPending(false);
    }
  };

  const handleResend = async () => {
    try {
      setIsPending(true);
      await authClient.emailOtp.sendVerificationOtp(
        {
          email,
          type: "email-verification",
        },
        {
          onSuccess: () => {
            toast.message(
              "Verification Code sended. Please check your inbox or spam folder."
            );
          },
          onError: ({ error }) => {
            setError(error.message);
          },
        }
      );
    } catch (error) {
      console.log(error);
      setError("Something went wrong. Please try again later.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Card className="p-0 border-l border-gray-200 shadow-none">
      <CardContent className="grid grid-cols-1 lg:grid-cols-[1fr_0.9fr] p-0">
        <div className="flex flex-col gap-6 p-6 lg:p-8">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-2xl font-bold text-dark-text">
              Email Verification
            </h1>
            <p className="text-balance text-dark-text">
              Go to <span className="font-semibold">{email}</span>. If you don't
              see the email, check your spam folder or resend the verification
              code.
            </p>
          </div>
          <div className="w-full h-full flex items-center justify-center">
            <InputOTP maxLength={6} onChange={(value) => setCode(value)}>
              <InputOTPGroup>
                <InputOTPSlot index={0} className="border-primary" />
                <InputOTPSlot index={1} className="border-primary" />
                <InputOTPSlot index={2} className="border-primary" />
                <InputOTPSlot index={3} className="border-primary" />
                <InputOTPSlot index={4} className="border-primary" />
                <InputOTPSlot index={5} className="border-primary" />
              </InputOTPGroup>
            </InputOTP>
          </div>
          {!!error && (
            <Alert className="bg-destructive/10 border-none">
              <OctagonAlertIcon className="h-4 w-4 !text-destructive" />
              <AlertTitle>{error}</AlertTitle>
            </Alert>
          )}
          <Button
            disabled={isPending}
            onClick={handleVerify}
            className="w-full"
          >
            Verify
          </Button>
          <div className="after:border-border after:border-t relative text-center text-sm after:absolute after:z-0 after:inset-0 after:top-1/2 ">
            <span className="bg-card text-muted-foreground relative z-10 px-2">
              Didn't get the code?
            </span>
          </div>
          <Button
            variant="outline"
            disabled={isPending}
            onClick={handleResend}
            className="w-full"
          >
            Resend
          </Button>
        </div>
        <div className="bg-white border-l border-r border-gray-200 rounded-r-2xl translate-x-1 relative overflow-hidden hidden lg:flex flex-col gap-y-4 items-center justify-center">
          <LottiFiles animationData={CatAnimation} loop play className="w-72" />
        </div>
      </CardContent>
    </Card>
  );
};
