import { type ComponentProps, type ReactElement } from "react";
import { InputGroupInput } from "./InputGroup.js";
type SearchFieldProps = Omit<ComponentProps<typeof InputGroupInput>, "aria-label" | "className" | "defaultValue" | "onChange" | "onValueChange" | "type" | "value"> & {
    /** Names the field, such as "Search threads". */
    label: string;
    value: string;
    /** Called with the new text, and with an empty string when it is cleared. */
    onValueChange: (value: string) => void;
    /** Names the button that empties the field; defaults to "Clear search". */
    clearLabel?: string;
    /** Classes of the whole field, such as its width. */
    className?: string;
};
/**
 * A search or filter field: a search icon, the text, and a button that empties it while it holds any. Clearing returns
 * focus to the field. Its input is a native `searchbox`; other input props and `ref` go to it.
 */
declare function SearchField({ label, value, onValueChange, clearLabel, className, density, disabled, readOnly, ref, ...props }: SearchFieldProps): ReactElement;
export { SearchField };
export type { SearchFieldProps };
