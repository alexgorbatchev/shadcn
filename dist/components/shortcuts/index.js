import"../../chunk-7ny0vyek.js";
import"../../chunk-8ssktt4b.js";
import"../../chunk-sz57pn6b.js";
import"../../chunk-311evavt.js";
import"../../chunk-e6hk39ev.js";
import"../../chunk-x90xmrba.js";
import"../../chunk-jpvw9xqy.js";
import {
  Tooltip2,
  TooltipTrigger2,
  TooltipContent2,
  Button2
} from "../../chunk-s38pbnez.js";
import {
  formatShortcut2,
  foldText,
  rankEntries2
} from "../../chunk-b0bhek2g.js";
import {
  SHOW_SHORTCUTS_ID,
  EDIT_SHORTCUTS_ID,
  UNGROUPED_HEADING,
  getAriaShortcuts,
  CommandContext,
  useCommandContext,
  useCommandRegistry2,
  useCommands2,
  useCommand2,
  ShortcutKeys2,
  ShortcutHint2
} from "../../chunk-4v7jpny1.js";
import"../../chunk-0be540y0.js";
import"../../chunk-np94mjw0.js";
import {
  MenuItem2,
  MenuSub2,
  MenuSubTrigger2,
  MenuSubContent2,
  MenuFilterProvider2,
  MenuInput2,
  MenuList2,
  MenuEmpty2,
  MenuSeparator2,
  MenuShortcut2
} from "../../chunk-79s8xred.js";
import {
  Text2
} from "../../chunk-e6b0shs6.js";
import {
  ConfirmationDialog2
} from "../../chunk-ggjpn687.js";
import"../../chunk-yqdcvk8k.js";
import {
  ScrollArea2
} from "../../chunk-fefyfnqp.js";
import"../../chunk-57kv1tft.js";
import {
  Dialog2,
  DialogClose2,
  DialogContent2,
  DialogHeader2,
  DialogFooter2,
  DialogTitle2,
  DialogDescription2
} from "../../chunk-k8en0hy4.js";
import"../../chunk-n6edmbfq.js";
import"../../chunk-ee38q7yp.js";
import {
  Field2,
  FieldContent2,
  FieldLabel2,
  FieldDescription2
} from "../../chunk-zqrp9r1n.js";
import"../../chunk-7jpsybag.js";
import {
  Input2
} from "../../chunk-trfa734x.js";
import"../../chunk-rsk6rfjp.js";
import"../../chunk-dkk2g9m6.js";
import {
  SearchField2
} from "../../chunk-33hmbvkg.js";
import {
  OptionSelect2
} from "../../chunk-km2wp3jt.js";
import {
  isCharacterShortcut2,
  isReservedShortcut2,
  recordShortcut2
} from "../../chunk-7xhda2h9.js";
import {
  DescriptionList2,
  DescriptionListItem2,
  DescriptionTerm2,
  DescriptionDetails2
} from "../../chunk-kbnp0a1p.js";
import {
  Switch2
} from "../../chunk-9e9k8e6n.js";
import"../../chunk-5mydsjp3.js";

// src/components/shortcuts/CommandButton.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
"use client";
function CommandButton({ commandId, hint, children, size, ...props }) {
  const { commands, renderIcon } = useCommandContext();
  const entry = useCommand2(commandId);
  if (!entry)
    return null;
  const isIcon = size?.startsWith("icon") ?? false;
  const place = hint ?? (isIcon ? "tooltip" : "inline");
  const [shortcut] = entry.activeShortcuts;
  const icon = renderIcon?.(entry);
  const name = /* @__PURE__ */ jsxs(Fragment, {
    children: [
      icon && /* @__PURE__ */ jsx("span", {
        "data-icon": "inline-start",
        className: "inline-flex",
        children: icon
      }),
      entry.label
    ]
  });
  const button = /* @__PURE__ */ jsxs(Button2, {
    size,
    "aria-label": isIcon ? entry.label : undefined,
    "aria-keyshortcuts": getAriaShortcuts(entry, commands.platform),
    ...props,
    disabledReason: entry.disabledReason,
    onClick: () => void commands.run(commandId, "button"),
    children: [
      children ?? (isIcon && icon ? icon : name),
      place === "inline" && shortcut !== undefined && /* @__PURE__ */ jsx(ShortcutKeys2, {
        shortcut,
        isDecorative: true
      })
    ]
  });
  if (place !== "tooltip" || entry.disabledReason)
    return button;
  return /* @__PURE__ */ jsxs(Tooltip2, {
    children: [
      /* @__PURE__ */ jsx(TooltipTrigger2, {
        render: button
      }),
      /* @__PURE__ */ jsxs(TooltipContent2, {
        children: [
          entry.label,
          shortcut !== undefined && /* @__PURE__ */ jsx(ShortcutKeys2, {
            shortcut,
            isDecorative: true
          })
        ]
      })
    ]
  });
}
// src/components/shortcuts/CommandMenuItems.tsx
import { Fragment as Fragment2, useState } from "react";

// src/components/shortcuts/hooks/useCommandEntries.ts
import { useSyncExternalStore } from "react";
function useCommandEntries() {
  const commands = useCommandRegistry2();
  return useSyncExternalStore(commands.subscribe, commands.getEntries, commands.getEntries);
}

// src/components/shortcuts/CommandMenuItems.tsx
import { jsx as jsx2, jsxs as jsxs2, Fragment as Fragment3 } from "react/jsx-runtime";
"use client";
var OPTION_LIMIT = 10;
function EntryMenuItem({ entry, ...props }) {
  const { commands, renderIcon } = useCommandContext();
  const [shortcut] = entry.activeShortcuts;
  const run = () => void commands.run(entry.id, "menu");
  return /* @__PURE__ */ jsxs2(MenuItem2, {
    ...props,
    "aria-keyshortcuts": getAriaShortcuts(entry, commands.platform),
    description: entry.description,
    disabledReason: entry.disabledReason,
    onClick: run,
    onDisabledSelect: run,
    children: [
      renderIcon?.(entry),
      entry.label,
      shortcut !== undefined && /* @__PURE__ */ jsx2(MenuShortcut2, {
        className: "tracking-normal",
        children: /* @__PURE__ */ jsx2(ShortcutKeys2, {
          shortcut,
          isDecorative: true
        })
      })
    ]
  });
}
function OptionsMenu({ entry, density }) {
  const { platform } = useCommandRegistry2();
  const { renderIcon } = useCommandContext();
  const [query, setQuery] = useState("");
  const options = entry.options ?? [];
  const isFiltered = options.length > OPTION_LIMIT;
  const matches = isFiltered ? rankEntries2(options, query, platform).map((match) => match.entry) : options;
  const items = matches.slice(0, OPTION_LIMIT).map((option) => /* @__PURE__ */ jsx2(EntryMenuItem, {
    entry: option
  }, option.id));
  const hiddenCount = matches.length - items.length;
  const menu = /* @__PURE__ */ jsxs2(MenuSub2, {
    children: [
      /* @__PURE__ */ jsxs2(MenuSubTrigger2, {
        density,
        children: [
          renderIcon?.(entry),
          entry.label
        ]
      }),
      /* @__PURE__ */ jsx2(MenuSubContent2, {
        density,
        "aria-label": entry.label,
        children: isFiltered ? /* @__PURE__ */ jsxs2(Fragment3, {
          children: [
            /* @__PURE__ */ jsx2(MenuInput2, {
              "aria-label": `Filter ${entry.label}`,
              placeholder: "Filter…"
            }),
            /* @__PURE__ */ jsx2(MenuList2, {
              children: items
            }),
            /* @__PURE__ */ jsx2(MenuEmpty2, {
              children: "No matches"
            }),
            hiddenCount > 0 && /* @__PURE__ */ jsxs2(Text2, {
              size: "xs",
              tone: "muted",
              className: "px-1.5 py-1",
              children: [
                hiddenCount,
                " more, type to narrow"
              ]
            })
          ]
        }) : items
      })
    ]
  });
  return isFiltered ? /* @__PURE__ */ jsx2(MenuFilterProvider2, {
    filter: null,
    value: query,
    onValueChange: setQuery,
    children: menu
  }) : menu;
}
function CommandMenuItem({ commandId, ...props }) {
  const entry = useCommand2(commandId);
  if (!entry)
    return null;
  return entry.options && !entry.disabledReason ? /* @__PURE__ */ jsx2(OptionsMenu, {
    entry,
    ...props
  }) : /* @__PURE__ */ jsx2(EntryMenuItem, {
    entry,
    ...props
  });
}
function CommandMenuItems({ sections }) {
  const commands = useCommandRegistry2();
  useCommandEntries();
  const offered = sections.map((ids) => ids.filter((id) => commands.getEntry(id) !== undefined)).filter((ids) => ids.length > 0);
  return /* @__PURE__ */ jsx2(Fragment3, {
    children: offered.map((ids, index) => /* @__PURE__ */ jsxs2(Fragment2, {
      children: [
        index > 0 && /* @__PURE__ */ jsx2(MenuSeparator2, {}),
        ids.map((id) => /* @__PURE__ */ jsx2(CommandMenuItem, {
          commandId: id
        }, id))
      ]
    }, ids.join(" ")))
  });
}
// src/components/shortcuts/CommandProvider.tsx
import { useEffect, useMemo, useState as useState2 } from "react";
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
"use client";
var ANNOUNCEMENT_MS = 5000;
function CommandProvider({ commands, children, renderIcon }) {
  const [announcement, setAnnouncement] = useState2();
  useEffect(() => commands.listen(window), [commands]);
  useEffect(() => commands.addRefusalListener(({ reason }) => setAnnouncement((previous) => ({ id: (previous?.id ?? 0) + 1, message: reason }))), [commands]);
  useEffect(() => {
    if (!announcement)
      return;
    const timer = setTimeout(() => setAnnouncement(undefined), ANNOUNCEMENT_MS);
    return () => clearTimeout(timer);
  }, [announcement]);
  const context = useMemo(() => ({ commands, renderIcon }), [commands, renderIcon]);
  return /* @__PURE__ */ jsxs3(CommandContext, {
    value: context,
    children: [
      children,
      /* @__PURE__ */ jsx3("div", {
        "data-slot": "command-announcement",
        role: "status",
        "aria-live": "polite",
        className: "sr-only",
        children: announcement && /* @__PURE__ */ jsx3("span", {
          children: announcement.message
        }, announcement.id)
      })
    ]
  });
}
// src/components/shortcuts/ShortcutEditor.tsx
import { useId, useRef as useRef2, useState as useState4 } from "react";
import { CheckIcon, PlusIcon, Trash2Icon, Undo2Icon, XIcon } from "lucide-react";

// src/components/shortcuts/groupEntries.ts
function collectRows(entries, group, parentLabel) {
  return entries.flatMap((entry) => {
    const label = parentLabel ? `${parentLabel}: ${entry.label}` : entry.label;
    const own = entry.group ?? group;
    return [
      { entry, label, group: own, isOption: parentLabel !== undefined },
      ...collectRows(entry.options ?? [], own, entry.label)
    ];
  });
}
function groupEntries(entries, isShown, ungroupedHeading) {
  const groups = new Map;
  for (const { group, ...row } of collectRows(entries, ungroupedHeading)) {
    if (row.entry.hiddenFrom.includes("shortcuts") || !isShown(row))
      continue;
    const rows = groups.get(group) ?? [];
    groups.set(group, rows);
    rows.push(row);
  }
  return [...groups].map(([heading, rows]) => ({ heading, rows }));
}

// src/components/shortcuts/hooks/useShortcutSettings.ts
import { useSyncExternalStore as useSyncExternalStore2 } from "react";
function useShortcutSettings() {
  const commands = useCommandRegistry2();
  return useSyncExternalStore2(commands.subscribe, commands.getSettings, commands.getSettings);
}

// src/components/shortcuts/ShortcutInput.tsx
import { useEffect as useEffect2, useRef, useState as useState3 } from "react";
import { jsx as jsx4 } from "react/jsx-runtime";
"use client";
function ShortcutInput({
  value,
  onValueChange,
  onReject,
  onCancel,
  onFocus,
  onBlur,
  ...props
}) {
  const { platform } = useCommandRegistry2();
  const [isRecording, setRecording] = useState3(false);
  const handlers = useRef({ onValueChange, onReject, onCancel });
  useEffect2(() => {
    handlers.current = { onValueChange, onReject, onCancel };
  });
  useEffect2(() => {
    if (!isRecording)
      return;
    return recordShortcut2({
      platform,
      onChange: (shortcut) => handlers.current.onValueChange(shortcut),
      onReject: () => handlers.current.onReject?.(),
      onCancel: () => handlers.current.onCancel?.(),
      onLeave: () => setRecording(false)
    });
  }, [isRecording, platform]);
  return /* @__PURE__ */ jsx4(Input2, {
    placeholder: "Press a shortcut",
    autoComplete: "off",
    ...props,
    dir: "ltr",
    readOnly: true,
    value: value && formatShortcut2(value, platform).text,
    onFocus: (event) => {
      onFocus?.(event);
      setRecording(true);
    },
    onBlur: (event) => {
      onBlur?.(event);
      setRecording(false);
    }
  });
}

// src/components/shortcuts/ShortcutEditor.tsx
import { jsx as jsx5, jsxs as jsxs4 } from "react/jsx-runtime";
"use client";
var NO_PRESET = "";
function isSameList(left, right) {
  return left.length === right.length && left.every((value, index) => value === right[index]);
}
function ShortcutForm({ row: { entry, label }, current, onSave, onClose }) {
  const commands = useCommandRegistry2();
  const { platform } = commands;
  const { isSingleKeyEnabled } = useShortcutSettings();
  const [shortcut, setShortcut] = useState4("");
  const [isRejected, setRejected] = useState4(false);
  const statusId = useId();
  const others = entry.shortcuts.filter((other) => other !== current);
  const conflicts = shortcut ? commands.findConflicts(entry.id, shortcut) : [];
  const isTaken = conflicts.length > 0;
  let error;
  if (isRejected)
    error = "That key cannot be used. Try another one.";
  else if (shortcut && isReservedShortcut2(shortcut, platform))
    error = "The browser keeps this shortcut to itself.";
  else if (others.includes(shortcut))
    error = "This command already has that shortcut.";
  let status = "Press the new shortcut, then Tab to save it.";
  if (isTaken) {
    const names = conflicts.map((conflict) => `${conflict.label} (${formatShortcut2(conflict.shortcut, platform).text})`);
    status = `Used by ${names.join(", ")}. Replacing it leaves that command without it.`;
  } else if (shortcut && !isSingleKeyEnabled && isCharacterShortcut2(shortcut, platform)) {
    status = "Single-key shortcuts are off, so this one works once you turn them on.";
  }
  const save = (shortcuts) => {
    const changes = { [entry.id]: shortcuts };
    for (const conflict of shortcuts.includes(shortcut) ? conflicts : []) {
      const kept = commands.getEntry(conflict.id)?.shortcuts ?? [];
      changes[conflict.id] = kept.filter((used) => used !== conflict.shortcut);
    }
    onSave(changes);
  };
  const saveRecorded = () => {
    save(current === undefined ? [...others, shortcut] : entry.shortcuts.map((used) => used === current ? shortcut : used));
  };
  return /* @__PURE__ */ jsxs4("div", {
    "data-slot": "shortcut-form",
    className: "flex w-full flex-col gap-2",
    children: [
      /* @__PURE__ */ jsxs4("div", {
        className: "flex flex-wrap items-center gap-2",
        children: [
          /* @__PURE__ */ jsx5("div", {
            className: "min-w-40 flex-1",
            children: /* @__PURE__ */ jsx5(ShortcutInput, {
              autoFocus: true,
              "aria-label": `New shortcut for ${label}`,
              "aria-describedby": statusId,
              "aria-invalid": error !== undefined,
              value: shortcut,
              onValueChange: (next) => {
                setShortcut(next);
                setRejected(false);
              },
              onReject: () => setRejected(true),
              onCancel: onClose
            })
          }),
          /* @__PURE__ */ jsxs4(Button2, {
            disabled: !shortcut || error !== undefined || shortcut === current,
            onClick: saveRecorded,
            children: [
              /* @__PURE__ */ jsx5(CheckIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              }),
              isTaken ? "Replace" : "Save"
            ]
          }),
          current !== undefined && /* @__PURE__ */ jsxs4(Button2, {
            variant: "outline",
            onClick: () => save(others),
            children: [
              /* @__PURE__ */ jsx5(Trash2Icon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              }),
              "Remove"
            ]
          }),
          /* @__PURE__ */ jsxs4(Button2, {
            variant: "ghost",
            onClick: onClose,
            children: [
              /* @__PURE__ */ jsx5(XIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              }),
              "Cancel"
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx5(Text2, {
        id: statusId,
        role: "status",
        size: "xs",
        tone: error ? "destructive" : "muted",
        children: error ?? status
      })
    ]
  });
}
function ShortcutEditorPanel() {
  const commands = useCommandRegistry2();
  const { platform, presets } = commands;
  const entries = useCommandEntries();
  const { keymap, presetId } = useShortcutSettings();
  const [query, setQuery] = useState4("");
  const [editing, setEditing] = useState4();
  const [isResetOpen, setResetOpen] = useState4(false);
  const list = useRef2(null);
  const search = useRef2(null);
  const presetFieldId = useId();
  const searchFieldId = useId();
  const words = foldText(query).split(/\s+/).filter(Boolean);
  const groups = groupEntries(entries, ({ entry, label, isOption }) => {
    if (entry.id === editing?.id)
      return true;
    if (words.length === 0 && isOption && entry.shortcuts.length === 0 && !keymap[entry.id])
      return false;
    const names = entry.shortcuts.map((shortcut) => {
      const { steps, text } = formatShortcut2(shortcut, platform);
      return `${text} ${steps.map((step) => step.join("+")).join(" ")}`;
    });
    const text = foldText([label, entry.group, ...entry.keywords, ...names].join(" "));
    return words.every((word) => text.includes(word));
  }, UNGROUPED_HEADING);
  const close = () => {
    const id = editing?.id;
    setEditing(undefined);
    requestAnimationFrame(() => {
      const row = id && list.current?.querySelector(`[data-command-id="${CSS.escape(id)}"] button`);
      (row || search.current)?.focus();
    });
  };
  const change = (changes) => {
    const next = { ...keymap, ...changes };
    for (const id of Object.keys(changes)) {
      const defaults = commands.getEntry(id)?.defaultShortcuts;
      if (defaults && next[id] && isSameList(next[id], defaults))
        delete next[id];
    }
    commands.setSettings({ keymap: next });
    close();
  };
  return /* @__PURE__ */ jsxs4("div", {
    "data-slot": "shortcut-editor",
    className: "flex min-h-0 flex-1 flex-col gap-panel pe-[max(0px,1rem-var(--ag-panel-padding))]",
    children: [
      presets.length > 0 && /* @__PURE__ */ jsxs4(Field2, {
        orientation: "horizontal",
        children: [
          /* @__PURE__ */ jsx5(FieldLabel2, {
            htmlFor: presetFieldId,
            children: "Shortcuts to start from"
          }),
          /* @__PURE__ */ jsx5(OptionSelect2, {
            id: presetFieldId,
            options: [
              { value: NO_PRESET, label: "Default" },
              ...presets.map((preset) => ({ value: preset.id, label: preset.label }))
            ],
            value: presetId ?? NO_PRESET,
            onValueChange: (id) => commands.setSettings({ presetId: id || undefined })
          })
        ]
      }),
      /* @__PURE__ */ jsxs4(Field2, {
        className: "shrink-0",
        children: [
          /* @__PURE__ */ jsx5(FieldLabel2, {
            htmlFor: searchFieldId,
            children: "Filter by name or shortcut"
          }),
          /* @__PURE__ */ jsx5(SearchField2, {
            ref: search,
            id: searchFieldId,
            label: "Filter by name or shortcut",
            value: query,
            onValueChange: setQuery
          })
        ]
      }),
      /* @__PURE__ */ jsx5(ScrollArea2, {
        ref: list,
        className: "-ms-1 -me-4 min-h-0 flex-1 border-y border-transparent data-overflow-y-start:border-t-border data-overflow-y-end:border-b-border [&>[data-slot=scroll-area-viewport]]:scroll-py-3",
        children: /* @__PURE__ */ jsxs4("div", {
          className: "flex flex-col gap-panel ps-1 pe-4",
          children: [
            groups.map(({ heading, rows }) => /* @__PURE__ */ jsxs4("section", {
              "aria-label": heading,
              className: "flex flex-col gap-1",
              children: [
                /* @__PURE__ */ jsx5(Text2, {
                  render: /* @__PURE__ */ jsx5("h3", {}),
                  size: "xs",
                  tone: "muted",
                  weight: "medium",
                  children: heading
                }),
                /* @__PURE__ */ jsx5("ul", {
                  className: "divide-y divide-border",
                  children: rows.map((row) => {
                    const { entry, label } = row;
                    const isChanged = keymap[entry.id] !== undefined;
                    return /* @__PURE__ */ jsxs4("li", {
                      "data-command-id": entry.id,
                      className: "flex min-w-0 flex-wrap items-start gap-x-4 gap-y-1 py-1.5",
                      children: [
                        /* @__PURE__ */ jsxs4("span", {
                          className: "flex min-w-0 flex-[1_1_min(6rem,128px)] flex-col",
                          children: [
                            /* @__PURE__ */ jsx5(Text2, {
                              render: /* @__PURE__ */ jsx5("span", {}),
                              size: "sm",
                              className: "pt-[max(0px,calc((var(--ag-control-h)-1lh)/2))]",
                              children: label
                            }),
                            entry.options && words.length === 0 && /* @__PURE__ */ jsxs4(Text2, {
                              render: /* @__PURE__ */ jsx5("span", {}),
                              size: "xs",
                              tone: "muted",
                              children: [
                                "Filter by name to give one of its ",
                                entry.options.length,
                                " options a shortcut"
                              ]
                            })
                          ]
                        }),
                        /* @__PURE__ */ jsxs4("span", {
                          className: "ms-auto flex min-w-0 flex-wrap items-center justify-end gap-1",
                          children: [
                            entry.shortcuts.map((shortcut) => /* @__PURE__ */ jsx5(Button2, {
                              variant: "ghost",
                              "aria-label": `Change ${formatShortcut2(shortcut, platform).text} for ${label}`,
                              onClick: () => setEditing({ id: entry.id, current: shortcut }),
                              children: /* @__PURE__ */ jsx5(ShortcutKeys2, {
                                shortcut,
                                isDecorative: true
                              })
                            }, shortcut)),
                            /* @__PURE__ */ jsx5(Button2, {
                              size: "icon",
                              variant: "outline",
                              hitArea: "large",
                              "aria-label": `Add a shortcut for ${label}`,
                              onClick: () => setEditing({ id: entry.id }),
                              children: /* @__PURE__ */ jsx5(PlusIcon, {})
                            }),
                            isChanged && /* @__PURE__ */ jsx5(Button2, {
                              size: "icon",
                              variant: "outline",
                              hitArea: "large",
                              "aria-label": `Reset the shortcuts for ${label}`,
                              onClick: () => change({ [entry.id]: entry.defaultShortcuts }),
                              children: /* @__PURE__ */ jsx5(Undo2Icon, {})
                            })
                          ]
                        }),
                        editing?.id === entry.id && /* @__PURE__ */ jsx5(ShortcutForm, {
                          row,
                          current: editing.current,
                          onSave: change,
                          onClose: close
                        }, editing.current ?? "")
                      ]
                    }, entry.id);
                  })
                })
              ]
            }, heading)),
            groups.length === 0 && /* @__PURE__ */ jsxs4(Text2, {
              tone: "muted",
              children: [
                "No command matches “",
                query,
                "”."
              ]
            })
          ]
        })
      }),
      /* @__PURE__ */ jsx5("div", {
        children: /* @__PURE__ */ jsxs4(Button2, {
          variant: "outline",
          disabled: Object.keys(keymap).length === 0,
          onClick: () => setResetOpen(true),
          children: [
            /* @__PURE__ */ jsx5(Undo2Icon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            }),
            "Reset all…"
          ]
        })
      }),
      /* @__PURE__ */ jsx5(ConfirmationDialog2, {
        open: isResetOpen,
        title: "Reset all shortcuts?",
        description: "Every command gets its default shortcuts back.",
        confirmLabel: "Reset",
        confirmIcon: /* @__PURE__ */ jsx5(Undo2Icon, {
          "aria-hidden": "true",
          "data-icon": "inline-start"
        }),
        onOpenChange: setResetOpen,
        onConfirm: () => {
          setEditing(undefined);
          commands.setSettings({ keymap: {} });
        }
      })
    ]
  });
}
function ShortcutEditor({
  shortcuts,
  group,
  title = "Customize keyboard shortcuts"
}) {
  const [isOpen, setOpen] = useState4(false);
  useCommands2([
    {
      id: EDIT_SHORTCUTS_ID,
      label: `${title}…`,
      group,
      keywords: ["keys", "hotkeys", "remap"],
      shortcuts,
      run: () => setOpen(true)
    }
  ]);
  return /* @__PURE__ */ jsx5(Dialog2, {
    open: isOpen,
    onOpenChange: setOpen,
    children: /* @__PURE__ */ jsxs4(DialogContent2, {
      size: "wide",
      children: [
        /* @__PURE__ */ jsxs4(DialogHeader2, {
          children: [
            /* @__PURE__ */ jsx5(DialogTitle2, {
              children: title
            }),
            /* @__PURE__ */ jsx5(DialogDescription2, {
              children: "Choose a shortcut to change it."
            })
          ]
        }),
        /* @__PURE__ */ jsx5(ShortcutEditorPanel, {}),
        /* @__PURE__ */ jsx5(DialogFooter2, {
          children: /* @__PURE__ */ jsxs4(DialogClose2, {
            render: /* @__PURE__ */ jsx5(Button2, {}),
            children: [
              /* @__PURE__ */ jsx5(CheckIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              }),
              "Done"
            ]
          })
        })
      ]
    })
  });
}
// src/components/shortcuts/ShortcutList.tsx
import { Fragment as Fragment4, useId as useId2, useState as useState5 } from "react";
import { PencilIcon } from "lucide-react";
import { jsx as jsx6, jsxs as jsxs5 } from "react/jsx-runtime";
"use client";
function SingleKeySwitch() {
  const commands = useCommandRegistry2();
  const { isSingleKeyEnabled } = useShortcutSettings();
  const id = useId2();
  const example = groupEntries(useCommandEntries(), () => true, UNGROUPED_HEADING).flatMap((group) => group.rows).flatMap((row) => row.entry.shortcuts).find((shortcut) => isCharacterShortcut2(shortcut, commands.platform));
  if (example === undefined)
    return null;
  return /* @__PURE__ */ jsxs5(Field2, {
    orientation: "horizontal",
    children: [
      /* @__PURE__ */ jsx6(Switch2, {
        id,
        checked: isSingleKeyEnabled,
        onCheckedChange: (isEnabled) => commands.setSettings({ isSingleKeyEnabled: isEnabled }),
        "aria-describedby": `${id}-description`
      }),
      /* @__PURE__ */ jsxs5(FieldContent2, {
        children: [
          /* @__PURE__ */ jsx6(FieldLabel2, {
            htmlFor: id,
            children: "Single-key shortcuts"
          }),
          /* @__PURE__ */ jsxs5(FieldDescription2, {
            id: `${id}-description`,
            wrap: "normal",
            children: [
              "Shortcuts that start with a plain key, such as ",
              formatShortcut2(example, commands.platform).text,
              "."
            ]
          })
        ]
      })
    ]
  });
}
function ShortcutListPanel() {
  const groups = groupEntries(useCommandEntries(), ({ entry }) => entry.shortcuts.length > 0, UNGROUPED_HEADING);
  return /* @__PURE__ */ jsx6("div", {
    "data-slot": "shortcut-list",
    className: "flex flex-col gap-panel",
    children: groups.map(({ heading, rows }) => /* @__PURE__ */ jsxs5("section", {
      "aria-label": heading,
      className: "flex flex-col gap-2",
      children: [
        /* @__PURE__ */ jsx6(Text2, {
          render: /* @__PURE__ */ jsx6("h3", {}),
          size: "xs",
          tone: "muted",
          weight: "medium",
          children: heading
        }),
        /* @__PURE__ */ jsx6(DescriptionList2, {
          orientation: "horizontal",
          children: rows.map(({ entry, label }) => /* @__PURE__ */ jsxs5(DescriptionListItem2, {
            children: [
              /* @__PURE__ */ jsx6(DescriptionTerm2, {
                tone: "default",
                children: label
              }),
              /* @__PURE__ */ jsx6(DescriptionDetails2, {
                children: /* @__PURE__ */ jsxs5("span", {
                  className: "flex flex-wrap items-center gap-1",
                  children: [
                    entry.activeShortcuts.map((shortcut, index) => /* @__PURE__ */ jsxs5(Fragment4, {
                      children: [
                        index > 0 && /* @__PURE__ */ jsx6(Text2, {
                          render: /* @__PURE__ */ jsx6("span", {}),
                          size: "xs",
                          tone: "muted",
                          children: "or"
                        }),
                        /* @__PURE__ */ jsx6(ShortcutKeys2, {
                          shortcut
                        })
                      ]
                    }, shortcut)),
                    entry.activeShortcuts.length === 0 && /* @__PURE__ */ jsx6(Text2, {
                      render: /* @__PURE__ */ jsx6("span", {}),
                      size: "xs",
                      tone: "muted",
                      children: "Off"
                    })
                  ]
                })
              })
            ]
          }, entry.id))
        })
      ]
    }, heading))
  });
}
var DEFAULT_SHORTCUTS = ["?", "Mod+/"];
function ShortcutList({
  shortcuts = DEFAULT_SHORTCUTS,
  group,
  title = "Keyboard shortcuts",
  children
}) {
  const [isOpen, setOpen] = useState5(false);
  useCommands2([
    { id: SHOW_SHORTCUTS_ID, label: title, group, keywords: ["keys", "hotkeys"], shortcuts, run: () => setOpen(true) }
  ]);
  const editor = useCommandEntries().find((entry) => entry.id === EDIT_SHORTCUTS_ID);
  return /* @__PURE__ */ jsx6(Dialog2, {
    open: isOpen,
    onOpenChange: setOpen,
    children: /* @__PURE__ */ jsxs5(DialogContent2, {
      children: [
        /* @__PURE__ */ jsxs5(DialogHeader2, {
          children: [
            /* @__PURE__ */ jsx6(DialogTitle2, {
              children: title
            }),
            /* @__PURE__ */ jsx6(DialogDescription2, {
              children: "What you can press here."
            })
          ]
        }),
        /* @__PURE__ */ jsx6(SingleKeySwitch, {}),
        children,
        /* @__PURE__ */ jsx6(ScrollArea2, {
          className: "min-h-0 flex-1",
          children: /* @__PURE__ */ jsx6(ShortcutListPanel, {})
        }),
        editor && /* @__PURE__ */ jsx6(DialogFooter2, {
          children: /* @__PURE__ */ jsxs5(CommandButton, {
            commandId: EDIT_SHORTCUTS_ID,
            hint: "none",
            variant: "outline",
            onClickCapture: () => setOpen(false),
            children: [
              /* @__PURE__ */ jsx6(PencilIcon, {
                "aria-hidden": "true",
                "data-icon": "inline-start"
              }),
              editor.label
            ]
          })
        })
      ]
    })
  });
}
// src/components/shortcuts/hooks/useCommandSource.ts
import { useIsoLayoutEffect } from "@base-ui/utils/useIsoLayoutEffect";
import { useRef as useRef3 } from "react";
function useCommandSource({
  group,
  id = group,
  minimumLength,
  search
}) {
  const commands = useCommandRegistry2();
  const latest = useRef3(search);
  useIsoLayoutEffect(() => {
    latest.current = search;
  });
  useIsoLayoutEffect(() => commands.addSource({
    id,
    group,
    minimumLength,
    search: (query, request) => latest.current(query, request)
  }), [commands, id, group, minimumLength]);
}
export {
  CommandButton,
  CommandMenuItem,
  CommandMenuItems,
  CommandProvider,
  ShortcutEditor,
  ShortcutEditorPanel,
  ShortcutHint2 as ShortcutHint,
  ShortcutInput,
  ShortcutKeys2 as ShortcutKeys,
  ShortcutList,
  ShortcutListPanel,
  SingleKeySwitch,
  useCommand2 as useCommand,
  useCommandEntries,
  useCommandRegistry2 as useCommandRegistry,
  useCommandSource,
  useCommands2 as useCommands,
  useShortcutSettings
};
