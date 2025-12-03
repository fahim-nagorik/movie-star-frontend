"use server";

import { cookies } from "next/headers";

export const logOut = async () => {
  (await cookies()).delete("_mvst_at_");
  (await cookies()).delete("_mvst_rt_");
  return { success: true, message: "Logged out successfully" };
};

