import { type ComponentProps, type ReactElement, type ReactNode } from "react";
import { Button } from "./Button.js";
import { DropdownMenuTrigger } from "./DropdownMenu.js";
import { ContextMenuTrigger } from "./ContextMenu.js";
interface IActionsMenuProps {
    label: string;
    items: ReactNode;
    children?: ReactNode;
    size?: "icon-xs" | "icon-sm" | "sm";
    variant?: ComponentProps<typeof Button>["variant"];
    disabled?: boolean;
    trigger?: ComponentProps<typeof DropdownMenuTrigger>["render"];
    contextTarget?: ComponentProps<typeof ContextMenuTrigger>["render"];
}
declare function ActionsMenu({ children, contextTarget, ...props }: IActionsMenuProps): ReactElement;
type ActionsMenuTriggerProps = Omit<ComponentProps<typeof DropdownMenuTrigger>, "handle">;
declare function ActionsMenuTrigger({ children, render, ...props }: ActionsMenuTriggerProps): ReactElement;
declare function ActionsMenuContextTarget(props: ComponentProps<typeof ContextMenuTrigger>): ReactElement;
declare function ActionsMenuContextContent(): ReactElement;
export { ActionsMenu, ActionsMenuTrigger, ActionsMenuContextTarget, ActionsMenuContextContent };
export type { IActionsMenuProps, ActionsMenuTriggerProps };
