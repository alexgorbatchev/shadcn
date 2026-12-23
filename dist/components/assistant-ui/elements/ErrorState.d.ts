import type { JSX } from "react";
import { type ComponentProps } from "react";
export interface IErrorStateProps extends Omit<ComponentProps<"div">, "children" | "role" | "className" | "style"> {
    title: string;
    detail: string;
    retrying: boolean;
    onRetry: () => void;
}
export declare function ErrorState({ title, detail, retrying, onRetry, ...props }: IErrorStateProps): JSX.Element;
