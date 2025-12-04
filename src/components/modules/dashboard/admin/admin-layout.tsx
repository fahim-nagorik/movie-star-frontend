"use client";

import { useHydrateUser } from "@/hooks/useHydrateUser";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminSidebar } from "./admin-sidebar";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const { user } = useHydrateUser();
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAccess = async () => {
      // Wait a bit for user to be hydrated
      await new Promise((resolve) => setTimeout(resolve, 100));

      if (user) {
        if (user.role !== "ADMIN") {
          router.push("/dashboard/user");
          toast.error("Access denied. Admin only.");
        } else {
          setIsChecking(false);
        }
      } else {
        // If no user, redirect to login
        router.push("/login");
        toast.error("Please login to access admin panel.");
      }
    };

    checkAccess();
  }, [user, router]);

  if (isChecking || !user || user.role !== "ADMIN") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />
      <main className="ml-64 p-8">{children}</main>
    </div>
  );
}

