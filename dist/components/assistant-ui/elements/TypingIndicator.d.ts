import type { JSX } from "react";
type TypingIndicatorProps = Omit<ComponentProps<"div">, "children" | "variant" | "role" | "aria-label"> & {
    variant?: "bubble" | "bare";
};
import type { ComponentProps } from "react";
export declare function TypingIndicator({ variant, className, ...props }: TypingIndicatorProps): JSX.Element;
export {};
