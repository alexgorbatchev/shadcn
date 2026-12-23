import type { ComponentProps, ReactElement } from "react";
import { Button } from "../Button.js";
type CommandButtonProps = Omit<ComponentProps<typeof Button>, "onClick" | "disabledReason"> & {
    commandId: string;
    /** Where the keys show: beside the label, in a tooltip with the command's name, or nowhere. */
    hint?: "inline" | "tooltip" | "none";
};
/**
 * A button that runs a command. The command supplies its icon, name, keys and the reason it cannot run; children replace
 * the icon and name people see. It is not shown while the command is not offered.
 */
export declare function CommandButton({ commandId, hint, children, size, ...props }: CommandButtonProps): ReactElement | null;
export {};
