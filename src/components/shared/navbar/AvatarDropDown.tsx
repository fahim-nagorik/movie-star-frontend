"use client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  CircleUserRound,
  LogOut,
} from "lucide-react";

import { useRouter } from "next/navigation";
import { logOut } from "@/services/auth/logOut";
import { useHydrateUser } from "@/hooks/useHydrateUser";
import { toast } from "sonner";

export function AvatarDropDown() {
  const router = useRouter();
  const { user, clearUser } = useHydrateUser();

  const handleLogout = async () => {
    const result = await logOut();
    if (result.success) {
      clearUser();
      toast.success(result.message);
      router.push("/");
    }
  };

  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex cursor-pointer items-center justify-center w-full h-full bg-muted rounded-full">
          <CircleUserRound className="w-7 h-7 text-primary" />
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
        side="bottom"
        align="end"
        sideOffset={4}
      >
        <DropdownMenuLabel className="flex flex-col gap-0.5">
          <span className="uppercase text-foreground">{user?.name}</span>
          <span className="text-xs text-muted-foreground">{user?.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem
            className="cursor-pointer"
            onClick={() => router.push("/dashboard")}
          >
            Dashboard
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          className="cursor-pointer"
          onClick={handleLogout}
        >
          <LogOut /> <span>Log Out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
