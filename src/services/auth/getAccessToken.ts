"use server";

import { config } from "@/config/envConfig";
import { cookies } from "next/headers";

export const getAccessToken = async () => {
  try {
    const refreshToken = (await cookies()).get("_mvst_rt_")?.value;
    
    if (!refreshToken) {
      return { success: false, message: "No refresh token found" };
    }

    const res = await fetch(`${config.backend.baseUrl}/auth/get-access-token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: refreshToken,
      },
    });

    const result = await res.json();

    if (result.success && result.data?.accessToken) {
      (await cookies()).set("_mvst_at_", result.data.accessToken, {
        secure: config.token.secure,
        httpOnly: config.token.accessHttpOnly,
        maxAge: config.token.accessMaxAge,
      });
    }

    return result;
  } catch (error: unknown) {
    if (error instanceof Error) {
      return { success: false, message: error.message };
    } else {
      return { success: false, message: "An unknown error occurred" };
    }
  }
};

