import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement, ReactNode } from "react";
type FilterChipProps = Omit<ComponentProps<"div">, "children"> & IDensityProps & {
    /** What the active filter shows, such as "Showing 1 of 4 threads on ‘type scale’". It names the chip's group. */
    children: ReactNode;
    /** The action that clears the filter. */
    clearLabel?: string;
    /** Clears the filter: from the clear button, or Escape while focus is inside the chip. */
    onClear: () => void;
};
/**
 * Says that a filter is active and how to clear it, so a filtered list never hides items silently. Escape while focus
 * is inside the chip clears the filter, like its clear button.
 */
declare function FilterChip({ density, className, children, clearLabel, onClear, onKeyDown, ...props }: FilterChipProps): ReactElement;
export { FilterChip };
export type { FilterChipProps };
