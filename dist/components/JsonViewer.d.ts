import type { ReactElement } from "react";
interface IJsonViewerProps {
    value: unknown;
    label?: string;
    rows?: number;
}
export declare function JsonViewer({ value, label, rows }: IJsonViewerProps): ReactElement;
export {};
