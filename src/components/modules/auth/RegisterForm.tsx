"use client";
import { registrationSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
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
import { useRouter } from "next/navigation";
import { registerUser } from "@/services/auth/register";
import { toast } from "sonner";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import AuthBottomPart from "./AuthBottomPart";

const RegisterForm = () => {
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onChange",
  });

  const onSubmit = async (data: FieldValues) => {
    setIsLoading(true);

    const { confirmPassword, ...rest } = data;
    void confirmPassword;

    try {
      const res = await registerUser(rest);

      if (res?.success) {
        toast.success(res?.message);
        router.push("/verify-email");
      } else toast.error(res?.message);
    } catch (error) {
      console.log(error);
      toast.error(`User registration Failed`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <CardHeader className="text-center space-y-3">
        <CardTitle className="text-2xl font-bold text-white">
          Register
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex w-full flex-col gap-5"
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input placeholder="Username" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input placeholder="name@domain.com" {...field} />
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
                  <FormItem>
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
            </div>
            <div className="relative">
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showConfirmPass ? "text" : "password"}
                          placeholder="Confirm your password"
                          {...field}
                        />
                        <div
                          onClick={() => setShowConfirmPass(!showConfirmPass)}
                          className="text cursor-pointer absolute right-2 top-1/2 -translate-y-1/2 text-black"
                        >
                          {showConfirmPass ? <EyeIcon /> : <EyeClosed />}
                        </div>
                      </div>
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <PrimaryButton
              btnText="Register"
              loadingText="Registering..."
              isLoading={isLoading}
              type="submit"
            />
          </form>
        </Form>

        <AuthBottomPart type="register" />
      </CardContent>
    </>
  );
};

export default RegisterForm;

