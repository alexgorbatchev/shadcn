import type { DataTableValue, DataTableRow, DataTableFormat, IDataTableColumn } from "./dataTable/types.js";
export declare const isEmpty: (value: DataTableValue) => value is null | undefined;
export declare const textValue: (value: Exclude<DataTableValue, null | undefined>) => string;
export declare const isCalendarDate: (value: string) => boolean;
export declare const asDate: (value: DataTableValue) => Date | undefined;
export declare const fractionDigits: (decimals: number | undefined) => Intl.NumberFormatOptions;
export declare const numberOptions: (decimals: number | undefined, compact: boolean) => Intl.NumberFormatOptions;
/**
 * Formats with Intl, falling back to the raw value: a model can send a
 * currency code or locale that Intl rejects by throwing.
 */
export declare const formatted: (value: Exclude<DataTableValue, null | undefined>, format: () => string) => string;
export declare const numericValue: (value: DataTableValue) => number | undefined;
export declare const relativeDate: (date: Date, locale: string, relativeTo: number) => string;
export declare const relativeRefreshDelay: (columns: readonly IDataTableColumn[], rows: readonly DataTableRow[], now: number) => number;
export declare const withUnit: (text: string, unit: string | undefined) => string;
export declare const isNumeric: (format: DataTableFormat | undefined) => boolean;
export declare const compareValues: (a: DataTableValue, b: DataTableValue, column: IDataTableColumn, collator: Intl.Collator) => number;
export declare const collatorFor: (locale: string) => Intl.Collator;
export declare const rowIdentifier: (row: DataTableRow, key: string | undefined, index: number) => string | number;
