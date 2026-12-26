import type { ReactElement } from "react";
import { useRender } from "@base-ui/react/use-render";
import type { Density, IDensityProps } from "../density/types.js";
type FocusTargetState = {
    slot: "focus-target";
    marked: boolean;
    density?: Density;
};
type FocusTargetProps = useRender.ComponentProps<"div", FocusTargetState> & IDensityProps & {
    /** Draws the two-tone mark of a jump target around the content, until the app clears it. */
    marked?: boolean;
};
/**
 * Content the app moves focus to, such as the message a link opens or the entry a "Show changes" button reveals, so
 * the next Tab and a screen reader continue from there. It is not a stop for the Tab key and draws no focus ring,
 * because nothing on it can be operated; set `marked` when people have to see where they landed.
 */
declare function FocusTarget({ marked, density, className, render, ...props }: FocusTargetProps): ReactElement;
export { FocusTarget };
export type { FocusTargetProps };
