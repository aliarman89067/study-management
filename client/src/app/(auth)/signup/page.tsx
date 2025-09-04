"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { Card, CardContent } from "@/components/ui/card";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertTitle } from "@/components/ui/alert";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Eye, EyeOffIcon, OctagonAlertIcon } from "lucide-react";
// import { FaGithub, FaGoogle } from "react-icons/fa6";
import CatAnimation from "../../../../public/animations/Loader cat.json";
import LottiFiles from "react-lottie-player";
import { authClient } from "@/lib/auth-client";
import { GoogleLogin } from "@react-oauth/google";
import { getAuth } from "@/lib/utils";

const SignUpPage = () => {
  const router = useRouter();
  const params = new URLSearchParams(location.search);
  const redirectUrl = params.get("redirect_url");
  const { isAuthorized, isPending: authPending } = getAuth();

  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [togglePassword, setTogglePassword] = useState({
    password: false,
    confirmPassword: false,
  });

  useEffect(() => {
    if (!authPending && isAuthorized) {
      router.push("/dashboard");
      return;
    }
  }, [authPending]);

  const formSchema = z
    .object({
      name: z.string().min(1, { message: "Name is required!" }),
      email: z.string().email({ message: "Email is required!" }),
      password: z
        .string()
        .min(8, { message: "Password needs to be atleast 8 characters long!" }),
      confirmPassword: z
        .string()
        .min(1, { message: "Confirm Password is required!" }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Passwords don't match",
      path: ["confirmPassword"],
    });

  type formSchemaType = z.infer<typeof formSchema>;

  const form = useForm<formSchemaType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const handleGoogle = async (credential: string | undefined) => {
    if (!credential) return;
    try {
      setIsPending(true);
      await authClient.signIn.social(
        {
          provider: "google",
          idToken: {
            token: credential,
          },
        },
        {
          onSuccess: () => {
            router.replace("/");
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

  const onSubmit = async (values: formSchemaType) => {
    setError(null);
    setIsPending(true);
    try {
      await authClient.signUp.email(
        {
          name: values.name,
          email: values.email,
          password: values.password,
        },
        {
          onSuccess: async () => {
            await authClient.emailOtp.sendVerificationOtp(
              {
                type: "email-verification",
                email: values.email,
              },
              {
                onSuccess: () => {
                  router.push(`/verify-email/${values.email}`);
                },
                onError: ({ error }) => {
                  setError(error.message || "");
                },
              }
            );
          },
          onError: ({ error }) => {
            setError(error.message || "");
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

  const getVisiblity = (type: "password" | "confirmPassword") => {
    return togglePassword[type] ? "text" : "password";
  };

  const handleTogglePassword = (type: "password" | "confirmPassword") => {
    setTogglePassword((prev) => ({
      ...prev,
      [type]: togglePassword[type] ? false : true,
    }));
  };

  return (
    <Card className="p-0 border-l border-gray-200 shadow-none">
      <CardContent className="grid grid-cols-1 lg:grid-cols-[1fr_0.9fr] p-0">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="p-6 lg:p-8">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center text-center">
                <h1 className="text-dark-text text-2xl font-bold">
                  Let&apos;s Get Started
                </h1>
                <p className="text-dark-text text-balance">
                  Create your account.
                </p>
              </div>
              <div className="grid gap-3">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-dark-text">Name</FormLabel>
                      <FormControl>
                        <Input type="text" placeholder="John Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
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
                            className="absolute top-1/2 -translate-y-1/2 right-1"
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
              <Button disabled={isPending} type="submit" className="w-full">
                Sign up
              </Button>
              <div className="after:border-border after:border-t relative text-center text-sm after:absolute after:z-0 after:inset-0 after:top-1/2 ">
                <span className="bg-card text-muted-foreground relative z-10 px-2">
                  Or continue with
                </span>
              </div>
              <GoogleLogin
                onSuccess={(credentialResponse) => {
                  handleGoogle(credentialResponse.credential);
                }}
                onError={() => {
                  console.log("Signup Failed");
                }}
              />
              {/* <div className="grid grid-cols-2 gap-4">
                <Button
                  // onClick={() => onSocial("google")}
                  disabled={isPending}
                  variant="outline"
                  type="button"
                  className="w-full cursor-pointer"
                >
                  <FaGoogle className="text-dark-text" />
                </Button>
                <Button
                  // onClick={() => onSocial("github")}
                  disabled={isPending}
                  variant="outline"
                  type="button"
                  className="w-full cursor-pointer"
                >
                  <FaGithub className="text-dark-text" />
                </Button>
              </div> */}
              <div className="text-center text-sm text-dark-text">
                Already have an account?{" "}
                <Link
                  href={
                    redirectUrl
                      ? `/login?redirect_url=${redirectUrl}`
                      : "/login"
                  }
                  className="underline underline-offset-4 text-dark-text"
                >
                  Sign in
                </Link>
              </div>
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

export default SignUpPage;
