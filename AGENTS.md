<!-- BEGIN:convex-agent-rules -->

## This is NOT the Convex you know

<!-- prettier-ignore -->
This version of Convex may differ from your training data: APIs, conventions and
recommended components may all have changed. Before writing any Convex code,
read `node_modules/convex/docs/what-to-use-when.md` first, then the relevant
guide in `node_modules/convex/docs/`. They match the installed version.

<!-- prettier-ignore -->
If your user has no Convex account, `npx convex dev` runs a backend on this
machine only. To put the app online without an account, follow
`node_modules/convex/docs/auth.md`.

`npx convex dev` adds this block back if it's removed, so commit it with your
work.

<!-- To turn this off, run npx convex ai-files disable. -->
<!-- END:convex-agent-rules -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Site language

Use Vietnamese for all user-facing text on the site.

## UI components

Build UI from the pre-installed shadcn components (Base UI, `base-nova` style) in `components/ui/`. Do not re-implement what an existing component already does.

If no suitable component exists, propose your approach to the user and wait for approval before making changes.

## Colors

Use only the shadcn color tokens defined in `app/globals.css` (`bg-background`, `text-foreground`, `text-muted-foreground`, `bg-muted`, `bg-card`, `bg-primary`, `text-destructive`, `border-border`, etc.). Do not use Tailwind palette colors (`slate-200`, `blue-500`, `white`, `black`, etc.) or arbitrary values (`bg-[#fff]`). Tokens already handle dark mode, so do not add `dark:` color overrides.

If a needed color has no token, propose a new one and wait for approval before adding it to `app/globals.css`.

## Layout standards

### Spacing

Use only spacing steps 1, 2, 4, 6, 8, 12. Lay out with `flex` or `grid` plus `gap-*`; do not use `space-y-*` or margins on children.

| Use                                | Class   |
| ---------------------------------- | ------- |
| Icon + text, tight pairs           | `gap-2` |
| Label + field, title + description | `gap-1` |
| Default: grids, form fields, lists | `gap-4` |
| Between page sections              | `gap-8` |
| Public page sections (vertical)    | `py-12` |

### Page layout

- Page padding is `p-4 md:p-6`, set in the layout, not in each page.
- Public content width: `mx-auto w-full max-w-360`. Reading or text pages: `max-w-2xl`.
- Admin pages are full width.
- Mobile first: one column, then `md:` and `lg:`.

### Typography

| Use                 | Class                                      |
| ------------------- | ------------------------------------------ |
| Page title (h1)     | `text-2xl font-semibold`                   |
| Section title (h2)  | `text-xl font-semibold`                    |
| Body                | `text-base` on public, `text-sm` in admin  |
| Secondary           | `text-sm text-muted-foreground`            |
| Public hero only    | `text-4xl font-bold lg:text-6xl`           |

Do not use `text-xs` for Vietnamese body text; diacritics get hard to read.

### Components

- Keep the shadcn default radius, shadow and size. Use `variant` and `size` props; do not override padding or color through `className`.
- Content block: `Card`. Nothing to show: `Empty`. Loading: `Skeleton`. Pending button: `Spinner`.
- Destructive action: `variant="destructive"` with an `AlertDialog` confirmation.
- One primary button per view; the rest are `outline` or `ghost`.
- Icons come from the library set in `components.json`, `size-4` by default.

