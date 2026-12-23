import { createContext, type ReactNode } from "react";
import type { ICommandEntry, ICommands } from "../command-core/types.js";

export interface ICommandContext {
  commands: ICommands;
  renderIcon?: (entry: ICommandEntry) => ReactNode;
}

export const CommandContext = createContext<ICommandContext | null>(null);
