import { type ComponentProps, type JSX } from "react";
interface IEmptyStateComposerProps extends Omit<ComponentProps<"form">, "children" | "onSubmit" | "defaultValue"> {
    placeholder: string;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    onSend?: (value: string) => void;
}
export declare function EmptyStateComposer({ placeholder, value, defaultValue, onValueChange, onSend, className, ...props }: IEmptyStateComposerProps): JSX.Element;
export {};
