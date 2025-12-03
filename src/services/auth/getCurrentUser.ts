"use server";
import { jwtDecode } from "jwt-decode";
import { cookies } from "next/headers";

export const getCurrentUser = async () => {
  const accessToken = (await cookies()).get("_mvst_at_")?.value;

  let decodedData = null;
  if (accessToken) {
    try {
      decodedData = await jwtDecode(accessToken);
      return decodedData;
    } catch (error) {
      return null;
    }
  } else return null;
};

