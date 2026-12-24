import type { IAnalyticsProps } from "../analytics/types.js";
import { ItemShortcut } from "./ItemShortcut.js";
import type { MenuLabelProps, MenuItemProps, MenuSubTriggerProps, MenuCheckboxItemProps, MenuRadioItemProps, MenuPopupProps } from "../menu/types.js";
import type { IDensityProps } from "../density/types.js";
import { type ComponentProps, type ReactElement } from "react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
declare function MenuGroup({ ...props }: MenuPrimitive.Group.Props): ReactElement;
declare function MenuLabel({ density, className, inset, ...props }: MenuLabelProps): ReactElement;
declare function MenuItem({ analytics, density, className, inset, variant, description, disabledReason, onDisabledSelect, children, ...props }: MenuItemProps & IAnalyticsProps): ReactElement;
type MenuLinkItemProps = MenuPrimitive.LinkItem.Props & IDensityProps & IAnalyticsProps & {
    inset?: boolean;
    variant?: "default" | "destructive";
};
declare function MenuLinkItem({ analytics, density, className, inset, variant, children, ...props }: MenuLinkItemProps): ReactElement;
declare function MenuSub({ analytics, ...props }: MenuPrimitive.SubmenuRoot.Props & IAnalyticsProps): ReactElement;
declare function MenuSubTrigger({ density, className, inset, children, ...props }: MenuSubTriggerProps): ReactElement;
declare function MenuSubContent({ density, align, alignOffset, side, sideOffset, className, ...props }: MenuPopupProps): ReactElement;
/**
 * Makes the menu or submenu it wraps filterable: put a `MenuInput` at the top of its content and its items in a
 * `MenuList`. Pass `filter={null}` with a controlled `value` to render the matching items yourself, for example to show
 * only as many as fit.
 */
declare function MenuFilterProvider(props: MenuPrimitive.FilterProvider.Props): ReactElement;
type MenuInputProps = MenuPrimitive.Input.Props & IDensityProps;
/** The filter field of a `MenuFilterProvider` menu; typing narrows the items while the arrows keep moving among them. */
declare function MenuInput({ density, className, ...props }: MenuInputProps): ReactElement;
/** The items of a filterable menu, so the filter field can share the popup with them. */
declare function MenuList(props: MenuPrimitive.List.Props): ReactElement;
type MenuEmptyProps = MenuPrimitive.Empty.Props & IDensityProps;
/** Shown in a filterable menu when no item matches its query. */
declare function MenuEmpty({ density, className, ...props }: MenuEmptyProps): ReactElement;
declare function MenuCheckboxItem({ analytics, density, className, children, checked, inset, ...props }: MenuCheckboxItemProps & IAnalyticsProps): ReactElement;
declare function MenuRadioGroup({ analytics, ...props }: MenuPrimitive.RadioGroup.Props & IAnalyticsProps): ReactElement;
declare function MenuRadioItem({ density, className, children, inset, ...props }: MenuRadioItemProps): ReactElement;
type MenuSeparatorProps = MenuPrimitive.Separator.Props & IDensityProps;
declare function MenuSeparator({ density, className, ...props }: MenuSeparatorProps): ReactElement;
type MenuShortcutProps = ComponentProps<typeof ItemShortcut>;
declare function MenuShortcut(props: MenuShortcutProps): ReactElement;
export { MenuGroup, MenuLabel, MenuItem, MenuLinkItem, MenuCheckboxItem, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuShortcut, MenuSub, MenuSubTrigger, MenuSubContent, MenuFilterProvider, MenuInput, MenuList, MenuEmpty, };
