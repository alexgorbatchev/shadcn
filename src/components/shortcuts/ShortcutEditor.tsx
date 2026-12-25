"use client";

import { useId, useRef, useState, type ReactElement } from "react";
import { CheckIcon, PlusIcon, Trash2Icon, Undo2Icon, XIcon } from "lucide-react";
import { formatShortcut } from "../command-core/formatShortcut.js";
import { isCharacterShortcut } from "../command-core/isCharacterShortcut.js";
import { isReservedShortcut } from "../command-core/isReservedShortcut.js";
import { foldText } from "../command-core/rankEntries.js";
import type { ShortcutKeymap } from "../command-core/types.js";
import { Button } from "../Button.js";
import { ConfirmationDialog } from "../ConfirmationDialog.js";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../Dialog.js";
import { Field, FieldLabel } from "../Field.js";
import { SearchField } from "../SearchField.js";
import { OptionSelect } from "../OptionSelect.js";
import { ScrollArea } from "../ScrollArea.js";
import { Text } from "../Text.js";
import { EDIT_SHORTCUTS_ID, UNGROUPED_HEADING } from "./constants.js";
import { groupEntries, type IShortcutRow } from "./groupEntries.js";
import { useCommandEntries } from "./hooks/useCommandEntries.js";
import { useCommandRegistry } from "./hooks/useCommandRegistry.js";
import { useCommands } from "./hooks/useCommands.js";
import { useShortcutSettings } from "./hooks/useShortcutSettings.js";
import { ShortcutInput } from "./ShortcutInput.js";
import { ShortcutKeys } from "./ShortcutHint.js";

/** The value the preset list uses for the commands' own shortcuts. */
const NO_PRESET = "";

function isSameList(left: readonly string[], right: readonly string[]): boolean {
  return left.length === right.length && left.every((value, index) => value === right[index]);
}

interface IShortcutFormProps {
  row: IShortcutRow;
  /** The shortcut to replace, or nothing to add one. */
  current?: string;
  onSave: (keymap: ShortcutKeymap) => void;
  onClose: () => void;
}

/** Records a new shortcut for a command, and says what saving it would change. */
function ShortcutForm({ row: { entry, label }, current, onSave, onClose }: IShortcutFormProps): ReactElement {
  const commands = useCommandRegistry();
  const { platform } = commands;
  const { isSingleKeyEnabled } = useShortcutSettings();
  const [shortcut, setShortcut] = useState("");
  const [isRejected, setRejected] = useState(false);
  const statusId = useId();
  const others = entry.shortcuts.filter((other) => other !== current);
  const conflicts = shortcut ? commands.findConflicts(entry.id, shortcut) : [];
  const isTaken = conflicts.length > 0;
  let error: string | undefined;
  if (isRejected) error = "That key cannot be used. Try another one.";
  else if (shortcut && isReservedShortcut(shortcut, platform)) error = "The browser keeps this shortcut to itself.";
  else if (others.includes(shortcut)) error = "This command already has that shortcut.";
  let status = "Press the new shortcut, then Tab to save it.";
  if (isTaken) {
    const names = conflicts.map(
      (conflict) => `${conflict.label} (${formatShortcut(conflict.shortcut, platform).text})`,
    );
    status = `Used by ${names.join(", ")}. Replacing it leaves that command without it.`;
  } else if (shortcut && !isSingleKeyEnabled && isCharacterShortcut(shortcut, platform)) {
    status = "Single-key shortcuts are off, so this one works once you turn them on.";
  }

  const save = (shortcuts: readonly string[]): void => {
    const changes: Record<string, readonly string[]> = { [entry.id]: shortcuts };
    for (const conflict of shortcuts.includes(shortcut) ? conflicts : []) {
      const kept = commands.getEntry(conflict.id)?.shortcuts ?? [];
      changes[conflict.id] = kept.filter((used) => used !== conflict.shortcut);
    }
    onSave(changes);
  };
  const saveRecorded = (): void => {
    // The new shortcut takes the place of the one it replaces, so the first one shown stays first.
    save(
      current === undefined
        ? [...others, shortcut]
        : entry.shortcuts.map((used) => (used === current ? shortcut : used)),
    );
  };

  return (
    <div data-slot="shortcut-form" className="col-span-full flex w-full flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <div className="min-w-40 flex-1">
          <ShortcutInput
            autoFocus
            aria-label={`New shortcut for ${label}`}
            aria-describedby={statusId}
            aria-invalid={error !== undefined}
            value={shortcut}
            onValueChange={(next) => {
              setShortcut(next);
              setRejected(false);
            }}
            onReject={() => setRejected(true)}
            onCancel={onClose}
          />
        </div>
        <Button disabled={!shortcut || error !== undefined || shortcut === current} onClick={saveRecorded}>
          <CheckIcon aria-hidden="true" data-icon="inline-start" />
          {isTaken ? "Replace" : "Save"}
        </Button>
        {current !== undefined && (
          <Button variant="outline" onClick={() => save(others)}>
            <Trash2Icon aria-hidden="true" data-icon="inline-start" />
            Remove
          </Button>
        )}
        <Button variant="ghost" onClick={onClose}>
          <XIcon aria-hidden="true" data-icon="inline-start" />
          Cancel
        </Button>
      </div>
      <Text id={statusId} role="status" size="xs" tone={error ? "destructive" : "muted"}>
        {error ?? status}
      </Text>
    </div>
  );
}

interface IEditing {
  id: string;
  current?: string;
}

/** Lists every command with its shortcuts, to change, add, remove and reset them. */
export function ShortcutEditorPanel(): ReactElement {
  const commands = useCommandRegistry();
  const { platform, presets } = commands;
  const entries = useCommandEntries();
  const { keymap, presetId } = useShortcutSettings();
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<IEditing>();
  const [isResetOpen, setResetOpen] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const presetFieldId = useId();
  const searchFieldId = useId();
  const words = foldText(query).split(/\s+/).filter(Boolean);

  const groups = groupEntries(
    entries,
    ({ entry, label, isOption }) => {
      if (entry.id === editing?.id) return true;
      // Options can be many, such as every color, so those nobody gave a shortcut wait for the filter.
      if (words.length === 0 && isOption && entry.shortcuts.length === 0 && !keymap[entry.id]) return false;
      const names = entry.shortcuts.map((shortcut) => {
        const { steps, text } = formatShortcut(shortcut, platform);
        return `${text} ${steps.map((step) => step.join("+")).join(" ")}`;
      });
      const text = foldText([label, entry.group, ...entry.keywords, ...names].join(" "));
      return words.every((word) => text.includes(word));
    },
    UNGROUPED_HEADING,
  );

  const close = (): void => {
    const id = editing?.id;
    setEditing(undefined);
    // The button that opened the form may be gone, so focus goes to the command's row, which is still there.
    requestAnimationFrame(() => {
      const row = id && list.current?.querySelector<HTMLElement>(`[data-command-id="${CSS.escape(id)}"] button`);
      (row || search.current)?.focus();
    });
  };

  const change = (changes: ShortcutKeymap): void => {
    const next: Record<string, readonly string[]> = { ...keymap, ...changes };
    for (const id of Object.keys(changes)) {
      const defaults = commands.getEntry(id)?.defaultShortcuts;
      if (defaults && next[id] && isSameList(next[id], defaults)) delete next[id];
    }
    commands.setSettings({ keymap: next });
    close();
  };

  return (
    <div data-slot="shortcut-editor" className="flex min-h-0 flex-1 flex-col gap-panel">
      {presets.length > 0 && (
        <Field orientation="horizontal">
          <FieldLabel htmlFor={presetFieldId}>Shortcuts to start from</FieldLabel>
          <OptionSelect
            id={presetFieldId}
            options={[
              { value: NO_PRESET, label: "Default" },
              ...presets.map((preset) => ({ value: preset.id, label: preset.label })),
            ]}
            value={presetId ?? NO_PRESET}
            onValueChange={(id) => commands.setSettings({ presetId: id || undefined })}
          />
        </Field>
      )}
      <Field className="shrink-0">
        <FieldLabel htmlFor={searchFieldId}>Filter by name or shortcut</FieldLabel>
        <SearchField
          ref={search}
          id={searchFieldId}
          label="Filter by name or shortcut"
          value={query}
          onValueChange={setQuery}
        />
      </Field>
      {/* Leave space for both the thumb and a focus ring on the last action. */}
      <ScrollArea
        ref={list}
        className="-ms-1 -me-[min(1rem,var(--ag-panel-padding))] min-h-0 flex-1 border-y border-transparent data-overflow-y-start:border-t-border data-overflow-y-end:border-b-border [&>[data-slot=scroll-area-viewport]]:scroll-py-3"
      >
        <div className="flex flex-col gap-panel ps-1 pe-[min(1rem,var(--ag-panel-padding))] group-data-has-overflow-y/scroll-area:pe-4">
          {groups.map(({ heading, rows }) => (
            <section key={heading} aria-label={heading} className="flex flex-col gap-1">
              <Text render={<h3 />} size="xs" tone="muted" weight="medium">
                {heading}
              </Text>
              <ul className="@container/shortcuts divide-y divide-border">
                {rows.map((row) => {
                  const { entry, label } = row;
                  const isChanged = keymap[entry.id] !== undefined;
                  return (
                    <li
                      key={entry.id}
                      data-command-id={entry.id}
                      className="grid min-w-0 items-start gap-x-4 gap-y-1 py-1.5 @min-[320px]/shortcuts:grid-cols-[minmax(128px,1fr)_minmax(0,max-content)]"
                    >
                      <span className="flex min-w-0 flex-col">
                        <Text
                          render={<span />}
                          size="sm"
                          className="@min-[320px]/shortcuts:pt-[max(0px,calc((var(--ag-control-h)-1lh)/2))]"
                        >
                          {label}
                        </Text>
                        {entry.options && words.length === 0 && (
                          <Text render={<span />} size="xs" tone="muted">
                            Filter by name to give one of its {entry.options.length} options a shortcut
                          </Text>
                        )}
                      </span>
                      <span className="flex min-w-0 flex-wrap items-center justify-end gap-1">
                        {entry.shortcuts.map((shortcut) => (
                          <Button
                            key={shortcut}
                            variant="ghost"
                            aria-label={`Change ${formatShortcut(shortcut, platform).text} for ${label}`}
                            onClick={() => setEditing({ id: entry.id, current: shortcut })}
                          >
                            <ShortcutKeys shortcut={shortcut} isDecorative />
                          </Button>
                        ))}
                        <Button
                          size="icon"
                          variant="outline"
                          hitArea="large"
                          aria-label={`Add a shortcut for ${label}`}
                          onClick={() => setEditing({ id: entry.id })}
                        >
                          <PlusIcon />
                        </Button>
                        {isChanged && (
                          <Button
                            size="icon"
                            variant="outline"
                            hitArea="large"
                            aria-label={`Reset the shortcuts for ${label}`}
                            onClick={() => change({ [entry.id]: entry.defaultShortcuts })}
                          >
                            <Undo2Icon />
                          </Button>
                        )}
                      </span>
                      {editing?.id === entry.id && (
                        <ShortcutForm
                          key={editing.current ?? ""}
                          row={row}
                          current={editing.current}
                          onSave={change}
                          onClose={close}
                        />
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
          {groups.length === 0 && <Text tone="muted">No command matches “{query}”.</Text>}
        </div>
      </ScrollArea>
      <div>
        <Button variant="outline" disabled={Object.keys(keymap).length === 0} onClick={() => setResetOpen(true)}>
          <Undo2Icon aria-hidden="true" data-icon="inline-start" />
          Reset all…
        </Button>
      </div>
      <ConfirmationDialog
        open={isResetOpen}
        title="Reset all shortcuts?"
        description="Every command gets its default shortcuts back."
        confirmLabel="Reset"
        confirmIcon={<Undo2Icon aria-hidden="true" data-icon="inline-start" />}
        onOpenChange={setResetOpen}
        onConfirm={() => {
          setEditing(undefined);
          commands.setSettings({ keymap: {} });
        }}
      />
    </div>
  );
}

interface IShortcutEditorProps {
  /** The shortcuts that open the editor. It has none by default. */
  shortcuts?: readonly string[];
  group?: string;
  title?: string;
}

/** A dialog in which people change shortcuts, with a command that opens it. Place it once, next to the app. */
export function ShortcutEditor({
  shortcuts,
  group,
  title = "Customize keyboard shortcuts",
}: IShortcutEditorProps): ReactElement {
  const [isOpen, setOpen] = useState(false);
  useCommands([
    {
      id: EDIT_SHORTCUTS_ID,
      label: `${title}…`,
      group,
      keywords: ["keys", "hotkeys", "remap"],
      shortcuts,
      run: () => setOpen(true),
    },
  ]);
  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogContent size="wide">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>Choose a shortcut to change it.</DialogDescription>
        </DialogHeader>
        <ShortcutEditorPanel />
        <DialogFooter>
          <DialogClose render={<Button />}>
            <CheckIcon aria-hidden="true" data-icon="inline-start" />
            Done
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
