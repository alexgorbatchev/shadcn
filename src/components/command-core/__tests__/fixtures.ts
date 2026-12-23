import { createCommands } from "../createCommands.js";
import type { ICommand, ICommands, ICommandsOptions } from "../types.js";
import type { IFixtureContext, IPressOptions } from "./helpers.js";

/** Commands for an app whose only state is what is selected. */
export function factory_commands(options: Partial<ICommandsOptions<IFixtureContext>> = {}): ICommands<IFixtureContext> {
  return createCommands<IFixtureContext>({ context: () => ({ selection: [] }), platform: "linux", ...options });
}

export function factory_command(
  id: string,
  shortcut: string,
  options: Partial<ICommand<IFixtureContext>> = {},
): ICommand<IFixtureContext> {
  return { id, label: id, shortcuts: [shortcut], run: () => undefined, ...options };
}

export function factory_keyEvent(key: string, options: IPressOptions = {}): KeyboardEvent {
  const { at, type = "keydown", ...init } = options;
  const event = new KeyboardEvent(type, { key, bubbles: true, cancelable: true, composed: true, ...init });
  if (at !== undefined) Object.defineProperty(event, "timeStamp", { value: at });
  return event;
}
