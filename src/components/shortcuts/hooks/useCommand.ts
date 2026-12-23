import { useSyncExternalStore } from "react";
import type { ICommandEntry } from "../../command-core/types.js";
import { useCommandRegistry } from "./useCommandRegistry.js";

/** One command or option by ID, or nothing while it is not offered. */
export function useCommand(id: string): ICommandEntry | undefined {
  const commands = useCommandRegistry();
  const read = (): ICommandEntry | undefined => commands.getEntry(id);
  return useSyncExternalStore(commands.subscribe, read, read);
}
