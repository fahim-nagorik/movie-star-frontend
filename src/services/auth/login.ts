"use server";

import { config } from "@/config/envConfig";
import { cookies } from "next/headers";
import { FieldValues } from "react-hook-form";
import { jwtDecode } from "jwt-decode";
import { IJwtPayload } from "@/app/types/jwt.type";

export const loginUser = async (userData: FieldValues) => {
  try {
    const res = await fetch(`${config.backend.baseUrl}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(userData),
    });

    const result = await res.json();
    if (result.success) {
      (await cookies()).set("_mvst_at_", result.data.accessToken, {
        secure: config.token.secure,
        httpOnly: config.token.accessHttpOnly,
        maxAge: config.token.accessMaxAge,
      });
      (await cookies()).set("_mvst_rt_", result.data.refreshToken, {
        secure: config.token.secure,
        httpOnly: config.token.refreshHttpOnly,
        maxAge: config.token.refreshMaxAge,
      });

      // Decode token to get user role for redirect
      try {
        const decoded = jwtDecode<IJwtPayload>(result.data.accessToken);
        result.userRole = decoded.role;
      } catch (decodeError) {
        // If decode fails, continue without role
        console.error("Failed to decode token:", decodeError);
      }
    }

    return result;
  } catch (error: unknown) {
    if (error instanceof Error) {
      return new Error(error.message);
    } else {
      return new Error("An unknown error occurred");
    }
  }
};

