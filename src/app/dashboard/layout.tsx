"use client";

import { useHydrateUser } from "@/hooks/useHydrateUser";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useHydrateUser();
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAccess = async () => {
      // Wait a bit for user to be hydrated
      await new Promise((resolve) => setTimeout(resolve, 100));
      
      if (!user) {
        // If no user, redirect to login
        router.push("/login");
        return;
      }

      setIsChecking(false);
    };

    checkAccess();
  }, [user, router]);

  if (isChecking || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
