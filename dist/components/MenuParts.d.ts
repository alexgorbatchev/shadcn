import type { IAnalyticsProps } from "../analytics/types.js";
import { ItemShortcut } from "./ItemShortcut.js";
import type { MenuLabelProps, MenuItemProps, MenuSubTriggerProps, MenuCheckboxItemProps, MenuRadioItemProps, MenuPopupProps } from "../menu/types.js";
import type { IDensityProps } from "../density/types.js";
import { type ComponentProps, type ReactElement } from "react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
/** The look of one menu row. A menu on another primitive, such as an assistant-ui one, takes it to match. */
export declare const menuItemClassName = "group/menu-item relative flex min-h-(--ag-item-min-h) items-center data-has-description:flex-wrap data-has-reason:flex-wrap data-has-reason:data-disabled:pointer-events-auto data-has-reason:data-disabled:opacity-100 data-has-reason:data-disabled:text-muted-foreground gap-control-gap data-has-reason:gap-y-2 rounded-md px-1.5 py-1 text-sm outline-hidden select-none [&:focus-visible:not([data-highlight-source=pointer]_*)]:outline-solid [&:focus-visible:not([data-highlight-source=pointer]_*)]:outline-(length:--focus-line) [&:focus-visible:not([data-highlight-source=pointer]_*)]:-outline-offset-2 [&:focus-visible:not([data-highlight-source=pointer]_*)]:outline-focus focus:bg-accent not-data-disabled:focus:text-accent-foreground not-data-disabled:not-data-[variant=destructive]:focus:[&_:not([data-slot=menu-item-description],[data-slot=menu-item-reason])]:text-accent-foreground data-inset:ps-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive control-text-trim";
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
