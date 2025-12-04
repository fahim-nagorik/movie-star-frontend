"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Film, Home, LogOut } from "lucide-react";
import { logOut } from "@/services/auth/logOut";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { ThemeToggle } from "@/components/shared/theme/ThemeToggle";
import { useHydrateUser } from "@/hooks/useHydrateUser";

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useHydrateUser();

  const handleLogout = async () => {
    const result = await logOut();
    if (result.success) {
      toast.success(result.message);
      router.push("/");
    }
  };

  const menuItems = [
    {
      title: "Dashboard",
      href: "/dashboard/admin",
      icon: Home,
    },
    {
      title: "Movies",
      href: "/dashboard/admin/movies",
      icon: Film,
    },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 border-r bg-card">
      <div className="flex h-full flex-col p-4">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
          <p className="text-sm text-muted-foreground">{user?.email}</p>
        </div>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  className={`w-full justify-start ${
                    isActive ? "bg-accent text-accent-foreground" : ""
                  }`}
                >
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.title}
                </Button>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-2">
          <Link href="/">
            <Button variant="ghost" className="w-full justify-start">
              <Home className="mr-2 h-4 w-4" />
              Go to Home
            </Button>
          </Link>
          <div className="flex items-center justify-between px-2 py-1">
            <span className="text-sm text-muted-foreground">Theme</span>
            <ThemeToggle />
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start text-destructive"
            onClick={handleLogout}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>
    </aside>
  );
}

