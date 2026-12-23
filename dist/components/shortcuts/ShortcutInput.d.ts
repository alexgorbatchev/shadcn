import { type ComponentProps, type ReactElement } from "react";
import type { IShortcutRecorderOptions } from "../command-core/types.js";
import { Input } from "../Input.js";
type ShortcutInputProps = Omit<ComponentProps<typeof Input>, "value" | "defaultValue" | "onChange" | "readOnly"> & Pick<IShortcutRecorderOptions, "onReject" | "onCancel"> & {
    value: string;
    onValueChange: (shortcut: string) => void;
};
/**
 * A field that takes the shortcut people press instead of text. While it has focus every key is recorded, except Tab,
 * which moves on, and Escape, which cancels.
 */
export declare function ShortcutInput({ value, onValueChange, onReject, onCancel, onFocus, onBlur, ...props }: ShortcutInputProps): ReactElement;
export {};
