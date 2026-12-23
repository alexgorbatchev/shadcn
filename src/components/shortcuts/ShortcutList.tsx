"use client";

import { Fragment, useId, useState, type ReactElement, type ReactNode } from "react";
import { PencilIcon } from "lucide-react";
import { formatShortcut } from "../command-core/formatShortcut.js";
import { isCharacterShortcut } from "../command-core/isCharacterShortcut.js";
import { DescriptionDetails, DescriptionList, DescriptionListItem, DescriptionTerm } from "../DescriptionList.js";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../Dialog.js";
import { Field, FieldContent, FieldDescription, FieldLabel } from "../Field.js";
import { ScrollArea } from "../ScrollArea.js";
import { Switch } from "../Switch.js";
import { Text } from "../Text.js";
import { CommandButton } from "./CommandButton.js";
import { EDIT_SHORTCUTS_ID, SHOW_SHORTCUTS_ID, UNGROUPED_HEADING } from "./constants.js";
import { groupEntries } from "./groupEntries.js";
import { useCommandEntries } from "./hooks/useCommandEntries.js";
import { useCommandRegistry } from "./hooks/useCommandRegistry.js";
import { useCommands } from "./hooks/useCommands.js";
import { useShortcutSettings } from "./hooks/useShortcutSettings.js";
import { ShortcutKeys } from "./ShortcutHint.js";

/** Switches shortcuts that start with a plain character on and off, with one of the app's own as the example. */
export function SingleKeySwitch(): ReactElement | null {
  const commands = useCommandRegistry();
  const { isSingleKeyEnabled } = useShortcutSettings();
  const id = useId();
  const example = groupEntries(useCommandEntries(), () => true, UNGROUPED_HEADING)
    .flatMap((group) => group.rows)
    .flatMap((row) => row.entry.shortcuts)
    .find((shortcut) => isCharacterShortcut(shortcut, commands.platform));
  if (example === undefined) return null;
  return (
    <Field orientation="horizontal">
      <Switch
        id={id}
        checked={isSingleKeyEnabled}
        onCheckedChange={(isEnabled) => commands.setSettings({ isSingleKeyEnabled: isEnabled })}
        aria-describedby={`${id}-description`}
      />
      <FieldContent>
        <FieldLabel htmlFor={id}>Single-key shortcuts</FieldLabel>
        <FieldDescription id={`${id}-description`} wrap="normal">
          Shortcuts that start with a plain key, such as {formatShortcut(example, commands.platform).text}.
        </FieldDescription>
      </FieldContent>
    </Field>
  );
}

/** Every shortcut that works now, by group. Single-key shortcuts stay listed while they are off, marked as such. */
export function ShortcutListPanel(): ReactElement {
  const groups = groupEntries(useCommandEntries(), ({ entry }) => entry.shortcuts.length > 0, UNGROUPED_HEADING);
  return (
    <div data-slot="shortcut-list" className="flex flex-col gap-panel">
      {groups.map(({ heading, rows }) => (
        <section key={heading} aria-label={heading} className="flex flex-col gap-2">
          <Text render={<h3 />} size="xs" tone="muted" weight="medium">
            {heading}
          </Text>
          <DescriptionList orientation="horizontal">
            {rows.map(({ entry, label }) => (
              <DescriptionListItem key={entry.id}>
                <DescriptionTerm tone="default">{label}</DescriptionTerm>
                <DescriptionDetails>
                  <span className="flex flex-wrap items-center gap-1">
                    {entry.activeShortcuts.map((shortcut, index) => (
                      <Fragment key={shortcut}>
                        {index > 0 && (
                          <Text render={<span />} size="xs" tone="muted">
                            or
                          </Text>
                        )}
                        <ShortcutKeys shortcut={shortcut} />
                      </Fragment>
                    ))}
                    {entry.activeShortcuts.length === 0 && (
                      <Text render={<span />} size="xs" tone="muted">
                        Off
                      </Text>
                    )}
                  </span>
                </DescriptionDetails>
              </DescriptionListItem>
            ))}
          </DescriptionList>
        </section>
      ))}
    </div>
  );
}

interface IShortcutListProps {
  /** The shortcuts that open the list. Defaults to `?` and `Mod+/`. */
  shortcuts?: readonly string[];
  group?: string;
  title?: string;
  /** Settings to show above the list, after the switch for single-key shortcuts. */
  children?: ReactNode;
}

const DEFAULT_SHORTCUTS = ["?", "Mod+/"];

/**
 * A dialog that lists the shortcuts, with a command that opens it. Place it once, next to the app. With a
 * `ShortcutEditor` next to it, it also leads there.
 */
export function ShortcutList({
  shortcuts = DEFAULT_SHORTCUTS,
  group,
  title = "Keyboard shortcuts",
  children,
}: IShortcutListProps): ReactElement {
  const [isOpen, setOpen] = useState(false);
  useCommands([
    { id: SHOW_SHORTCUTS_ID, label: title, group, keywords: ["keys", "hotkeys"], shortcuts, run: () => setOpen(true) },
  ]);
  const editor = useCommandEntries().find((entry) => entry.id === EDIT_SHORTCUTS_ID);
  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>What you can press here.</DialogDescription>
        </DialogHeader>
        <SingleKeySwitch />
        {children}
        <ScrollArea className="min-h-0 flex-1">
          <ShortcutListPanel />
        </ScrollArea>
        {editor && (
          <DialogFooter>
            <CommandButton
              commandId={EDIT_SHORTCUTS_ID}
              hint="none"
              variant="outline"
              onClickCapture={() => setOpen(false)}
            >
              <PencilIcon aria-hidden="true" data-icon="inline-start" />
              {editor.label}
            </CommandButton>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
