import type { ILabelValue } from "../options/types.js";
import type { ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
type FilterDefinition = {
    id: string;
    label: string;
    /** Text of the choice that clears this filter, such as "All statuses" or "Any time". Defaults to "All {label}". */
    allLabel?: string;
    options: readonly ILabelValue[];
};
type FilterBarProps = IDensityProps & {
    label: string;
    search: string;
    /** Hint shown in the empty search field. Defaults to the label, such as "Search plans…" for "Plans". */
    searchPlaceholder?: string;
    onSearchChange: (value: string) => void;
    filters: readonly FilterDefinition[];
    value: Record<string, string>;
    onValueChange: (value: Record<string, string>) => void;
    disabled?: boolean;
};
declare function FilterBar({ label, search, searchPlaceholder, onSearchChange, filters, value, onValueChange, disabled, density, }: FilterBarProps): ReactElement;
export { FilterBar };
export type { FilterBarProps, FilterDefinition };
