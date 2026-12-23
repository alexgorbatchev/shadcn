import type { ReactElement, ReactNode } from "react";
import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
type OptionSelectOption = {
    value: string;
    label: ReactNode;
    disabled?: boolean;
};
type OptionSelectProps = IDensityProps & IAnalyticsProps & {
    options: readonly OptionSelectOption[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** Shown while nothing is selected. */
    placeholder?: ReactNode;
    /** Submits the selected value with the surrounding form under this name. */
    name?: string;
    id?: string;
    disabled?: boolean;
    required?: boolean;
    size?: "sm" | "default";
    /** `full` fills a form field; `fit` sits inline in a toolbar. */
    width?: "fit" | "full";
    "aria-label"?: string;
    /** IDs of elements describing the select trigger. */
    "aria-describedby"?: string;
    /** Marks the selection invalid, as a form field with an error does. */
    "aria-invalid"?: boolean;
};
/** A styled single-value `Select` for the common case of a flat list of options. */
declare function OptionSelect({ options, value, defaultValue, onValueChange, placeholder, name, id, disabled, required, size, width, density, analytics, "aria-label": ariaLabel, "aria-describedby": ariaDescribedBy, "aria-invalid": ariaInvalid, }: OptionSelectProps): ReactElement;
export { OptionSelect };
export type { OptionSelectOption, OptionSelectProps };
