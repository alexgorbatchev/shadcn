import type { ICommandEntry } from "../command-core/types.js";

export interface IShortcutRow {
  entry: ICommandEntry;
  /** The command's name, after the name of the command whose option it is. */
  label: string;
  isOption: boolean;
}

export interface IShortcutGroup {
  heading: string;
  rows: readonly IShortcutRow[];
}

function collectRows(
  entries: readonly ICommandEntry[],
  group: string,
  parentLabel?: string,
): readonly (IShortcutRow & { group: string })[] {
  return entries.flatMap((entry) => {
    const label = parentLabel ? `${parentLabel}: ${entry.label}` : entry.label;
    const own = entry.group ?? group;
    return [
      { entry, label, group: own, isOption: parentLabel !== undefined },
      ...collectRows(entry.options ?? [], own, entry.label),
    ];
  });
}

/** Commands and options under their headings, in the order the headings first appear. */
export function groupEntries(
  entries: readonly ICommandEntry[],
  isShown: (row: IShortcutRow) => boolean,
  ungroupedHeading: string,
): readonly IShortcutGroup[] {
  const groups = new Map<string, IShortcutRow[]>();
  for (const { group, ...row } of collectRows(entries, ungroupedHeading)) {
    if (row.entry.hiddenFrom.includes("shortcuts") || !isShown(row)) continue;
    const rows = groups.get(group) ?? [];
    groups.set(group, rows);
    rows.push(row);
  }
  return [...groups].map(([heading, rows]) => ({ heading, rows }));
}
