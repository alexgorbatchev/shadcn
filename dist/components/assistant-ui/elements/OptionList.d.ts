import { type ComponentProps, type JSX } from "react";
import type { IOptionListOption } from "./types.js";
interface IOptionListProps extends Omit<ComponentProps<"div">, "children" | "defaultValue" | "onChange" | "className" | "style"> {
    options: readonly IOptionListOption[];
    selectionMode?: "single" | "multiple";
    defaultValue?: readonly string[];
    minSelections?: number;
    maxSelections?: number;
    onConfirm?: (ids: string[]) => void | Promise<void>;
    confirmLabel?: string;
    choice?: readonly string[];
    variant?: "surface" | "embedded";
}
export declare function OptionList({ options, selectionMode, defaultValue, minSelections, maxSelections, onConfirm, confirmLabel, choice, variant, ref, ...props }: IOptionListProps): JSX.Element;
export {};
