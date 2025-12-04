"use client";

import { useHydrateUser } from "@/hooks/useHydrateUser";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useHydrateUser();
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Don't check access until user data is loaded
    if (isLoading) {
      return;
    }

    const checkAccess = () => {
      if (!user) {
        // If no user after loading, redirect to login
        router.push("/login");
        setIsChecking(false);
        return;
      }

      setIsChecking(false);
    };

    checkAccess();
  }, [user, isLoading, router]);

  // Show loading while fetching user data or checking access
  if (isLoading || isChecking) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // If no user after loading, don't render (redirect is happening)
  if (!user) {
    return null;
  }

  return <>{children}</>;
}
