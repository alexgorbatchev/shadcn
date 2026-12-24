import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import type { TextAlign } from "../typography/types.js";
type TableProps = ComponentProps<"table"> & IDensityProps & {
    layout?: "auto" | "fixed";
    scrollContainer?: "self" | "parent";
};
declare function Table({ density, className, dir, layout, scrollContainer, ...props }: TableProps): ReactElement;
type TableHeaderProps = ComponentProps<"thead"> & IDensityProps & {
    sticky?: boolean;
};
declare function TableHeader({ density, className, sticky, ...props }: TableHeaderProps): ReactElement;
type TableBodyProps = ComponentProps<"tbody"> & IDensityProps;
declare function TableBody({ density, className, ...props }: TableBodyProps): ReactElement;
type TableFooterProps = ComponentProps<"tfoot"> & IDensityProps;
declare function TableFooter({ density, className, ...props }: TableFooterProps): ReactElement;
type TableRowProps = ComponentProps<"tr"> & IDensityProps & {
    /**
     * A CSS color drawn as a 4 px stripe at the row's leading edge, such as a track's label color. A selected row
     * keeps its selection edge and draws the stripe just inside it. Where some rows have no color, pass `undefined` on
     * those: a table with a `stripe` on any row, set or not, keeps room for it in every row, so its columns never move.
     */
    stripe?: string;
};
declare function TableRow(rowProps: TableRowProps): ReactElement;
type TableTextAlign = TextAlign;
/** Viewport breakpoints, or table-container breakpoints at 400, 480, and 640 pixels. */
type TableVisibility = "sm" | "lg" | "container-sm" | "container-md" | "container-lg";
/** Where a cell puts its content when its row is taller than it. */
type TableVerticalAlign = "top" | "middle" | "baseline";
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
declare function TableHead({ density, className, truncate, wrap, textAlign, verticalAlign, visibleFrom, ...props }: TableHeadProps): ReactElement;
type TableCellProps = ComponentProps<"td"> & IDensityProps & ITableCellOptions;
declare function TableCell({ density, className, truncate, wrap, textAlign, verticalAlign, visibleFrom, ...props }: TableCellProps): ReactElement;
type TableColumnGroupProps = ComponentProps<"colgroup">;
declare function TableColumnGroup(props: TableColumnGroupProps): ReactElement;
type TableColumnProps = ComponentProps<"col"> & Pick<ITableCellOptions, "visibleFrom"> & {
    /** Fixed column width; numbers are pixels. Columns without one share the remaining width. */
    width?: number | string;
};
/** A column; give it the same `visibleFrom` as its header and cells. */
declare function TableColumn({ className, style, visibleFrom, width, ...props }: TableColumnProps): ReactElement;
type TableCaptionProps = ComponentProps<"caption"> & IDensityProps;
declare function TableCaption({ density, className, ...props }: TableCaptionProps): ReactElement;
export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption, TableColumnGroup, TableColumn, };
export type { TableTextAlign, TableVerticalAlign, TableVisibility };
