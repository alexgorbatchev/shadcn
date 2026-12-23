import type { ComponentProps, ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import { Combobox } from "./Combobox.js";
type TagInputProps = IDensityProps & {
    label: string;
    options: readonly string[];
    value?: string[];
    defaultValue?: string[];
    onValueChange?: ComponentProps<typeof Combobox<string, true>>["onValueChange"];
    disabled?: boolean;
    name?: string;
    placeholder?: string;
};
declare function TagInput({ label, options, value, defaultValue, onValueChange, disabled, name, placeholder, density, }: TagInputProps): ReactElement;
export { TagInput };
export type { TagInputProps };
