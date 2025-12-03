"use client";

import { useCallback, useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { InputOTPForm } from "./InputOTPForm";
import { useForgotPassEmailOTP } from "@/stores/forgetPssEmailOTP";
import { toast } from "sonner";
import Link from "next/link";

import { postWithFieldValues } from "@/services/core/postWithFieldValues";
export default function VerifyOTPForm() {
  const { email, otp, setOTP } = useForgotPassEmailOTP();
  const [isSuspendedFailedEmail, setIsSuspendedFailedEmail] = useState(false);
  const [isSuspendedFailedOTP, setIsSuspendedFailedOTP] = useState(false);
  const router = useRouter();
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [countDownVal, setCountDownVal] = useState<number>(60);

  const handleOTPSend = useCallback(
    async function (curOTP: string) {
      setIsLoading(true);

      try {
        const payload = {
          email: email,
          otp: curOTP,
        };
        const res = await postWithFieldValues(
          payload,
          "auth/verify-forget-password-otp"
        );

        if (res.success) {
          setError("");
          toast.success(res.message);
          router.push("/reset-password");
        }

        if (!res.success) {
          setError(res.message);
          if (
            res.message ===
            "This account is suspended due to multiple failed attempts. Please try again later."
          ) {
            setIsSuspendedFailedOTP(true);
          }
          setOTP("");
        }
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    },
    [email, router, setOTP]
  );

  useEffect(() => {
    if (!otp) return;

    handleOTPSend(otp);
  }, [handleOTPSend, otp]);

  // Handle Resend opt
  const handleResendOTP = async () => {
    setIsLoading(true);

    try {
      const res = await postWithFieldValues(
        { email: email },
        "auth/send-forget-password-otp"
      );

      if (res.success) {
        toast.success(
          `${res.message}, Check your email for new 6 digits OTP code`
        );

        setCountDownVal(60);
        setError(res.data?.attemptLeft || "");
      } else {
        if (
          res.message ===
          "This account is suspended due to multiple failed attempts. Please try again later."
        ) {
          setIsSuspendedFailedEmail(true);
        }
        setError(res.message);
        setCountDownVal(0);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  // Count down timer
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (countDownVal > 0) {
      timer = setInterval(() => {
        setCountDownVal((prev) => prev - 1);
      }, 1000);
    }

    // Cleanup to clear the interval when the component unmounts or `countDownVal` reaches 0
    return () => {
      clearInterval(timer);
    };
  }, [countDownVal]);

  // Format countDownVal to always show two digits
  const formattedCountDownVal = String(countDownVal).padStart(2, "0");

  return (
    <>
      <div className="space-y-2 text-center">
        <h1 className="text-base sm:text-lg font-bold uppercase text-gray-900 lg:text-3xl">
          Forget Password !
        </h1>
        <p className="text-center text-[10px] sm:text-[11px] font-bold uppercase text-gray-800 lg:text-base">
          An email with a 6-digit verification code has been sent to{" "}
          <span className="text-gray-900 font-semibold lowercase break-all">{email?.toLowerCase()}</span>
        </p>
      </div>

      <div className="flex w-full flex-col gap-2">
        {/* OTP input in react */}

        <div className="flex w-full justify-center">
          <InputOTPForm
            isLoading={isLoading}
            setOTPAction={setOTP}
            isButtonBlocked={isSuspendedFailedOTP}
          />
        </div>

        {error && (
          <p className="text-xs text-destructive sm:text-sm md:text-base">{error}</p>
        )}
      </div>
      <div
        className={`flex items-center justify-center gap-2 flex-wrap ${
          isSuspendedFailedOTP ? "hidden" : ""
        }`}
      >
        <p className="text-[9px] sm:text-[10px] font-bold uppercase text-gray-900 md:text-sm">
          Send the code again 00:{formattedCountDownVal}
        </p>
        <div
          onClick={() => handleResendOTP()}
          className={`cursor-pointer text-[9px] sm:text-[10px] text-blue-800 hover:text-blue-900 transition-colors font-semibold  hover:underline md:text-sm ${
            countDownVal > 0 || isSuspendedFailedEmail ? "hidden" : ""
          }`}
        >
          Resend
        </div>
      </div>
      <div className="flex items-center justify-center gap-2 mt-3 sm:mt-4">
        <Link
          href="/login"
          className="cursor-pointer text-xs sm:text-sm font-bold uppercase text-blue-800 hover:text-blue-900 hover:underline"
        >
          Skip for now
        </Link>
      </div>
    </>
  );
}

