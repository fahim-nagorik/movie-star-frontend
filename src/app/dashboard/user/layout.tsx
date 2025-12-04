"use client";

import { UserLayout } from "@/components/modules/dashboard/user/user-layout";

export default function UserDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <UserLayout>{children}</UserLayout>;
}

