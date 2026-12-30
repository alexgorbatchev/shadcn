import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { MenuPopupProps } from "../menu/types.js";
import { DropdownMenuTrigger } from "./DropdownMenu.js";
type ThemeMenuProps = IDensityProps & IAnalyticsProps & Pick<MenuPopupProps, "side" | "align" | "sideOffset" | "alignOffset"> & {
    /** Adds a second group that chooses the design preset from `THEME_PRESETS`. */
    presets?: boolean;
    /**
     * The element that opens the menu, such as a `Button` or a `SidebarMenuButton`. It receives the menu's
     * trigger props; leave it unset for a ghost icon button.
     */
    trigger?: ComponentProps<typeof DropdownMenuTrigger>["render"];
    /** Visible content after the icon of the chosen color mode, for a labelled button, usually text. It names the trigger. Plain text also pads the icon as a leading icon; any other content, such as one that hides on a phone, leaves the button's padding even. */
    label?: ReactNode;
    /** The trigger's whole content, in place of the mode icon and `label`. */
    children?: ReactNode;
    /** The trigger's accessible name. Defaults to "Color theme" for the bare icon, and to the visible content otherwise. */
    "aria-label"?: string;
    "data-testid"?: string;
};
/**
 * Opens a menu that chooses the light, dark or system color theme of the surrounding `ThemeProvider` and, with
 * `presets`, its design preset. The provider saves both choices.
 */
declare function ThemeMenu({ presets, trigger, label, children, "aria-label": ariaLabel, "data-testid": testId, density, analytics, align, side, sideOffset, alignOffset, }: ThemeMenuProps): ReactElement;
export { ThemeMenu };
export type { ThemeMenuProps };
