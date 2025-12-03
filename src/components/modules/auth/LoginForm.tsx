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
import { jwtDecode } from "jwt-decode";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
        const currUser: any = jwtDecode(res.data.accessToken);
        const roleBasedPath = "/dashboard";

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
      <CardHeader className="text-center space-y-3">
        <CardTitle className="text-2xl font-bold text-white">Sign In</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex w-full flex-col gap-5"
          >
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      placeholder="Enter your registered email"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="relative pt-3">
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
                          className="text cursor-pointer absolute right-2 top-1/2 -translate-y-1/2 text-black"
                        >
                          {showPass ? <EyeIcon /> : <EyeClosed />}
                        </div>
                      </div>
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="absolute -top-3 flex w-full justify-end">
                <Link
                  href={"/forget-password"}
                  className="cursor-pointer text-sm text-blue-400 hover:underline"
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
      </CardContent>
    </>
  );
};

export default LoginForm;

