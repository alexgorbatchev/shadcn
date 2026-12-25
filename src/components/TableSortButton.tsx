import type { ComponentProps, ReactElement } from "react";
import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon } from "lucide-react";
import { Button } from "./Button.js";

interface ITableSortButtonOwnProps {
  /** The direction the column is sorted in; undefined while it is not sorted. */
  direction?: "asc" | "desc";
  /** The column's place among several sort keys, counted from 1. */
  priority?: number;
  /** Reduces the sort icon and lets the children supply the unsorted mark. */
  compact?: boolean;
}

type TableSortButtonProps = ITableSortButtonOwnProps &
  Omit<ComponentProps<typeof Button>, "className" | "size" | "type" | "variant">;

/**
 * A column title that sorts its table. It keeps the header's colour, weight and text alignment. The icons are
 * decorative: put `aria-sort` on the header cell or describe the state on the button.
 */
export function TableSortButton({
  direction,
  priority,
  compact = false,
  children,
  ...props
}: TableSortButtonProps): ReactElement {
  return (
    <Button
      type="button"
      variant={compact ? "plain" : "outline"}
      size="inline"
      className={
        compact
          ? "-mx-1 px-1 gap-0.5 underline decoration-muted-foreground underline-offset-2 hover:decoration-current [&>svg]:size-3 focus-visible:-outline-offset-2"
          : "-mx-1 border bg-transparent px-[3px] py-px focus-visible:border-input focus-visible:-outline-offset-2"
      }
      {...props}
    >
      {children}
      {priority !== undefined && (
        <span
          aria-hidden="true"
          className="inline-flex h-3.5 min-w-3.5 items-center justify-center rounded-sm bg-muted px-0.5 text-[10px] leading-none text-foreground"
        >
          {priority}
        </span>
      )}
      {direction === "asc" ? (
        <ArrowUpIcon aria-hidden="true" />
      ) : direction === "desc" ? (
        <ArrowDownIcon aria-hidden="true" />
      ) : (
        !compact && <ChevronsUpDownIcon aria-hidden="true" />
      )}
    </Button>
  );
}
