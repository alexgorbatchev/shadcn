import { type ComponentProps, type ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
type ReadMoreProps = ComponentProps<"div"> & IDensityProps & {
    /** The height the content folds to, as a CSS length such as `12rem`. Shorter content shows in full. */
    maxHeight: string;
};
/**
 * Long content folded to `maxHeight`, with a More button that shows the rest for good: once unfolded, the content stays
 * open, the button goes away and focus moves to the content. Content that fits shows in full with no button. The fold
 * fades out its last line so the cut reads as intended.
 */
declare function ReadMore({ maxHeight, density, className, style, children, ...props }: ReadMoreProps): ReactElement;
export { ReadMore };
export type { ReadMoreProps };
