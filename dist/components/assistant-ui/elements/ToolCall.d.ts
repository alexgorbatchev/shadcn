import type { JSX } from "react";
export interface IToolCallProps {
    label: string;
    activeLabel: string;
    query: string;
    request: string;
    result: string;
    running: boolean;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}
export declare function ToolCall({ label, activeLabel, query, request, result, running, open, onOpenChange, }: IToolCallProps): JSX.Element;
