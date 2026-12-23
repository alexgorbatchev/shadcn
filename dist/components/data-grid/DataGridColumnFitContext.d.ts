export interface IDataGridColumnFit {
    width: number;
    hiddenColumnIds: readonly string[];
}
/** Layout-only visibility; the table's column choices remain unchanged. */
export declare const DataGridColumnFitContext: import("react").Context<IDataGridColumnFit | undefined>;
