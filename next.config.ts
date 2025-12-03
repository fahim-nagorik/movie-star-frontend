import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configure allowed development origins for cross-origin requests
  allowedDevOrigins: process.env.NODE_ENV === "development" 
    ? ["192.168.68.71", "localhost", "127.0.0.1"] 
    : undefined,
};

export default nextConfig;
