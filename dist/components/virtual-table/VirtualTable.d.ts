import { type ComponentProps, type Key, type ReactElement, type ReactNode } from "react";
import { Table } from "../Table.js";
export interface IVirtualTableRowProps {
    ref: (element: HTMLTableRowElement | null) => void;
    "data-index": number;
    "aria-rowindex": number;
}
interface IVirtualTableProps<T> {
    items: readonly T[];
    getItemKey: (item: T) => Key;
    renderRow: (item: T, props: IVirtualTableRowProps) => ReactNode;
    header: ReactNode;
    columns?: ReactNode;
    label: string;
    maxHeight?: number | string;
    /** Fill a bounded parent instead of using maxHeight. */
    height?: "auto" | "fill";
    estimateRowHeight?: number;
    overscan?: number;
    /** Whether a scroll offset change synchronously refreshes the visible row range. Defaults to true. */
    useFlushSync?: boolean;
    retainedKeys?: readonly Key[];
    layout?: ComponentProps<typeof Table>["layout"];
    /**
     * Rows are the keyboard targets of a multi-select grid, as `VirtualDataGrid`'s row cursor makes them: the table
     * becomes a `grid` and the scroll region leaves the tab order, so the grid is one tab stop.
     */
    isRowGrid?: boolean;
}
export declare function VirtualTable<T>({ items, getItemKey, renderRow, header, columns, label, maxHeight, height, estimateRowHeight, overscan, useFlushSync, retainedKeys, layout, isRowGrid, }: IVirtualTableProps<T>): ReactElement;
export {};
