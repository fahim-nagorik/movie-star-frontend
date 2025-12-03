"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface VerifyEmailStore {
  email: string;
  otp: string;
  setEmail: (email: string) => void;
  setOTP: (otp: string) => void;
}

export const useVerifyEmail = create<VerifyEmailStore>()(
  persist(
    (set) => ({
      email: "",
      otp: "",
      setEmail: (email: string) => set({ email }),
      setOTP: (otp: string) => set({ otp }),
    }),
    {
      name: "verify-email-storage",
    }
  )
);

