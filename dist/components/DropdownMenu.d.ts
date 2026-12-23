import type { IAnalyticsProps } from "../analytics/types.js";
import type { ReactElement } from "react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
declare function DropdownMenu<Payload>({ analytics, ...props }: MenuPrimitive.Root.Props<Payload> & IAnalyticsProps): ReactElement;
declare function DropdownMenuTrigger<Payload>({ ...props }: MenuPrimitive.Trigger.Props<Payload>): ReactElement;
export { MenuGroup as DropdownMenuGroup, MenuLabel as DropdownMenuLabel, MenuItem as DropdownMenuItem, MenuCheckboxItem as DropdownMenuCheckboxItem, MenuRadioGroup as DropdownMenuRadioGroup, MenuRadioItem as DropdownMenuRadioItem, MenuSeparator as DropdownMenuSeparator, MenuShortcut as DropdownMenuShortcut, MenuSub as DropdownMenuSub, MenuSubTrigger as DropdownMenuSubTrigger, MenuSubContent as DropdownMenuSubContent, } from "./MenuParts.js";
export { DropdownMenu, DropdownMenuTrigger };
export { MenuPortal as DropdownMenuPortal, MenuPopup as DropdownMenuContent } from "./MenuPopup.js";
