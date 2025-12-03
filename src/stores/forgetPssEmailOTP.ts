"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ForgetPassEmailOTPStore {
  email: string;
  otp: string;
  setEmail: (email: string) => void;
  setOTP: (otp: string) => void;
}

export const useForgotPassEmailOTP = create<ForgetPassEmailOTPStore>()(
  persist(
    (set) => ({
      email: "",
      otp: "",
      setEmail: (email: string) => set({ email }),
      setOTP: (otp: string) => set({ otp }),
    }),
    {
      name: "forget-pass-email-otp-storage",
    }
  )
);

