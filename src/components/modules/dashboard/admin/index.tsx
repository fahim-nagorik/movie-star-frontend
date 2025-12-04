"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Film } from "lucide-react";
import Link from "next/link";

export function AdminDashboard() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to movies page by default
    router.push("/dashboard/admin/movies");
  }, [router]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4 text-foreground">Admin Dashboard</h1>
      <p className="text-muted-foreground mb-6">
        Welcome to the admin panel. Use the sidebar to navigate.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link href="/dashboard/admin/movies">
          <Button variant="outline" className="w-full h-24 flex flex-col gap-2">
            <Film className="h-6 w-6" />
            <span>Manage Movies</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}

