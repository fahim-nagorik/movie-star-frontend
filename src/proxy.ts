import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "./services/auth/getCurrentUser";

const authRoutes = [
  "/login",
  "/register",
  "/verify-email",
  "/verify-email-otp",
  "/forget-password",
  "/verify-otp",
  "/reset-password",
];

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const userInfo = await getCurrentUser();

  if (!userInfo) {
    if (authRoutes.includes(pathname)) {
      return NextResponse.next();
    } else {
      return NextResponse.redirect(
        new URL(
          `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/login?redirect=${pathname}&cleanup=true`,
          request.url
        )
      );
    }
  }

  // If user is logged in and tries to access auth routes, redirect to home
  if (authRoutes.includes(pathname)) {
    return NextResponse.redirect(
      new URL(
        `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/`,
        request.url
      )
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/register",
    "/verify-email",
    "/verify-email-otp",
    "/forget-password",
    "/verify-otp",
    "/reset-password",
    "/dashboard/:path*",
  ],
};

