import {
  flattenEntries,
  rankEntries2
} from "./chunk-dmdveak3.js";

// src/components/command-core/createPaletteModel.ts
function groupItems(items, limit) {
  const groups = new Map;
  for (const { group, ...item } of items) {
    const list = groups.get(group) ?? [];
    groups.set(group, list);
    list.push(item);
  }
  return [...groups].map(([heading, list]) => ({
    heading,
    items: list.slice(0, limit),
    hiddenCount: Math.max(list.length - limit, 0)
  }));
}
function createPaletteModel2(commands, {
  recentLimit = 5,
  recentHeading = "Recent",
  groupLimit = 50,
  searchDelay = 120,
  commandId
} = {}) {
  const captured = commands.capture();
  const listed = captured.entries.filter((entry) => !entry.hiddenFrom.includes("palette"));
  const listeners = new Set;
  const found = new Map;
  const results = new Map;
  const failed = new Set;
  const waiting = new Set;
  let query = "";
  let parent = captured.entries.find((entry) => entry.id === commandId && entry.options);
  let request = new AbortController;
  let timer;
  let state;
  const remember = (entry, command) => {
    found.set(entry, command);
    const options = command.options?.(captured.context) ?? [];
    for (const option of entry.options ?? []) {
      const source = options.find((candidate) => candidate.id === option.id);
      if (source)
        remember(option, source);
    }
  };
  const describeFound = (command) => {
    const entry = captured.describe(command);
    if (entry)
      remember(entry, command);
    return entry;
  };
  const listRecents = () => captured.recents.flatMap(({ id, found: command }) => {
    const flat = command ? { entry: describeFound(command), parent: undefined } : flattenEntries(listed).find((candidate) => candidate.entry.id === id);
    if (!flat?.entry || flat.entry.disabledReason || flat.parent?.disabledReason)
      return [];
    const item = {
      entry: flat.entry,
      key: `recent:${id}`,
      parentLabel: flat.parent?.label,
      group: recentHeading
    };
    return [item];
  }).slice(0, recentLimit);
  const listCommands = () => {
    const ranked = rankEntries2(parent?.options ?? listed, query, commands.platform);
    return ranked.map((match) => ({
      entry: match.entry,
      key: `command:${match.entry.id}`,
      parentLabel: match.parentLabel,
      matchedKeyword: match.matchedKeyword,
      group: parent ? undefined : match.parentLabel ? findGroup(match) : match.entry.group
    }));
  };
  const findGroup = (match) => match.entry.group ?? listed.find((entry) => entry.options?.includes(match.entry))?.group;
  const listFound = () => [...results].flatMap(([source, entries]) => entries.map((entry) => ({ entry, key: `${source.id}:${entry.id}`, group: source.group })));
  const update = () => {
    const isStart = !parent && !query.trim();
    const items = [...isStart ? listRecents() : [], ...listCommands(), ...parent ? [] : listFound()];
    state = {
      query,
      groups: groupItems(items, groupLimit),
      parent,
      isLoading: waiting.size > 0,
      failedGroups: [...failed].map((source) => source.group)
    };
    for (const listener of listeners)
      listener();
  };
  const ask = async (source, text, { signal }) => {
    let entries = [];
    let hasFailed = false;
    try {
      const matches = await source.search(text, { context: captured.context, signal });
      if (!signal.aborted)
        entries = matches.map(describeFound).filter((entry) => entry !== undefined);
    } catch {
      hasFailed = true;
    }
    if (signal.aborted)
      return;
    waiting.delete(source);
    results.set(source, entries);
    if (hasFailed)
      failed.add(source);
    update();
  };
  const stop = () => {
    clearTimeout(timer);
    request.abort();
  };
  const search = () => {
    stop();
    request = new AbortController;
    waiting.clear();
    failed.clear();
    const text = query.trim();
    const asked = parent ? [] : captured.sources.filter((source) => text.length >= (source.minimumLength ?? 1));
    for (const source of results.keys())
      if (!asked.includes(source))
        results.delete(source);
    for (const source of asked)
      waiting.add(source);
    if (asked.length > 0)
      timer = setTimeout(() => {
        for (const source of asked)
          ask(source, text, request);
      }, searchDelay);
    update();
  };
  const run = (entry) => {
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
      if (next === query)
        return;
      query = next;
      search();
    },
    choose({ entry }) {
      if (!entry.options || entry.disabledReason)
        return () => run(entry);
      parent = entry;
      query = "";
      search();
      return;
    },
    back() {
      if (!parent)
        return;
      parent = undefined;
      query = "";
      search();
    },
    dispose: stop
  };
}

export { createPaletteModel2 };
