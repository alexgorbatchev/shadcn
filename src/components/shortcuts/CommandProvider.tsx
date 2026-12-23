"use client";

import { useEffect, useMemo, useState, type ReactElement, type ReactNode } from "react";
import type { ICommandEntry, ICommands } from "../command-core/types.js";
import { CommandContext } from "./CommandContext.js";

const ANNOUNCEMENT_MS = 5_000;

export interface ICommandProviderProps {
  /** From `createCommands`. */
  commands: ICommands;
  children: ReactNode;
  /** Draws a command's icon in palettes and menus. */
  renderIcon?: (entry: ICommandEntry) => ReactNode;
}

interface IAnnouncement {
  id: number;
  message: string;
}

/**
 * Gives commands to the components inside it, runs their shortcuts, and tells screen reader users why a command they
 * tried did not run.
 */
export function CommandProvider({ commands, children, renderIcon }: ICommandProviderProps): ReactElement {
  const [announcement, setAnnouncement] = useState<IAnnouncement>();
  useEffect(() => commands.listen(window), [commands]);
  useEffect(
    () =>
      commands.addRefusalListener(({ reason }) =>
        setAnnouncement((previous) => ({ id: (previous?.id ?? 0) + 1, message: reason })),
      ),
    [commands],
  );
  useEffect(() => {
    if (!announcement) return;
    const timer = setTimeout(() => setAnnouncement(undefined), ANNOUNCEMENT_MS);
    return () => clearTimeout(timer);
  }, [announcement]);
  const context = useMemo(() => ({ commands, renderIcon }), [commands, renderIcon]);
  return (
    <CommandContext value={context}>
      {children}
      <div data-slot="command-announcement" role="status" aria-live="polite" className="sr-only">
        {/* A new element each time, so a repeated reason is read again. */}
        {announcement && <span key={announcement.id}>{announcement.message}</span>}
      </div>
    </CommandContext>
  );
}
