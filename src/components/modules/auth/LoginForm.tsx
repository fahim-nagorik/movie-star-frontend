"use client";
import { loginUserSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect, useState } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { FieldValues, useForm } from "react-hook-form";
import { EyeClosed, EyeIcon } from "lucide-react";
import PrimaryButton from "@/components/shared/buttons/PrimaryButton";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loginUser } from "@/services/auth/login";
import { toast } from "sonner";
import AuthBottomPart from "./AuthBottomPart";

interface ILoginFormProps {
  redirect?: string;
  cleanup?: string;
}

const LoginForm = ({ redirect, cleanup }: ILoginFormProps) => {
  const [showPass, setShowPass] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(loginUserSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange",
  });

  const onSubmit = async (data: FieldValues) => {
    setIsLoading(true);

    try {
      const res = await loginUser(data);
      if (res.success) {
        const roleBasedPath = "/";

        const redirecUrl = redirect || roleBasedPath;

        router.push(redirecUrl);
        toast.success(res.message);
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(`Sign in failed`);
    } finally {
      setIsLoading(false);
    }
  };

  //check for clear user from local storage
  useEffect(() => {
    const shouldClearUser = cleanup === "true";
    if (shouldClearUser) {
      const redirectedUrl =
        `${process.env.NEXT_PUBLIC_BASE_URL}/login?redirect=${redirect}` ||
        "/login";

      router.push(redirectedUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [redirect]);

  return (
    <>
      <h1 className="text-base sm:text-lg font-bold uppercase text-gray-900 lg:text-2xl text-center">
        Sign In
      </h1>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex w-full flex-col gap-6 sm:gap-8 md:gap-10"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input placeholder="Enter your registered email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="relative">
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem className="relative">
                  <FormControl>
                    <div className="relative">
                      <Input
                        type={showPass ? "text" : "password"}
                        placeholder="Enter your password"
                        {...field}
                      />
                      <div
                        onClick={() => setShowPass(!showPass)}
                        className="text cursor-pointer absolute right-2 top-1/2 -translate-y-1/2 text-gray-800"
                      >
                        {showPass ? (
                          <EyeIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                        ) : (
                          <EyeClosed className="h-4 w-4 sm:h-5 sm:w-5" />
                        )}
                      </div>
                    </div>
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="absolute -top-5 sm:-top-6 flex w-full justify-end">
              <Link
                href={"/forget-password"}
                className="cursor-pointer text-xs sm:text-sm font-semibold text-blue-800 hover:text-blue-900 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
          </div>

          <PrimaryButton
            btnText="Sign In"
            loadingText="Signing In..."
            isLoading={isLoading}
            type="submit"
          />
        </form>
      </Form>

      <AuthBottomPart type="login" />
    </>
  );
};

export default LoginForm;

