"use client";

import AuthNavbar from "@/components/shared/navbar/AuthNavbar";
import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useHydrateUser } from "@/hooks/useHydrateUser";

const AuthLayout = ({ children }: { children: ReactNode }) => {
  const { user, isLoading } = useHydrateUser();
  const router = useRouter();

  useEffect(() => {
    // Don't redirect while loading user data
    if (isLoading) {
      return;
    }

    // If user is logged in, redirect based on role
    if (user) {
      if (user.role === "ADMIN") {
        router.replace("/dashboard/admin/movies");
      } else {
        router.replace("/dashboard/user");
      }
    }
  }, [user, isLoading, router]);

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // If user is logged in, don't render auth pages (redirect is happening)
  if (user) {
    return null;
  }

  return (
    <div className="relative">
      <AuthNavbar />

      <main
        className="relative w-full h-full bg-cover bg-center"
        style={{
          backgroundImage: `url(/auth.webp)`,
        }}
      >
        {/* Dark Overlay to Make Text More Visible */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/40 z-10" />
        <div className="relative z-20 flex h-screen items-center justify-center mx-2 py-4">
          <div className="flex w-full max-w-sm flex-col items-center gap-4 sm:gap-6 rounded-xl bg-white/20 px-4 py-6 sm:px-5 sm:py-8 backdrop-blur-md md:max-w-md lg:max-w-xl lg:px-15 xl:max-w-2xl text-gray-900">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AuthLayout;
