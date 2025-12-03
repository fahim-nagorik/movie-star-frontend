import Link from "next/link";
import React from "react";

const AuthBottomPart = ({ type }: { type: string }) => {
  const isRegister = type === "register" ? "login" : "register";
  return (
    <div className="mt-12">
      <div className="w-full text-center my-3  text-sm font-normal text-gray-800">
        <span>
          By clicking on {type === "register" ? "Register" : "sign in"}, you
          hereby agree to the{" "}
        </span>
        <Link
          href="/terms"
          className="text-blue-700 hover:text-blue-800 transition-colors font-medium"
        >
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link
          href="/privacy"
          className="text-blue-700 hover:text-blue-800 transition-colors font-medium"
        >
          Privacy Policy
        </Link>
        <span> of Movie Star</span>
      </div>

      <div className="flex items-center justify-center gap-2">
        <p className="text-[11px]   text-gray-800  sm:text-xs md:text-sm">
          {type === "register"
            ? "Already have an account?"
            : "Don't have an account?"}
        </p>
        <Link
          href={`/${isRegister}`}
          className="cursor-pointer hover:underline text-blue-700 hover:text-blue-800 transition-colors font-semibold"
        >
          {type === "register" ? "Login" : "Register"}
        </Link>
      </div>
    </div>
  );
};

export default AuthBottomPart;

