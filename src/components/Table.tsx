import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";

import { cn } from "../utils/cn.js";
import type { TextAlign } from "../typography/types.js";
import { selectedRowClasses } from "./selectedRowClasses.js";

type TableProps = ComponentProps<"table"> &
  IDensityProps & { layout?: "auto" | "fixed"; scrollContainer?: "self" | "parent" };

function Table({
  density,
  className,
  dir,
  layout = "auto",
  scrollContainer = "self",
  ...props
}: TableProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="table-container"
      dir={dir}
      className={cn(
        "@container/table relative min-w-0 w-full",
        scrollContainer === "parent"
          ? "overflow-visible"
          : layout === "fixed"
            ? "overflow-x-hidden"
            : "overflow-x-auto",
      )}
    >
      <table
        data-slot="table"
        dir={dir}
        className={cn(
          "w-full caption-bottom text-sm",
          // What the rows draw at their leading edge, which every row's first cell keeps clear of; see TableRow.
          "[--table-lane:3px] has-[>*>[data-stripe-lane]]:[--table-lane:7px]",
          layout === "fixed"
            ? "table-fixed"
            : // The column of row checkboxes takes no spare width, so the next column never moves with the rows' content.
              "[&>thead>tr>th:has(>[role=checkbox])]:w-px",
          className,
        )}
        {...props}
      />
    </div>
  );
}

type TableHeaderProps = ComponentProps<"thead"> & IDensityProps & { sticky?: boolean };

function TableHeader({ density, className, sticky = false, ...props }: TableHeaderProps): ReactElement {
  return (
    <thead
      data-density={density}
      data-slot="table-header"
      className={cn(
        "[&_tr]:border-b",
        sticky && "sticky top-0 z-10 bg-background shadow-[inset_0_-1px_0_var(--border)]",
        className,
      )}
      {...props}
    />
  );
}

type TableBodyProps = ComponentProps<"tbody"> & IDensityProps;

function TableBody({ density, className, ...props }: TableBodyProps): ReactElement {
  return (
    <tbody
      data-density={density}
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  );
}

type TableFooterProps = ComponentProps<"tfoot"> & IDensityProps;

function TableFooter({ density, className, ...props }: TableFooterProps): ReactElement {
  return (
    <tfoot
      data-density={density}
      data-slot="table-footer"
      className={cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className)}
      {...props}
    />
  );
}

type TableRowProps = ComponentProps<"tr"> &
  IDensityProps & {
    /**
     * A CSS color drawn as a 4 px stripe at the row's leading edge, such as a track's label color. A selected row
     * keeps its selection edge and draws the stripe just inside it. Where some rows have no color, pass `undefined` on
     * those: a table with a `stripe` on any row, set or not, keeps room for it in every row, so its columns never move.
     */
    stripe?: string;
  };

function TableRow(rowProps: TableRowProps): ReactElement {
  const { density, className, stripe, style, ...props } = rowProps;
  return (
    <tr
      data-density={density}
      data-slot="table-row"
      data-stripe={stripe ? "" : undefined}
      data-stripe-lane={"stripe" in rowProps ? "" : undefined}
      style={stripe ? { ...style, ["--row-stripe" as string]: stripe } : style}
      className={cn(
        "border-b transition-colors outline-none hover:bg-muted/50 has-aria-expanded:bg-muted/50 focus-visible:outline-(length:--focus-line) focus-visible:-outline-offset-(--focus-line) focus-visible:outline-focus focus-visible:outline-solid",
        // Scroll containers clip anything outside a row, so the ring stays inside it; `!` outranks the forced-colors outline in
        // theme.css, which would otherwise draw it outside.
        "forced-colors:focus-visible:-outline-offset-2!",
        // An opaque pinned cell hides the row's ring, so it draws its own part of it again. The other cells stay unpositioned:
        // they show the row's ring, and a position would cover a pinned cell and capture a link stretched over the row.
        // Every row but the last has a bottom border, which lies outside its cells but inside the row's ring.
        "[&:focus-visible>:is(.sticky,[style*=sticky])]:after:pointer-events-none [&:focus-visible>:is(.sticky,[style*=sticky])]:after:absolute [&:focus-visible>:is(.sticky,[style*=sticky])]:after:inset-0 [&:focus-visible:not(:last-child)>:is(.sticky,[style*=sticky])]:after:-bottom-px [&:focus-visible>:is(.sticky,[style*=sticky])]:after:border-y-(length:--focus-line) [&:focus-visible>:is(.sticky,[style*=sticky])]:after:border-focus [&:focus-visible>:is(.sticky,[style*=sticky]):first-child]:after:border-s-(length:--focus-line) [&:focus-visible>:is(.sticky,[style*=sticky]):last-child]:after:border-e-(length:--focus-line) forced-colors:[&:focus-visible>:is(.sticky,[style*=sticky])]:after:border-y-2 forced-colors:[&:focus-visible>:is(.sticky,[style*=sticky])]:after:border-[Highlight]",
        selectedRowClasses,
        "*:[--row-lane:0px] [&>:first-child]:[--row-lane:calc(var(--table-lane,3px)+5px)]",
        "data-stripe:[&>td:first-child]:shadow-[inset_calc(4*var(--row-lead))_0_0_var(--row-stripe)] data-stripe:[&:is([aria-selected=true],[data-state=selected])>td:first-child]:shadow-[inset_calc(3*var(--row-lead))_0_0_var(--primary),inset_calc(7*var(--row-lead))_0_0_var(--row-stripe)]",
        className,
      )}
      {...props}
    />
  );
}

type TableTextAlign = TextAlign;
const alignmentClasses: Record<TableTextAlign, string> = {
  start: "text-start",
  center: "text-center",
  end: "text-end",
};
/** Viewport breakpoints, or table-container breakpoints at 400, 480, and 640 pixels. */
type TableVisibility = "sm" | "lg" | "container-sm" | "container-md" | "container-lg";
const visibilityClasses: Record<TableVisibility, string> = {
  sm: "hidden sm:table-cell",
  lg: "hidden lg:table-cell",
  "container-sm": "hidden @min-[400px]/table:table-cell",
  "container-md": "hidden @min-[480px]/table:table-cell",
  "container-lg": "hidden @min-[640px]/table:table-cell",
};
// Columns resolve visibility against the same table container as their cells, so a hidden column never keeps width.
const columnVisibilityClasses: Record<TableVisibility, string> = {
  sm: "hidden sm:table-column",
  lg: "hidden lg:table-column",
  "container-sm": "hidden @min-[400px]/table:table-column",
  "container-md": "hidden @min-[480px]/table:table-column",
  "container-lg": "hidden @min-[640px]/table:table-column",
};
/** Where a cell puts its content when its row is taller than it. */
type TableVerticalAlign = "top" | "middle" | "baseline";
const verticalAlignmentClasses: Record<TableVerticalAlign, string> = {
  top: "align-top",
  middle: "align-middle",
  baseline: "align-baseline",
};
interface ITableCellOptions {
  truncate?: boolean;
  /** Lets the text wrap between words, so a long label narrows its column instead of widening the table. */
  wrap?: boolean;
  textAlign?: TableTextAlign;
  /**
   * Where the content sits in a row taller than it; defaults to `middle`. Give every cell in a row `baseline` to line
   * their first lines of text up, such as a status beside a name that wraps onto a second line.
   */
  verticalAlign?: TableVerticalAlign;
  visibleFrom?: TableVisibility;
}

type TableHeadProps = ComponentProps<"th"> & IDensityProps & ITableCellOptions;

function TableHead({
  density,
  className,
  truncate = false,
  wrap = false,
  textAlign = "start",
  verticalAlign = "middle",
  visibleFrom,
  ...props
}: TableHeadProps): ReactElement {
  return (
    <th
      data-density={density}
      data-slot="table-head"
      className={cn(
        "h-control-lg ps-[max(var(--ag-cell-x),var(--row-lane,0px))] pe-(--ag-cell-x) leading-(--ag-cell-leading) font-semibold whitespace-nowrap text-foreground [&:has([role=checkbox])]:pe-0 [&_[data-slot=button]]:font-[weight:inherit]",
        alignmentClasses[textAlign],
        // A sort icon has 4px of empty space beside its drawing; without it, the drawing ends on the same edge as the
        // values below.
        textAlign === "end" && "[&_[data-size=inline]>svg:last-child]:-me-1",
        verticalAlignmentClasses[verticalAlign],
        truncate && "truncate",
        wrap && "whitespace-normal",
        visibleFrom && visibilityClasses[visibleFrom],
        className,
      )}
      {...props}
    />
  );
}

type TableCellProps = ComponentProps<"td"> & IDensityProps & ITableCellOptions;

function TableCell({
  density,
  className,
  truncate = false,
  wrap = false,
  textAlign,
  verticalAlign = "middle",
  visibleFrom,
  ...props
}: TableCellProps): ReactElement {
  return (
    <td
      data-density={density}
      data-slot="table-cell"
      className={cn(
        "ps-[max(var(--ag-cell-x),var(--row-lane,0px))] pe-(--ag-cell-x) py-control-gap leading-(--ag-cell-leading) whitespace-nowrap [&:has([role=checkbox])]:pe-0",
        textAlign && alignmentClasses[textAlign],
        verticalAlignmentClasses[verticalAlign],
        truncate && "truncate",
        wrap && "whitespace-normal",
        visibleFrom && visibilityClasses[visibleFrom],
        className,
      )}
      {...props}
    />
  );
}

type TableColumnGroupProps = ComponentProps<"colgroup">;

function TableColumnGroup(props: TableColumnGroupProps): ReactElement {
  return <colgroup data-slot="table-column-group" {...props} />;
}

type TableColumnProps = ComponentProps<"col"> &
  Pick<ITableCellOptions, "visibleFrom"> & {
    /** Fixed column width; numbers are pixels. Columns without one share the remaining width. */
    width?: number | string;
  };

/** A column; give it the same `visibleFrom` as its header and cells. */
function TableColumn({ className, style, visibleFrom, width, ...props }: TableColumnProps): ReactElement {
  return (
    <col
      data-slot="table-column"
      className={cn(visibleFrom && columnVisibilityClasses[visibleFrom], className)}
      style={width === undefined ? style : { ...style, width }}
      {...props}
    />
  );
}

type TableCaptionProps = ComponentProps<"caption"> & IDensityProps;

function TableCaption({ density, className, ...props }: TableCaptionProps): ReactElement {
  return (
    <caption
      data-density={density}
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
  TableColumnGroup,
  TableColumn,
};
export type { TableTextAlign, TableVerticalAlign, TableVisibility };
