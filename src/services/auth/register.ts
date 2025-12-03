"use server";

import { config } from "@/config/envConfig";
import { cookies } from "next/headers";
import { FieldValues } from "react-hook-form";

export const registerUser = async (userData: FieldValues) => {
  try {
    const res = await fetch(`${config.backend.baseUrl}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const result = await res.json();

    return result;
  } catch (error: unknown) {
    if (error instanceof Error) {
      return new Error(error.message);
    } else {
      return new Error("An unknown error occurred");
    }
  }
};

