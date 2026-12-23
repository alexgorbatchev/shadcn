import type { JSX } from "react";
type TaskCardProps = Omit<ComponentProps<"div">, "children" | "label" | "state" | "result" | "open" | "onOpenChange"> & {
    label: string;
    meta?: string | undefined;
    state: TaskCardState;
    elapsed?: string | undefined;
    actions?: ReactNode | undefined;
    result?: ReactNode | undefined;
    open?: boolean | undefined;
    onOpenChange?: ((open: boolean) => void) | undefined;
    children?: ReactNode | undefined;
};
import { type ComponentProps, type ReactNode } from "react";
export type TaskCardState = "working" | "waiting" | "done" | "failed" | "cancelled";
export declare function TaskCard({ label, meta, state, elapsed, actions, result, open, onOpenChange, children, className, ...props }: TaskCardProps): JSX.Element;
export {};
