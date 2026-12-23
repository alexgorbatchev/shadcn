import type { ComponentProps, ReactElement, ReactNode } from "react";
import { Alert } from "./Alert.js";
type ErrorAlertProps = Omit<ComponentProps<typeof Alert>, "title" | "variant" | "children"> & {
    /** What failed, such as "Could not load jobs". */
    title: ReactNode;
    /** Why, or what to do about it, in the reader's terms. */
    children?: ReactNode;
    /** Offers a retry button when given. */
    onRetry?: () => void;
    /** Keeps the message in place and the button busy while the retry runs. */
    isRetrying?: boolean;
    retryLabel?: string;
};
/** A failure inside a page, with an optional retry. */
declare function ErrorAlert({ title, children, onRetry, isRetrying, retryLabel, density, ...props }: ErrorAlertProps): ReactElement;
export { ErrorAlert };
export type { ErrorAlertProps };
