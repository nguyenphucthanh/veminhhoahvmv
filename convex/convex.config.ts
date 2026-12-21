import { defineApp } from "convex/server";
import { v } from "convex/values";

const app = defineApp({
  env: {
    CLERK_JWT_ISSUER_DOMAIN: v.string(),
    // Comma-separated Clerk user IDs allowed to manage content.
    ADMIN_USER_IDS: v.optional(v.string()),
  },
});

export default app;
