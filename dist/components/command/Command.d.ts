import type { IAnalyticsProps } from "../../analytics/types.js";
import { type ComponentProps, type ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
import { Command as CommandPrimitive } from "cmdk";
import { Dialog, DialogContent } from "../Dialog.js";
import { ItemShortcut } from "../ItemShortcut.js";
type CommandProps = ComponentProps<typeof CommandPrimitive> & IDensityProps;
declare function Command({ density, className, value: valueProp, defaultValue, onValueChange, onKeyDown, loop, ref, ...props }: CommandProps): ReactElement;
type CommandDialogProps<Payload> = ComponentProps<typeof Dialog<Payload>> & IDensityProps & {
    title?: string;
    description?: string;
    className?: string;
    showCloseButton?: boolean;
    size?: ComponentProps<typeof DialogContent>["size"];
};
declare function CommandDialog<Payload>({ title, description, children, density, className, showCloseButton, size, ...props }: CommandDialogProps<Payload>): ReactElement;
declare function CommandInput({ className, ...props }: ComponentProps<typeof CommandPrimitive.Input>): ReactElement;
declare function CommandList({ className, ...props }: ComponentProps<typeof CommandPrimitive.List>): ReactElement;
declare function CommandEmpty({ className, ...props }: ComponentProps<typeof CommandPrimitive.Empty>): ReactElement;
declare function CommandGroup({ className, ...props }: ComponentProps<typeof CommandPrimitive.Group>): ReactElement;
declare function CommandSeparator({ className, ...props }: ComponentProps<typeof CommandPrimitive.Separator>): ReactElement;
type CommandItemProps = ComponentProps<typeof CommandPrimitive.Item> & IAnalyticsProps & {
    /**
     * Disables the item while keeping it reachable with the arrow keys, and shows why as visible secondary text that
     * the item references through `aria-describedby`.
     */
    disabledReason?: string;
    /** Runs instead of `onSelect` when Enter or a click selects an item with a disabled reason, to announce it. */
    onDisabledSelect?: () => void;
    /** Gives the item a minimum height of 44px when the primary pointer is coarse. */
    touchTarget?: boolean;
};
declare function CommandItem({ analytics, className, children, disabledReason, onDisabledSelect, ref, touchTarget, ...props }: CommandItemProps): ReactElement;
declare function CommandShortcut({ className, ...props }: ComponentProps<typeof ItemShortcut>): ReactElement;
export { Command, CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandSeparator, CommandShortcut, };
