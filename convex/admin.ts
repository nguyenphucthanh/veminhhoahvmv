import { v } from "convex/values";
import { query } from "./_generated/server";
import { isAdminUser } from "./model/admin";

export const isAdmin = query({
  args: {},
  returns: v.boolean(),
  handler: async (ctx) => await isAdminUser(ctx),
});
