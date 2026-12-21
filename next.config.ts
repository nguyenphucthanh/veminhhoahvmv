import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Sign in on our own domain instead of Clerk's Account Portal.
  env: {
    NEXT_PUBLIC_CLERK_SIGN_IN_URL: "/sign-in",
  },
  // The build script runs TypeScript 7 before Next.js. Next still needs the
  // older TypeScript compiler API for configuration and editor tooling.
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
