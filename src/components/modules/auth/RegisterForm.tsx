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
import AuthBottomPart from "./AuthBottomPart";
import { useVerifyEmail } from "@/stores/verifyEmail";

const RegisterForm = () => {
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { setEmail } = useVerifyEmail();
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
        toast.success(res?.message || "Registration successful! Please verify your email.");
        setEmail(data.email);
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
      <h1 className="text-base sm:text-lg font-bold uppercase text-gray-900 lg:text-2xl text-center">
        Register
      </h1>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex w-full flex-col gap-4 sm:gap-5"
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
                        className="text cursor-pointer absolute right-2 top-1/2 -translate-y-1/2 text-gray-800"
                      >
                        {showPass ? <EyeIcon className="h-4 w-4 sm:h-5 sm:w-5" /> : <EyeClosed className="h-4 w-4 sm:h-5 sm:w-5" />}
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
                        className="text cursor-pointer absolute right-2 top-1/2 -translate-y-1/2 text-gray-800"
                      >
                        {showConfirmPass ? <EyeIcon className="h-4 w-4 sm:h-5 sm:w-5" /> : <EyeClosed className="h-4 w-4 sm:h-5 sm:w-5" />}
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
    </>
  );
};

export default RegisterForm;

