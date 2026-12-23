import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
interface ITextareaOwnProps {
    /** Grow with the content up to 18rem, then scroll, so controls after a long text stay in view. */
    bounded?: boolean;
    /**
     * How tall the field starts: `default` leaves room for a few lines; `line` starts one line tall, as tall as an
     * input, and grows as text is typed, for short answers that may run long, such as a note.
     */
    startHeight?: "default" | "line";
}
type TextareaProps = IAnalyticsProps & ComponentProps<"textarea"> & IDensityProps & ITextareaOwnProps;
declare function Textarea({ analytics, density, bounded, startHeight, className, ...props }: TextareaProps): ReactElement;
export { Textarea };
