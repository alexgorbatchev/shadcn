import type { IToolbarMovedItem, IToolbarMovedItemStore } from "./types.js";

export function createToolbarMovedItemStore(): IToolbarMovedItemStore {
  let items: ReadonlyMap<string, IToolbarMovedItem> = new Map();
  const listeners = new Set<() => void>();
  return {
    getSnapshot: () => items,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    publish: (id, item) => {
      items = new Map(items).set(id, item);
      for (const listener of listeners) listener();
    },
  };
}
