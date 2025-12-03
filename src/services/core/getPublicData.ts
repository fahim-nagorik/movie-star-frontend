"use server";

import { config } from "@/config/envConfig";

export const getPublicData = async (url: string) => {
  try {
    const res = await fetch(`${config.backend.baseUrl}/${url}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    const result = await res.json();

    return result.data;
  } catch (error: any) {
    console.error("Error fetching public data:", error);
    return [];
  }
};

