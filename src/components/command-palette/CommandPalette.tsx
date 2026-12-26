"use client";

import { IconSlot } from "../IconSlot.js";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactElement, type ReactNode } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { createPaletteModel } from "../command-core/createPaletteModel.js";
import type { ICommandPaletteOptions, IPaletteItem } from "../command-core/types.js";
import type { IDensityProps } from "../../density/types.js";
import { cn } from "../../utils/cn.js";
import { Button } from "../Button.js";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "../command/Command.js";
import { Text } from "../Text.js";
import { UNGROUPED_HEADING } from "../shortcuts/constants.js";
import { getAriaShortcuts } from "../shortcuts/getAriaShortcuts.js";
import { useCommandContext } from "../shortcuts/hooks/useCommandContext.js";
import { useCommands } from "../shortcuts/hooks/useCommands.js";
import { ShortcutKeys } from "../shortcuts/ShortcutHint.js";

const OPEN_PALETTE_ID = "palette.open";
const CLOSE_PALETTE_ID = "palette.close";
const DEFAULT_SHORTCUTS = ["Mod+K"];

interface IPaletteLook extends IDensityProps {
  title: string;
  placeholder: string;
  /** Replaces what a row shows; the palette keeps the row itself, its keys and its reason. */
  renderItem?: (item: IPaletteItem) => ReactNode;
  /** Shown when nothing matches. */
  renderEmpty?: (query: string) => ReactNode;
}

interface IPaletteItemContentProps {
  item: IPaletteItem;
  icon: ReactNode;
}

function PaletteItemContent({ item, icon }: IPaletteItemContentProps): ReactElement {
  const { entry, parentLabel, matchedKeyword } = item;
  const note = cn(
    "wrap-anywhere whitespace-normal text-xs text-muted-foreground",
    icon && "ps-[calc(1rem+var(--ag-control-gap))]",
  );
  return (
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="flex min-w-0 items-start gap-control-gap">
        {icon && <IconSlot>{icon}</IconSlot>}
        <span className="truncate">
          {parentLabel && (
            <>
              <span className="text-muted-foreground">
                {parentLabel} {/* Part of the line, so it truncates with it. */}
                <IconSlot>
                  <ChevronRightIcon aria-hidden className="size-4 rtl:rotate-180" />
                </IconSlot>
              </span>{" "}
            </>
          )}
          {entry.label}
        </span>
      </span>
      {entry.description && <span className={note}>{entry.description}</span>}
      {matchedKeyword && <span className={note}>Matches {matchedKeyword}</span>}
    </span>
  );
}

interface IPaletteDialogProps extends IPaletteLook {
  options: ICommandPaletteOptions;
  shortcuts: readonly string[];
  onClose: () => void;
}

function PaletteDialog({
  options,
  shortcuts,
  onClose,
  title,
  placeholder,
  renderItem,
  renderEmpty = (query) => `Nothing matches “${query}”`,
  density,
}: IPaletteDialogProps): ReactElement {
  const { commands, renderIcon } = useCommandContext();
  const [model] = useState(() => createPaletteModel(commands, options));
  const { query, groups, parent, isLoading, failedGroups } = useSyncExternalStore(model.subscribe, model.getState);
  const [highlight, setHighlight] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => () => model.dispose(), [model]);
  // The shortcut that opened the palette closes it again.
  useCommands(
    [{ id: CLOSE_PALETTE_ID, label: "Close", hiddenFrom: ["palette", "shortcuts"], shortcuts, run: onClose }],
    {
      within: root,
    },
  );

  const items = groups.flatMap((group) => group.items);
  // When typing removes the highlighted row, the first one that can run takes over, so Enter runs what the list shows.
  const highlighted = items.some((item) => item.key === highlight)
    ? highlight
    : (items.find((item) => !item.entry.disabledReason)?.key ?? items[0]?.key ?? "");

  const back = (): void => {
    model.back();
    input.current?.focus();
  };

  return (
    <CommandDialog
      open
      size="wide"
      density={density}
      // Held at the top, so the field stays put while the list below it grows and shrinks.
      className="top-[10dvh] bottom-auto my-0 max-h-[80dvh]"
      onOpenChange={(isOpen) => {
        if (!isOpen) onClose();
      }}
      title={title}
      description="Type to search, then press Enter to run."
    >
      <Command
        ref={root}
        label={parent?.label ?? title}
        shouldFilter={false}
        loop
        // The Control bindings cmdk adds would take the shortcut that closes the palette.
        vimBindings={false}
        value={highlighted}
        onValueChange={setHighlight}
        onKeyDown={(event) => {
          if (event.key !== "Backspace" || query || !parent) return;
          event.preventDefault();
          back();
        }}
      >
        <CommandInput
          ref={input}
          placeholder={parent ? `${parent.label}…` : placeholder}
          value={query}
          onValueChange={model.setQuery}
        />
        {parent && (
          <div className="px-2 pt-1">
            <Button size="xs" variant="ghost" aria-label="Back to all commands" onClick={back}>
              <ChevronLeftIcon />
              {parent.label}
            </Button>
          </div>
        )}
        <CommandList label={parent?.label ?? title} className="max-h-[min(28rem,65dvh)]">
          {!isLoading && failedGroups.length === 0 && <CommandEmpty>{renderEmpty(query)}</CommandEmpty>}
          {groups.map((group) => (
            <CommandGroup
              key={group.heading ?? ""}
              heading={group.heading ?? (groups.length > 1 ? UNGROUPED_HEADING : undefined)}
            >
              {group.items.map((item) => {
                const { entry, key } = item;
                const [shortcut] = entry.activeShortcuts;
                return (
                  <CommandItem
                    key={key}
                    value={key}
                    touchTarget
                    aria-keyshortcuts={getAriaShortcuts(entry, commands.platform)}
                    disabledReason={entry.disabledReason}
                    // Running it reports the refusal, which reads the reason out.
                    onDisabledSelect={() => void model.choose(item)?.()}
                    onSelect={() => {
                      const run = model.choose(item);
                      if (!run) return;
                      onClose();
                      // Focus returns to where it was when the dialog unmounts. A command that moves focus, or that
                      // acts on what has it, runs after that.
                      setTimeout(run, 0);
                    }}
                  >
                    {renderItem?.(item) ?? <PaletteItemContent item={item} icon={renderIcon?.(entry)} />}
                    {shortcut !== undefined && (
                      <CommandShortcut>
                        <ShortcutKeys shortcut={shortcut} isDecorative />
                      </CommandShortcut>
                    )}
                  </CommandItem>
                );
              })}
              {group.hiddenCount > 0 && (
                <Text size="xs" tone="muted" className="px-control-x py-1">
                  {group.hiddenCount} more, type to narrow
                </Text>
              )}
            </CommandGroup>
          ))}
        </CommandList>
        <div role="status" className="px-3 text-xs text-muted-foreground not-empty:py-2">
          {isLoading && "Searching…"}
          {!isLoading && failedGroups.length > 0 && `Could not search ${failedGroups.join(", ")}.`}
        </div>
      </Command>
    </CommandDialog>
  );
}

type CommandPaletteProps = Partial<IPaletteLook> &
  Omit<ICommandPaletteOptions, "commandId"> & {
    /** The shortcuts that open the palette, and close it again. Defaults to `Mod+K`. */
    shortcuts?: readonly string[];
    group?: string;
  };

/**
 * A palette that searches the commands of the nearest `CommandProvider` and the content of its sources, with a command
 * that opens it. Place it once, next to the app. Commands act on what was selected when it opened.
 */
export function CommandPalette({
  shortcuts = DEFAULT_SHORTCUTS,
  group,
  title = "Search commands",
  placeholder = "Search commands…",
  recentLimit,
  recentHeading,
  groupLimit,
  searchDelay,
  ...look
}: CommandPaletteProps): ReactElement | null {
  const { commands } = useCommandContext();
  /** What the palette is open on: a command whose options to list, or everything. */
  const [opened, setOpened] = useState<Pick<ICommandPaletteOptions, "commandId">>();
  useCommands([
    { id: OPEN_PALETTE_ID, label: title, group, shortcuts, hiddenFrom: ["palette"], run: () => setOpened({}) },
  ]);
  useEffect(() => commands.addChooser((commandId) => setOpened({ commandId })), [commands]);
  if (!opened) return null;
  return (
    <PaletteDialog
      {...look}
      title={title}
      placeholder={placeholder}
      shortcuts={shortcuts}
      options={{ recentLimit, recentHeading, groupLimit, searchDelay, ...opened }}
      onClose={() => setOpened(undefined)}
    />
  );
}
