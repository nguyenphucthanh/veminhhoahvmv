"use client";

import { useSyncExternalStore } from "react";

// Widest first; below the last breakpoint there is one column.
const BREAKPOINTS = [
  { query: "(min-width: 1280px)", columns: 4 },
  { query: "(min-width: 1024px)", columns: 3 },
  { query: "(min-width: 640px)", columns: 2 },
];

function subscribe(onChange: () => void) {
  const lists = BREAKPOINTS.map(({ query }) => window.matchMedia(query));
  lists.forEach((list) => list.addEventListener("change", onChange));
  return () =>
    lists.forEach((list) => list.removeEventListener("change", onChange));
}

const getColumns = () =>
  BREAKPOINTS.find(({ query }) => window.matchMedia(query).matches)?.columns ??
  1;

// Each item goes to the shortest column, so appending items never moves the
// ones already on screen (CSS `columns` would reshuffle them).
export function Masonry<T>({
  items,
  getKey,
  getRatio,
  children,
}: {
  items: T[];
  getKey: (item: T) => string;
  // Height divided by width.
  getRatio: (item: T) => number;
  children: (item: T, index: number) => React.ReactNode;
}) {
  const count = useSyncExternalStore(subscribe, getColumns, () => 1);
  const columns = Array.from({ length: count }, () => ({
    height: 0,
    entries: [] as { item: T; index: number }[],
  }));
  items.forEach((item, index) => {
    const column = columns.reduce((a, b) => (b.height < a.height ? b : a));
    column.entries.push({ item, index });
    column.height += getRatio(item);
  });

  return (
    <div className="flex items-start gap-4">
      {columns.map((column, i) => (
        <ul key={i} className="flex min-w-0 flex-1 flex-col gap-4">
          {column.entries.map(({ item, index }) => (
            <li key={getKey(item)}>{children(item, index)}</li>
          ))}
        </ul>
      ))}
    </div>
  );
}
