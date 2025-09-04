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
import { Eye, EyeOffIcon, OctagonAlertIcon } from "lucide-react";
import { toast } from "sonner";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

interface Props {
  token: string;
}

export const ResetPasswordView = ({ token }: Props) => {
  const router = useRouter();

  const [togglePassword, setTogglePassword] = useState({
    password: false,
    confirmPassword: false,
  });
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [password, setPassword] = useState("");

  const formSchema = z
    .object({
      password: z.string().nonempty(),
      confirmPassword: z.string().nonempty(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Passwords don't match",
      path: ["confirmPassword"],
    });

  type FormSchemaType = z.infer<typeof formSchema>;

  const form = useForm<FormSchemaType>({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(formSchema),
  });

  const getVisiblity = (type: "password" | "confirmPassword") => {
    return togglePassword[type] ? "text" : "password";
  };

  const handleTogglePassword = (type: "password" | "confirmPassword") => {
    setTogglePassword((prev) => ({
      ...prev,
      [type]: togglePassword[type] ? false : true,
    }));
  };

  const onSubmit = async (values: FormSchemaType) => {
    try {
      setIsPending(true);
      await authClient.resetPassword(
        {
          newPassword: values.password,
          token,
        },
        {
          onSuccess: () => {
            router.replace("/login");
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
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="p-6 lg:p-8">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center text-center">
                <h1 className="text-2xl font-bold text-dark-text">
                  Reset Password
                </h1>
                <p className="text-balance text-dark-text">
                  Enter your new password below to reset your account. Make sure
                  it&apos;s strong and secure.
                </p>
              </div>
              <div className="grid gap-3">
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-dark-text">Password</FormLabel>
                      <FormControl>
                        <div className="relative flex">
                          <Input
                            type={getVisiblity("password")}
                            placeholder="*******"
                            {...field}
                          />
                          <Button
                            onClick={() => handleTogglePassword("password")}
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute top-1/2 -translate-y-1/2 right-1 text-dark-text"
                          >
                            {togglePassword["password"] ? (
                              <EyeOffIcon />
                            ) : (
                              <Eye />
                            )}
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="grid gap-3">
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-dark-text">
                        Confirm Password
                      </FormLabel>
                      <FormControl>
                        <div className="relative flex">
                          <Input
                            type={getVisiblity("confirmPassword")}
                            placeholder="*******"
                            {...field}
                          />
                          <Button
                            onClick={() =>
                              handleTogglePassword("confirmPassword")
                            }
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute top-1/2 -translate-y-1/2 right-1 text-dark-text"
                          >
                            {togglePassword["confirmPassword"] ? (
                              <EyeOffIcon />
                            ) : (
                              <Eye />
                            )}
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {!!error && (
                <Alert className="bg-destructive/10 border-none">
                  <OctagonAlertIcon className="h-4 w-4 !text-destructive" />
                  <AlertTitle>{error}</AlertTitle>
                </Alert>
              )}
              <Button disabled={isPending} className="w-full">
                Change Password
              </Button>
            </div>
          </form>
        </Form>
        <div className="bg-white border-l border-r border-gray-200 rounded-r-2xl translate-x-1 relative overflow-hidden hidden lg:flex flex-col gap-y-4 items-center justify-center">
          <LottiFiles animationData={CatAnimation} loop play className="w-72" />
        </div>
      </CardContent>
    </Card>
  );
};
