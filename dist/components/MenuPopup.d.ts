import type { MenuPopupProps } from "../menu/types.js";
import { type ReactElement } from "react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
declare function MenuPortal({ container, ref, children, ...props }: MenuPrimitive.Portal.Props): ReactElement;
declare function MenuPopup({ density, width, align, alignOffset, side, sideOffset, point, className, ...props }: MenuPopupProps): ReactElement;
export { MenuPortal, MenuPopup };
