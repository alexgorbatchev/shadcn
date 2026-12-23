import type { JSX } from "react";
type ToolErrorProps = Omit<ComponentProps<"div">, "children" | "name" | "target" | "message" | "attempt" | "maxAttempts" | "retrying" | "onRetry" | "onSkip"> & {
    name: string;
    target: string;
    message: string;
    attempt: number;
    maxAttempts: number;
    retrying: boolean;
    onRetry?: () => void;
    onSkip?: () => void;
};
import type { ComponentProps } from "react";
export declare function ToolError({ name, target, message, attempt, maxAttempts, retrying, onRetry, onSkip, className, ...props }: ToolErrorProps): JSX.Element;
export {};
