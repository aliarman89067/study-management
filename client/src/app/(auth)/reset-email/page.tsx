"use client";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { zodResolver } from "@hookform/resolvers/zod";
import { OctagonAlertIcon } from "lucide-react";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import CatAnimation from "../../../../public/animations/Loader cat.json";
import LottiFiles from "react-lottie-player";
import z from "zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const ResetEmail = () => {
  const router = useRouter();

  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState("");

  const formSchema = z.object({
    email: z.email().nonempty(),
  });

  type FormSchemaType = z.infer<typeof formSchema>;

  const form = useForm<FormSchemaType>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (values: FormSchemaType) => {
    try {
      setIsPending(true);
      await authClient.requestPasswordReset(
        {
          email: values.email,
        },
        {
          onSuccess: () => {
            toast.success(
              "We've sent a password reset link to your email address. Please check your inbox."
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
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="p-6 lg:p-8">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center text-center">
                <h1 className="text-2xl font-bold text-dark-text">
                  Enter Account Email
                </h1>
                <p className="text-balance text-dark-text">
                  Enter your email address below and we'll send you a link to
                  reset your password.
                </p>
              </div>
              <div className="grid gap-3">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-dark-text">Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="email@example.com"
                          {...field}
                        />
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
              <Button type="submit" disabled={isPending} className="w-full">
                Reset Password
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

export default ResetEmail;
