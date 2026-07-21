import { cn } from "../../lib/cn";
import Card from "./Card";

/**
 * Base shimmer block. Every skeleton in the product is built from this
 * so loading states share one animation and one gray, instead of each
 * module inventing its own "still loading" look.
 */
export function Skeleton({ className }) {
  return <div className={cn("animate-pulse rounded-md bg-ink-100/70", className)} />;
}

/** Skeleton for a single table row, column count configurable. */
export function SkeletonTableRow({ columns = 5 }) {
  return (
    <tr className="border-b border-ink-100 last:border-0">
      {Array.from({ length: columns }).map((_, index) => (
        <td key={index} className="px-5 py-3.5">
          <Skeleton className="h-4 w-full max-w-[140px]" />
        </td>
      ))}
    </tr>
  );
}

/** Full skeleton table body — drop inside the same <table> shell a page already renders. */
export function SkeletonTable({ rows = 6, columns = 5 }) {
  return (
    <tbody>
      {Array.from({ length: rows }).map((_, index) => (
        <SkeletonTableRow key={index} columns={columns} />
      ))}
    </tbody>
  );
}

/** Skeleton for a grid of stat/summary cards. */
export function SkeletonStatCards({ count = 4 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, index) => (
        <Card key={index}>
          <Skeleton className="h-10 w-10 rounded-lg" />
          <Skeleton className="h-6 w-20 mt-4" />
          <Skeleton className="h-3 w-28 mt-2" />
        </Card>
      ))}
    </div>
  );
}

/** Skeleton for a details/profile card with a handful of label/value rows. */
export function SkeletonCard({ rows = 4 }) {
  return (
    <Card>
      <Skeleton className="h-4 w-32 mb-4" />
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, index) => (
          <Skeleton key={index} className="h-4 w-full" />
        ))}
      </div>
    </Card>
  );
}
