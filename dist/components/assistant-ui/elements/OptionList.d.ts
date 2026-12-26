import { type ComponentProps, type JSX, type ReactNode } from "react";
import type { IOptionListOption } from "./types.js";
interface IOptionListProps extends Omit<ComponentProps<"div">, "children" | "defaultValue" | "onChange" | "className" | "style"> {
    options: readonly IOptionListOption[];
    selectionMode?: "single" | "multiple";
    defaultValue?: readonly string[];
    minSelections?: number;
    maxSelections?: number;
    onConfirm?: (ids: string[]) => void | Promise<void>;
    confirmLabel?: string;
    /** Label for the multiple-choice confirm action after submission fails. */
    retryLabel?: string;
    /** Leading icon of the confirm button; defaults to a check. Pass one that fits `confirmLabel`, such as an arrow for "Next". */
    confirmIcon?: ReactNode;
    choice?: readonly string[];
    variant?: "surface" | "embedded";
}
export declare function OptionList({ options, selectionMode, defaultValue, minSelections, maxSelections, onConfirm, confirmLabel, retryLabel, confirmIcon, choice, variant, ref, ...props }: IOptionListProps): JSX.Element;
export {};
