import type { ComponentProps, ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
type ItemShortcutProps = ComponentProps<"span"> & IDensityProps;
/** The keys at the end of a menu or command row. Every menu and `Command` draw their shortcuts with it. */
export declare function ItemShortcut({ density, className, children, ...props }: ItemShortcutProps): ReactElement;
export {};
