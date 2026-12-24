import type { MenuPopupProps } from "../menu/types.js";
import { type ReactElement } from "react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
/** The frame of a menu. A menu on another primitive, such as an assistant-ui one, takes it to match. */
declare const menuPopupClassName = "min-w-32 rounded-md border border-frame-edge bg-popover p-1 text-popover-foreground shadow-frame";
declare function MenuPortal({ container, ref, children, ...props }: MenuPrimitive.Portal.Props): ReactElement;
declare function MenuPopup({ density, width, align, alignOffset, side, sideOffset, point, className, ...props }: MenuPopupProps): ReactElement;
export { MenuPortal, MenuPopup, menuPopupClassName };
