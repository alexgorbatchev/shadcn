import { flattenEntries } from "./flattenEntries.js";
import { rankEntries, type IRankedEntry } from "./rankEntries.js";
import type {
  CommandRunResult,
  ICommand,
  ICommandEntry,
  ICommandPaletteModel,
  ICommandPaletteOptions,
  ICommands,
  ICommandSource,
  IPaletteGroup,
  IPaletteItem,
  IPaletteState,
} from "./types.js";

interface IListedItem extends IPaletteItem {
  group?: string;
}

function groupItems(items: readonly IListedItem[], limit: number): readonly IPaletteGroup[] {
  const groups = new Map<string | undefined, IPaletteItem[]>();
  for (const { group, ...item } of items) {
    const list = groups.get(group) ?? [];
    groups.set(group, list);
    list.push(item);
  }
  return [...groups].map(([heading, list]) => ({
    heading,
    items: list.slice(0, limit),
    hiddenCount: Math.max(list.length - limit, 0),
  }));
}

/**
 * The state of a command palette, without any UI: what is listed for a query, a command's options, recent commands and
 * the results of sources, which may arrive later. Create one when the palette opens; it keeps acting on what was
 * selected then.
 */
export function createPaletteModel<TContext>(
  commands: ICommands<TContext>,
  {
    recentLimit = 5,
    recentHeading = "Recent",
    groupLimit = 50,
    searchDelay = 120,
    commandId,
  }: ICommandPaletteOptions = {},
): ICommandPaletteModel {
  const captured = commands.capture();
  const listed = captured.entries.filter((entry) => !entry.hiddenFrom.includes("palette"));
  const listeners = new Set<() => void>();
  /** The commands sources returned and their options, which the registry does not know. */
  const found = new Map<ICommandEntry, ICommand<TContext>>();
  const results = new Map<ICommandSource<TContext>, readonly ICommandEntry[]>();
  const failed = new Set<ICommandSource<TContext>>();
  const waiting = new Set<ICommandSource<TContext>>();
  let query = "";
  let parent = captured.entries.find((entry) => entry.id === commandId && entry.options);
  let request = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let state: IPaletteState;

  const remember = (entry: ICommandEntry, command: ICommand<TContext>): void => {
    found.set(entry, command);
    const options = command.options?.(captured.context) ?? [];
    for (const option of entry.options ?? []) {
      const source = options.find((candidate) => candidate.id === option.id);
      if (source) remember(option, source);
    }
  };

  const describeFound = (command: ICommand<TContext>): ICommandEntry | undefined => {
    const entry = captured.describe(command);
    if (entry) remember(entry, command);
    return entry;
  };

  const listRecents = (): readonly IListedItem[] =>
    captured.recents
      .flatMap(({ id, found: command }) => {
        const flat = command
          ? { entry: describeFound(command), parent: undefined }
          : flattenEntries(listed).find((candidate) => candidate.entry.id === id);
        if (!flat?.entry || flat.entry.disabledReason || flat.parent?.disabledReason) return [];
        const item: IListedItem = {
          entry: flat.entry,
          key: `recent:${id}`,
          parentLabel: flat.parent?.label,
          group: recentHeading,
        };
        return [item];
      })
      .slice(0, recentLimit);

  const listCommands = (): readonly IListedItem[] => {
    const ranked = rankEntries(parent?.options ?? listed, query, commands.platform);
    return ranked.map((match) => ({
      entry: match.entry,
      key: `command:${match.entry.id}`,
      parentLabel: match.parentLabel,
      matchedKeyword: match.matchedKeyword,
      group: parent ? undefined : match.parentLabel ? findGroup(match) : match.entry.group,
    }));
  };

  /** An option is listed under its command's heading. */
  const findGroup = (match: IRankedEntry): string | undefined =>
    match.entry.group ?? listed.find((entry) => entry.options?.includes(match.entry))?.group;

  const listFound = (): readonly IListedItem[] =>
    [...results].flatMap(([source, entries]) =>
      entries.map((entry) => ({ entry, key: `${source.id}:${entry.id}`, group: source.group })),
    );

  const update = (): void => {
    const isStart = !parent && !query.trim();
    const items = [...(isStart ? listRecents() : []), ...listCommands(), ...(parent ? [] : listFound())];
    state = {
      query,
      groups: groupItems(items, groupLimit),
      parent,
      isLoading: waiting.size > 0,
      failedGroups: [...failed].map((source) => source.group),
    };
    for (const listener of listeners) listener();
  };

  const ask = async (source: ICommandSource<TContext>, text: string, { signal }: AbortController): Promise<void> => {
    let entries: readonly ICommandEntry[] = [];
    let hasFailed = false;
    try {
      const matches = await source.search(text, { context: captured.context, signal });
      if (!signal.aborted) entries = matches.map(describeFound).filter((entry) => entry !== undefined);
    } catch {
      hasFailed = true;
    }
    if (signal.aborted) return;
    waiting.delete(source);
    results.set(source, entries);
    if (hasFailed) failed.add(source);
    update();
  };

  const stop = (): void => {
    clearTimeout(timer);
    request.abort();
  };

  const search = (): void => {
    stop();
    request = new AbortController();
    waiting.clear();
    failed.clear();
    const text = query.trim();
    const asked = parent ? [] : captured.sources.filter((source) => text.length >= (source.minimumLength ?? 1));
    // Results for the previous query stay until the new ones arrive, unless nothing will replace them.
    for (const source of results.keys()) if (!asked.includes(source)) results.delete(source);
    for (const source of asked) waiting.add(source);
    if (asked.length > 0)
      timer = setTimeout(() => {
        for (const source of asked) void ask(source, text, request);
      }, searchDelay);
    update();
  };

  const run = (entry: ICommandEntry): CommandRunResult => {
    const command = found.get(entry);
    return command ? captured.runCommand(command, "palette") : captured.run(entry.id, "palette");
  };

  search();
  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    setQuery(next) {
      if (next === query) return;
      query = next;
      search();
    },
    choose({ entry }) {
      if (!entry.options || entry.disabledReason) return () => run(entry);
      parent = entry;
      query = "";
      search();
      return undefined;
    },
    back() {
      if (!parent) return;
      parent = undefined;
      query = "";
      search();
    },
    dispose: stop,
  };
}
