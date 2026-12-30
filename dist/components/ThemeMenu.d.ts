import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import type { MenuPopupProps } from "../menu/types.js";
import { DropdownMenuTrigger } from "./DropdownMenu.js";
type ThemeMenuProps = IDensityProps & Pick<MenuPopupProps, "side" | "align" | "sideOffset" | "alignOffset"> & {
    /** Adds a second group that chooses the design preset from `THEME_PRESETS`. */
    presets?: boolean;
    /**
     * The element that opens the menu, such as a `Button` or a `SidebarMenuButton`. It receives the menu's
     * trigger props; leave it unset for a ghost icon button.
     */
    trigger?: ComponentProps<typeof DropdownMenuTrigger>["render"];
    /**
     * The trigger's content. Leave it unset for an icon that shows the chosen color mode; pass an icon and a label
     * for a labelled button.
     */
    children?: ReactNode;
    /** The trigger's accessible name. Defaults to "Color theme" for the icon, and to the visible content when `children` is set. */
    "aria-label"?: string;
    "data-testid"?: string;
};
/**
 * Opens a menu that chooses the light, dark or system color theme of the surrounding `ThemeProvider` and, with
 * `presets`, its design preset. The provider saves both choices.
 */
declare function ThemeMenu({ presets, trigger, children, "aria-label": label, "data-testid": testId, density, align, side, sideOffset, alignOffset, }: ThemeMenuProps): ReactElement;
export { ThemeMenu };
export type { ThemeMenuProps };
