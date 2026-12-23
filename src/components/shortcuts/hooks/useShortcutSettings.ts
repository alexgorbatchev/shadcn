import { useSyncExternalStore } from "react";
import type { IShortcutSettings } from "../../command-core/types.js";
import { useCommandRegistry } from "./useCommandRegistry.js";

/** The person's shortcut settings; change them with `setSettings` of the registry. */
export function useShortcutSettings(): IShortcutSettings {
  const commands = useCommandRegistry();
  return useSyncExternalStore(commands.subscribe, commands.getSettings, commands.getSettings);
}
