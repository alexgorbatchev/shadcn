import type { JSX } from "react";
type RegenerateMenuProps = Omit<ComponentProps<"div">, "children" | "options" | "open" | "currentId" | "onOpenChange" | "onPick"> & {
    options: readonly IRegenerateOption[];
    open: boolean;
    currentId: string;
    onOpenChange?: (open: boolean) => void;
    onPick?: (id: string) => void;
};
import type { ComponentProps } from "react";
export interface IRegenerateOption {
    id: string;
    label: string;
    detail: string;
}
export declare function RegenerateMenu({ options, open, currentId, onOpenChange, onPick, className, ...props }: RegenerateMenuProps): JSX.Element;
export {};
