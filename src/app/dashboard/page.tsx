"use client";

import { useHydrateUser } from "@/hooks/useHydrateUser";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useHydrateUser();

  useEffect(() => {
    if (user) {
      // Redirect based on role
      if (user.role === "ADMIN") {
        router.push("/dashboard/admin/movies");
      } else {
        router.push("/dashboard/user");
      }
    }
  }, [user, router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <p className="text-muted-foreground">Redirecting...</p>
      </div>
    </div>
  );
}

