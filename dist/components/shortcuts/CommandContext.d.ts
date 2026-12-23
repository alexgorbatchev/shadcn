import { type ReactNode } from "react";
import type { ICommandEntry, ICommands } from "../command-core/types.js";
export interface ICommandContext {
    commands: ICommands;
    renderIcon?: (entry: ICommandEntry) => ReactNode;
}
export declare const CommandContext: import("react").Context<ICommandContext | null>;
