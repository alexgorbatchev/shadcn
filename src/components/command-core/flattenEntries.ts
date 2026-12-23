import type { ICommandEntry } from "./types.js";

export interface IFlatEntry {
  entry: ICommandEntry;
  /** The command whose option this is. */
  parent?: ICommandEntry;
}

/** Entries and their options, each entry before its options. */
export function flattenEntries(entries: readonly ICommandEntry[], parent?: ICommandEntry): readonly IFlatEntry[] {
  return entries.flatMap((entry) => [{ entry, parent }, ...flattenEntries(entry.options ?? [], entry)]);
}
