import { useIsoLayoutEffect } from "@base-ui/utils/useIsoLayoutEffect";
import { useRef, type RefObject } from "react";
import type { ICommand } from "../../command-core/types.js";
import { useCommandRegistry } from "./useCommandRegistry.js";

export interface IUseCommandsOptions {
  /** Offers the shortcuts only while focus is inside this element. */
  within?: RefObject<Element | null>;
  /** Switches off the shortcuts, and hides the commands, of everything added earlier. */
  exclusive?: boolean;
}

/**
 * Offers commands while the component is mounted. Pass the list as it is on every render: each command then runs with
 * the component's current props and state.
 */
export function useCommands<TContext>(
  list: readonly ICommand<TContext>[],
  { within, exclusive }: IUseCommandsOptions = {},
): void {
  const commands = useCommandRegistry();
  const latest = useRef(list);
  useIsoLayoutEffect(() => {
    latest.current = list;
  });
  useIsoLayoutEffect(
    () => commands.add(() => latest.current, { within: within && (() => within.current), exclusive }),
    [commands, within, exclusive],
  );
  useIsoLayoutEffect(() => commands.refresh());
}
