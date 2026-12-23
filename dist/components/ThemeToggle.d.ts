import type { ReactElement } from "react";
import { type ToggleGroupProps } from "./ToggleGroup.js";
type ThemeToggleProps = Pick<ToggleGroupProps, "analytics" | "density" | "size" | "spacing" | "layout" | "disabled" | "id"> & {
    /** Show each choice as an icon named for assistive technology (the default), or as its visible label. */
    display?: "icon" | "label";
    /** The group's accessible name. */
    "aria-label"?: string;
    "data-testid"?: string;
};
/** Chooses the light, dark or system color theme of the surrounding `ThemeProvider`. */
declare function ThemeToggle({ display, "aria-label": label, ...props }: ThemeToggleProps): ReactElement;
export { ThemeToggle };
export type { ThemeToggleProps };
