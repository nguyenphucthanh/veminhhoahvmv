import type { Auth } from "convex/server";
import { ConvexError } from "convex/values";
import { env } from "../_generated/server";

export async function isAdminUser(ctx: { auth: Auth }) {
  const identity = await ctx.auth.getUserIdentity();
  if (identity === null) return false;
  const allowed = (env.ADMIN_USER_IDS ?? "").split(",").map((id) => id.trim());
  return allowed.includes(identity.subject);
}

export async function requireAdmin(ctx: { auth: Auth }) {
  if (!(await isAdminUser(ctx))) {
    throw new ConvexError("Bạn không có quyền thực hiện thao tác này.");
  }
}
