import { detectPlatform } from "@tanstack/hotkeys";
import { createKeyListener, type IKeyBinding } from "./createKeyListener.js";
import { flattenEntries } from "./flattenEntries.js";
import { formatShortcut } from "./formatShortcut.js";
import { parseShortcut } from "./parseShortcut.js";
import { resolveCommand, resolveShortcuts, type IShortcutRules } from "./resolveCommand.js";
import type {
  CommandRunResult,
  CommandTrigger,
  ICommand,
  ICommandCapture,
  ICommandEntry,
  ICommandLayerOptions,
  ICommandRecent,
  ICommandRefusal,
  ICommands,
  ICommandsOptions,
  ICommandSource,
  IShortcutConflict,
  IShortcutSettings,
} from "./types.js";

const RECENT_LIMIT = 20;
const NOT_OFFERED = "This command is not available here";

interface ILayer<TContext> {
  read: () => readonly ICommand<TContext>[];
  /** The element the shortcuts are limited to; null while it is missing. */
  getArea?: () => Element | null;
  isExclusive: boolean;
}

interface IPlacedCommand<TContext> {
  command: ICommand<TContext>;
  layer: ILayer<TContext>;
}

function isFunction(value: unknown): value is () => void {
  return typeof value === "function";
}

/** Commands and their options, each command before its options. */
function flatten<TContext>(commands: readonly ICommand<TContext>[], context: TContext): readonly ICommand<TContext>[] {
  return commands.flatMap((command) => [command, ...flatten(command.options?.(context) ?? [], context)]);
}

/**
 * Holds an app's commands and runs them, without React. Shortcuts, palettes, menus, buttons and scripts all go through
 * the same checks, so a command that cannot run says why wherever it was started.
 */
export function createCommands<TContext>({
  context: readContext,
  platform = detectPlatform(),
  presets = [],
  settings: savedSettings,
  onSettingsChange,
  isKeyTaken,
  onRun,
  onRefused,
}: ICommandsOptions<TContext>): ICommands<TContext> {
  const layers = new Set<ILayer<TContext>>();
  const sources = new Set<ICommandSource<TContext>>();
  const listeners = new Set<() => void>();
  const refusalListeners = new Set<(refusal: ICommandRefusal) => void>();
  const choosers = new Set<(id: string) => void>();
  let settings: IShortcutSettings = { keymap: {}, isSingleKeyEnabled: true, ...savedSettings };
  let recents: readonly ICommandRecent<TContext>[] = [];
  let entries: readonly ICommandEntry[] = [];
  let hiddenEntries: readonly ICommandEntry[] = [];
  let signature = "";
  /** Whether the entries are older than the last change; they are read again when someone asks for them. */
  let isStale = false;

  const getRules = (): IShortcutRules => ({
    platform,
    settings,
    preset: presets.find((preset) => preset.id === settings.presetId),
  });

  /** The layers that an exclusive one leaves on, latest first. */
  const getOpenLayers = (): readonly ILayer<TContext>[] => {
    const latestFirst = [...layers].reverse();
    const exclusive = latestFirst.findIndex((layer) => layer.isExclusive);
    return exclusive < 0 ? latestFirst : latestFirst.slice(0, exclusive + 1);
  };

  const resolveLayers = (from: readonly ILayer<TContext>[], context: TContext): readonly ICommandEntry[] => {
    const rules = getRules();
    const found = new Map<string, ICommandEntry>();
    // Later layers win when two offer the same command, and the list keeps the order the layers were added in.
    for (const layer of [...from].reverse()) {
      for (const command of layer.read()) {
        const entry = resolveCommand(command, context, rules);
        if (!entry) continue;
        found.delete(entry.id);
        found.set(entry.id, entry);
      }
    }
    return [...found.values()];
  };

  const readEntries = (): void => {
    isStale = false;
    const context = readContext();
    const next = resolveLayers(getOpenLayers(), context);
    const nextHidden = [...layers].some((layer) => layer.isExclusive)
      ? resolveLayers([...layers].reverse(), context)
      : [];
    const nextSignature = JSON.stringify([next, nextHidden, settings]);
    if (nextSignature === signature) return;
    signature = nextSignature;
    entries = next;
    hiddenEntries = nextHidden;
    for (const listener of listeners) listener();
  };

  // An app adds its commands while it starts, before the state they depend on exists, so nothing is read until then.
  const refresh = (): void => {
    isStale = true;
    if (listeners.size > 0) readEntries();
  };

  const getEntries = (): readonly ICommandEntry[] => {
    if (isStale) readEntries();
    return entries;
  };

  const findCommand = (id: string, context: TContext): ICommand<TContext> | undefined => {
    let hidden: ICommand<TContext> | undefined;
    for (const layer of [...layers].reverse()) {
      const command = flatten(layer.read(), context).findLast((candidate) => candidate.id === id);
      if (command && command.when?.(context) !== false) return command;
      hidden ??= command;
    }
    return hidden;
  };

  const refuse = (id: string, label: string, trigger: CommandTrigger, reason: string): CommandRunResult => {
    const refusal: ICommandRefusal = { id, label, trigger, reason };
    onRefused?.(refusal);
    for (const listener of refusalListeners) listener(refusal);
    return { hasRun: false, reason };
  };

  const runCommand = (
    command: ICommand<TContext>,
    context: TContext,
    trigger: CommandTrigger,
    isFound = false,
  ): CommandRunResult => {
    const entry = resolveCommand(command, context, getRules());
    if (!entry) return refuse(command.id, command.id, trigger, NOT_OFFERED);
    if (entry.disabledReason) return refuse(entry.id, entry.label, trigger, entry.disabledReason);
    if (!command.run) {
      const [chooser] = [...choosers].reverse();
      if (!chooser) return refuse(entry.id, entry.label, trigger, `Choose one of the options of ${entry.label}`);
      chooser(entry.id);
      return { hasRun: true, value: undefined };
    }
    if (!entry.hiddenFrom.includes("palette"))
      recents = [
        { id: entry.id, found: isFound ? command : undefined },
        ...recents.filter((recent) => recent.id !== entry.id),
      ].slice(0, RECENT_LIMIT);
    onRun?.({ id: entry.id, label: entry.label, trigger });
    return { hasRun: true, value: command.run(context, trigger) };
  };

  const runById = (id: string, context: TContext, trigger: CommandTrigger): CommandRunResult => {
    const command = findCommand(id, context);
    return command ? runCommand(command, context, trigger) : refuse(id, id, trigger, `There is no command named ${id}`);
  };

  /** The commands whose shortcuts can be pressed with this focus, the area closest to the focus first. */
  const getPlacedCommands = (path: readonly Element[], context: TContext): readonly IPlacedCommand<TContext>[] =>
    getOpenLayers()
      .map((layer) => {
        const area = layer.getArea?.();
        return { layer, depth: layer.getArea ? (area ? path.indexOf(area) : -1) : path.length };
      })
      .filter(({ depth }) => depth >= 0)
      .sort((left, right) => left.depth - right.depth)
      .flatMap(({ layer }) => [...flatten(layer.read(), context)].reverse().map((command) => ({ command, layer })));

  const getBindings = (path: readonly Element[]): readonly IKeyBinding[] => {
    const context = readContext();
    const rules = getRules();
    return getPlacedCommands(path, context).flatMap(({ command, layer }) =>
      resolveShortcuts(command, rules).active.map((shortcut) => ({
        steps: parseShortcut(shortcut, platform),
        area: layer.getArea?.() ?? null,
        inText: command.inText ?? false,
        repeat: command.repeat ?? false,
        isTaken: (event) => {
          const entry = isKeyTaken && resolveCommand(command, context, rules);
          return entry ? isKeyTaken(event, entry) : false;
        },
        isOffered: () => command.when?.(context) !== false,
        run: () => {
          const result = runCommand(command, context, "shortcut");
          return command.hold && result.hasRun && isFunction(result.value) ? result.value : undefined;
        },
      })),
    );
  };

  const getLayerPlace = (layer: ILayer<TContext>): string | Element | null =>
    layer.getArea ? layer.getArea() : layer.isExclusive ? "exclusive" : "page";

  const findConflicts = (id: string, shortcut: string): readonly IShortcutConflict[] => {
    const context = readContext();
    const rules = getRules();
    const placed = [...layers].flatMap((layer) =>
      flatten(layer.read(), context).map((command) => ({ command, place: getLayerPlace(layer) })),
    );
    const places = new Set(placed.filter(({ command }) => command.id === id).map(({ place }) => place));
    // Compared by label, so a character and the position that types it count as the same key.
    const read = (value: string): readonly string[] =>
      formatShortcut(value, platform).steps.map((step) => step.join("+"));
    const wanted = read(shortcut);
    const conflicts = new Map<string, IShortcutConflict>();
    for (const { command, place } of placed) {
      if (command.id === id || !places.has(place)) continue;
      const used = resolveShortcuts(command, rules).current.find((candidate) => {
        const steps = read(candidate);
        const length = Math.min(steps.length, wanted.length);
        return length > 0 && steps.slice(0, length).every((step, index) => step === wanted[index]);
      });
      const label = used && resolveCommand({ ...command, when: undefined }, context, rules)?.label;
      if (used && label) conflicts.set(command.id, { id: command.id, label, shortcut: used });
    }
    return [...conflicts.values()];
  };

  const capture = (): ICommandCapture<TContext> => {
    const context = readContext();
    return {
      context,
      entries: resolveLayers(getOpenLayers(), context),
      recents,
      sources: [...sources],
      describe: (command) => resolveCommand(command, context, getRules()),
      run: (id, trigger = "script") => runById(id, context, trigger),
      runCommand: (command, trigger = "script") => runCommand(command, context, trigger, true),
    };
  };

  return {
    platform,
    presets,
    add(commands, { within, exclusive = false }: ICommandLayerOptions = {}) {
      const layer: ILayer<TContext> = {
        read: typeof commands === "function" ? commands : () => commands,
        getArea: within && (() => (typeof within === "function" ? within() : within) ?? null),
        isExclusive: exclusive,
      };
      layers.add(layer);
      refresh();
      return () => {
        if (layers.delete(layer)) refresh();
      };
    },
    addSource(source) {
      sources.add(source);
      return () => void sources.delete(source);
    },
    addChooser(chooser) {
      choosers.add(chooser);
      return () => void choosers.delete(chooser);
    },
    addRefusalListener(listener) {
      refusalListeners.add(listener);
      return () => void refusalListeners.delete(listener);
    },
    getEntries,
    getEntry: (id) => flattenEntries([...getEntries(), ...hiddenEntries]).find(({ entry }) => entry.id === id)?.entry,
    run: (id, trigger = "script") => runById(id, readContext(), trigger),
    capture,
    refresh,
    subscribe(listener) {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    listen: (target) => createKeyListener({ target, platform, getBindings }),
    getSettings: () => settings,
    setSettings(changes) {
      settings = { ...settings, ...changes };
      refresh();
      onSettingsChange?.(settings);
    },
    findConflicts,
  };
}
