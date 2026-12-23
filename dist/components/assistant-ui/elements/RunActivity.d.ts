import type { JSX } from "react";
import type { ReactNode } from "react";
export type RunActivityStatus = "running" | "requires-action" | "complete" | "cancelled" | "incomplete" | "error";
export type RunActivityEntry = {
    id: string;
    kind: "commentary" | "tool";
    label: string;
    content: ReactNode;
};
export type RunActivityProps = {
    status: RunActivityStatus;
    statusLabel: string;
    /** Formatted from the caller's persisted run timing. */
    durationLabel?: ReactNode;
    entries: readonly RunActivityEntry[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** Pending decisions and recovery controls remain outside the disclosure. */
    attention?: ReactNode;
    /** Final-answer content remains outside the disclosure. */
    children?: ReactNode;
};
export declare function RunActivity({ status, statusLabel, durationLabel, entries, open, onOpenChange, attention, children, }: RunActivityProps): JSX.Element;
