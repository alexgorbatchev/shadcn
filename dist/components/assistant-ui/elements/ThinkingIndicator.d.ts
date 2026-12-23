import type { JSX } from "react";
type ThinkingIndicatorProps = Omit<ComponentProps<"div">, "children" | "label" | "elapsed"> & {
    label: string;
    elapsed?: string;
};
import type { ComponentProps } from "react";
export declare function ThinkingIndicator({ label, elapsed, className, ...props }: ThinkingIndicatorProps): JSX.Element;
export {};
