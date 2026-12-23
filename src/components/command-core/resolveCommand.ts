import { isCharacterShortcut } from "./isCharacterShortcut.js";
import type {
  CommandText,
  ICommand,
  ICommandEntry,
  IShortcutPreset,
  IShortcutSettings,
  ShortcutPlatform,
} from "./types.js";

export interface IShortcutRules {
  platform: ShortcutPlatform;
  settings: IShortcutSettings;
  preset?: IShortcutPreset;
}

interface IShortcutSets {
  /** The shortcuts without the person's own changes. */
  defaults: readonly string[];
  /** The shortcuts in effect. */
  current: readonly string[];
  /** The ones that work now. */
  active: readonly string[];
}

const NONE: readonly never[] = [];

function readText<TContext>(text: CommandText<TContext>, context: TContext): string {
  return typeof text === "function" ? text(context) : text;
}

export function resolveShortcuts<TContext>(
  command: ICommand<TContext>,
  { platform, settings, preset }: IShortcutRules,
): IShortcutSets {
  const defaults = preset?.keymap[command.id] ?? command.shortcuts ?? NONE;
  const current = settings.keymap[command.id] ?? defaults;
  const active = settings.isSingleKeyEnabled
    ? current
    : current.filter((shortcut) => !isCharacterShortcut(shortcut, platform));
  return { defaults, current, active };
}

/** Describes a command for a context, or returns nothing when it is not offered. */
export function resolveCommand<TContext>(
  command: ICommand<TContext>,
  context: TContext,
  rules: IShortcutRules,
): ICommandEntry | undefined {
  const availability = command.when?.(context) ?? true;
  if (availability === false) return undefined;
  const shortcuts = resolveShortcuts(command, rules);
  return {
    id: command.id,
    label: readText(command.label, context),
    description: command.description === undefined ? undefined : readText(command.description, context),
    group: command.group,
    keywords: command.keywords ?? NONE,
    shortcuts: shortcuts.current,
    activeShortcuts: shortcuts.active,
    defaultShortcuts: shortcuts.defaults,
    disabledReason: typeof availability === "string" ? availability : undefined,
    hiddenFrom: command.hiddenFrom ?? NONE,
    options: command
      .options?.(context)
      .map((option) => resolveCommand(option, context, rules))
      .filter((option) => option !== undefined),
  };
}
