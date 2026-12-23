"use client";

import { Fragment, useState, type ComponentProps, type ReactElement } from "react";
import { rankEntries } from "../command-core/rankEntries.js";
import type { ICommandEntry } from "../command-core/types.js";
import {
  MenuEmpty,
  MenuFilterProvider,
  MenuInput,
  MenuItem,
  MenuList,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
} from "../MenuParts.js";
import { Text } from "../Text.js";
import { getAriaShortcuts } from "./getAriaShortcuts.js";
import { useCommand } from "./hooks/useCommand.js";
import { useCommandContext } from "./hooks/useCommandContext.js";
import { useCommandEntries } from "./hooks/useCommandEntries.js";
import { useCommandRegistry } from "./hooks/useCommandRegistry.js";
import { ShortcutKeys } from "./ShortcutHint.js";

/** A submenu with more options than this shows a filter and the first matches, so it never scrolls. */
const OPTION_LIMIT = 10;

interface IEntryProps extends Pick<ComponentProps<typeof MenuItem>, "variant" | "density"> {
  entry: ICommandEntry;
}

function EntryMenuItem({ entry, ...props }: IEntryProps): ReactElement {
  const { commands, renderIcon } = useCommandContext();
  const [shortcut] = entry.activeShortcuts;
  const run = (): void => void commands.run(entry.id, "menu");
  return (
    <MenuItem
      {...props}
      aria-keyshortcuts={getAriaShortcuts(entry, commands.platform)}
      description={entry.description}
      disabledReason={entry.disabledReason}
      onClick={run}
      // Running it again reports the refusal, which reads the reason out.
      onDisabledSelect={run}
    >
      {renderIcon?.(entry)}
      {entry.label}
      {shortcut !== undefined && (
        <MenuShortcut className="tracking-normal">
          <ShortcutKeys shortcut={shortcut} isDecorative />
        </MenuShortcut>
      )}
    </MenuItem>
  );
}

function OptionsMenu({ entry, density }: IEntryProps): ReactElement {
  const { platform } = useCommandRegistry();
  const { renderIcon } = useCommandContext();
  const [query, setQuery] = useState("");
  const options = entry.options ?? [];
  const isFiltered = options.length > OPTION_LIMIT;
  const matches = isFiltered ? rankEntries(options, query, platform).map((match) => match.entry) : options;
  const items = matches.slice(0, OPTION_LIMIT).map((option) => <EntryMenuItem key={option.id} entry={option} />);
  const hiddenCount = matches.length - items.length;
  const menu = (
    <MenuSub>
      <MenuSubTrigger density={density}>
        {renderIcon?.(entry)}
        {entry.label}
      </MenuSubTrigger>
      <MenuSubContent density={density} aria-label={entry.label}>
        {isFiltered ? (
          <>
            <MenuInput aria-label={`Filter ${entry.label}`} placeholder="Filter…" />
            <MenuList>{items}</MenuList>
            <MenuEmpty>No matches</MenuEmpty>
            {hiddenCount > 0 && (
              <Text size="xs" tone="muted" className="px-1.5 py-1">
                {hiddenCount} more, type to narrow
              </Text>
            )}
          </>
        ) : (
          items
        )}
      </MenuSubContent>
    </MenuSub>
  );
  return isFiltered ? (
    <MenuFilterProvider filter={null} value={query} onValueChange={setQuery}>
      {menu}
    </MenuFilterProvider>
  ) : (
    menu
  );
}

type CommandMenuItemProps = Omit<IEntryProps, "entry"> & { commandId: string };

/**
 * A menu item that runs a command, for any menu of this package. The command supplies its name, keys, description and
 * the reason it cannot run; one with options becomes a submenu. It is not shown while the command is not offered.
 */
export function CommandMenuItem({ commandId, ...props }: CommandMenuItemProps): ReactElement | null {
  const entry = useCommand(commandId);
  if (!entry) return null;
  return entry.options && !entry.disabledReason ? (
    <OptionsMenu entry={entry} {...props} />
  ) : (
    <EntryMenuItem entry={entry} {...props} />
  );
}

interface ICommandMenuItemsProps {
  /** Command IDs in sections, which separators divide. Sections with nothing on offer are left out. */
  sections: readonly (readonly string[])[];
}

/** The items of a whole menu, from commands. */
export function CommandMenuItems({ sections }: ICommandMenuItemsProps): ReactElement {
  const commands = useCommandRegistry();
  // Subscribes to availability, which decides the sections that need a separator.
  useCommandEntries();
  const offered = sections
    .map((ids) => ids.filter((id) => commands.getEntry(id) !== undefined))
    .filter((ids) => ids.length > 0);
  return (
    <>
      {offered.map((ids, index) => (
        <Fragment key={ids.join(" ")}>
          {index > 0 && <MenuSeparator />}
          {ids.map((id) => (
            <CommandMenuItem key={id} commandId={id} />
          ))}
        </Fragment>
      ))}
    </>
  );
}
