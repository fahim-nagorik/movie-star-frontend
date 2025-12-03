import LoginForm from "@/components/modules/auth/LoginForm";
import React from "react";

interface LoginPageProps {
  searchParams?: Promise<{ redirect?: string; cleanup?: string }>;
}

const LoginPage = async ({ searchParams }: LoginPageProps) => {
  const params = await searchParams;
  const { redirect, cleanup } = params || {};

  return (
    <LoginForm redirect={redirect as string} cleanup={cleanup as string} />
  );
};

export default LoginPage;
