import type { ICommands } from "../../command-core/types.js";
import { useCommandContext } from "./useCommandContext.js";

/** The commands given to the nearest `CommandProvider`. */
export function useCommandRegistry(): ICommands {
  return useCommandContext().commands;
}
