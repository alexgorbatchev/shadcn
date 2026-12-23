import type { JSX } from "react";
import type { IDataTableColumn, DataTableRow } from "../utils/dataTable/types.js";
export declare function DataTableValueCell({ column, row, locale, relativeTo }: IDataTableValueCellProps): JSX.Element;
interface IDataTableValueCellProps {
    column: IDataTableColumn;
    row: DataTableRow;
    locale: string;
    relativeTo: number | undefined;
}
export {};
