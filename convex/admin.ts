import { v } from "convex/values";
import { query } from "./_generated/server";
import { isAdminUser, requireAdmin } from "./model/admin";

export const isAdmin = query({
  args: {},
  returns: v.boolean(),
  handler: async (ctx) => await isAdminUser(ctx),
});

// The tables stay small; the limit only keeps the reads bounded.
const COUNT_LIMIT = 500;
const RECENT_LIMIT = 5;

export const dashboard = query({
  // Passed in, because a query must not read the clock.
  args: { today: v.string() },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const courses = await ctx.db.query("courses").take(COUNT_LIMIT);
    const works = await ctx.db.query("works").order("desc").take(COUNT_LIMIT);

    const open = courses
      .filter((course) => course.endDate >= args.today)
      .sort((a, b) => a.startDate.localeCompare(b.startDate));
    const ongoing = open.filter((course) => course.startDate <= args.today);

    return {
      courseCount: courses.length,
      ongoingCount: ongoing.length,
      upcomingCount: open.length - ongoing.length,
      workCount: works.length,
      courses: open
        .slice(0, RECENT_LIMIT)
        .map(({ _id, title, startDate, endDate }) => ({
          _id,
          title,
          startDate,
          endDate,
        })),
      works: works
        .slice(0, RECENT_LIMIT)
        .map(({ _id, title, authorName }) => ({ _id, title, authorName })),
    };
  },
});
