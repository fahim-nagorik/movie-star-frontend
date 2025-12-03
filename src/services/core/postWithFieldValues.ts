"use server";

import { config } from "@/config/envConfig";
import { FieldValues } from "react-hook-form";

export const postWithFieldValues = async (
  userData: FieldValues,
  url: string
) => {
  try {
    const res = await fetch(`${config.backend.baseUrl}/${url}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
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

