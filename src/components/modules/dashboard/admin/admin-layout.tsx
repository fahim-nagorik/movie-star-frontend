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
  const { user, isLoading } = useHydrateUser();
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Don't check access until user data is loaded
    if (isLoading) {
      return;
    }

    const checkAccess = () => {
      if (user) {
        if (user.role !== "ADMIN") {
          router.push("/dashboard/user");
          toast.error("Access denied. Admin only.");
          setIsChecking(false);
        } else {
          setIsChecking(false);
        }
      } else {
        // If no user after loading, redirect to login
        router.push("/login");
        toast.error("Please login to access admin panel.");
        setIsChecking(false);
      }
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

  // If no user or not admin after loading, don't render (redirect is happening)
  if (!user || user.role !== "ADMIN") {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />
      <main className="ml-64 p-8">{children}</main>
    </div>
  );
}

