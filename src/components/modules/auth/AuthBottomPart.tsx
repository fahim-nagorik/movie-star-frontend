import Link from "next/link";
import React from "react";

const AuthBottomPart = ({ type }: { type: string }) => {
  const isRegister = type === "register" ? "login" : "register";
  return (
    <div className="mt-6 sm:mt-8">
      <div className="w-full text-center my-3 text-xs sm:text-sm font-normal text-gray-900">
        <span>
          By clicking on {type === "register" ? "Register" : "sign in"}, you
          hereby agree to the{" "}
        </span>
        <Link
          href="/terms"
          className="text-blue-800 hover:text-blue-900 transition-colors font-semibold"
        >
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link
          href="/privacy"
          className="text-blue-800 hover:text-blue-900 transition-colors font-semibold"
        >
          Privacy Policy
        </Link>
        <span> of Movie Star</span>
      </div>

      <div className="flex items-center justify-center gap-2 flex-wrap">
        <p className="text-[10px] sm:text-[11px] font-semibold text-gray-900 md:text-xs lg:text-sm">
          {type === "register"
            ? "Already have an account?"
            : "Don't have an account?"}
        </p>
        <Link
          href={`/${isRegister}`}
          className="cursor-pointer hover:underline text-blue-800 hover:text-blue-900 transition-colors font-semibold text-[10px] sm:text-[11px] md:text-xs lg:text-sm"
        >
          {type === "register" ? "Login" : "Register"}
        </Link>
      </div>
    </div>
  );
};

export default AuthBottomPart;

