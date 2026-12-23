import { useSyncExternalStore } from "react";
import type { ICommandEntry } from "../../command-core/types.js";
import { useCommandRegistry } from "./useCommandRegistry.js";

/** Every command on offer now. */
export function useCommandEntries(): readonly ICommandEntry[] {
  const commands = useCommandRegistry();
  return useSyncExternalStore(commands.subscribe, commands.getEntries, commands.getEntries);
}
