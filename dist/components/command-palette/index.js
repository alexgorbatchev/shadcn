import {
  cn2
} from "../../chunk-sz57pn6b.js";
import {
  IconSlot2
} from "../../chunk-fsemjvmp.js";
import"../../chunk-xgxrckbs.js";
import"../../chunk-r4m2rwnx.js";
import"../../chunk-sngtcwn2.js";
import"../../chunk-311evavt.js";
import"../../chunk-e6hk39ev.js";
import"../../chunk-y27kesza.js";
import"../../chunk-jpvw9xqy.js";
import {
  Button2
} from "../../chunk-yscdz662.js";
import"../../chunk-jdc2mrsd.js";
import"../../chunk-np94mjw0.js";
import"../../chunk-gthhk560.js";
import"../../chunk-matp54pw.js";
import"../../chunk-15kgb7k8.js";
import"../../chunk-pwpq40nx.js";
import {
  Command2,
  CommandDialog2,
  CommandInput2,
  CommandList2,
  CommandEmpty2,
  CommandGroup2,
  CommandItem2,
  CommandShortcut2
} from "../../chunk-qpx94jgk.js";
import"../../chunk-gtnw2a5n.js";
import {
  Text2
} from "../../chunk-p9p2zqfh.js";
import {
  UNGROUPED_HEADING,
  getAriaShortcuts,
  useCommandContext,
  useCommands2,
  ShortcutKeys2
} from "../../chunk-ct1srwqv.js";
import"../../chunk-0be540y0.js";
import"../../chunk-7rgee5rs.js";
import {
  createPaletteModel2
} from "../../chunk-e9m9qwkk.js";

// src/components/command-palette/CommandPalette.tsx
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var OPEN_PALETTE_ID = "palette.open";
var CLOSE_PALETTE_ID = "palette.close";
var DEFAULT_SHORTCUTS = ["Mod+K"];
function PaletteItemContent({ item, icon }) {
  const { entry, parentLabel, matchedKeyword } = item;
  const note = cn2("wrap-anywhere whitespace-normal text-xs text-muted-foreground", icon && "ps-[calc(1rem+var(--ag-control-gap))]");
  return /* @__PURE__ */ jsxs("span", {
    className: "flex min-w-0 flex-1 flex-col",
    children: [
      /* @__PURE__ */ jsxs("span", {
        className: "flex min-w-0 items-start gap-control-gap",
        children: [
          icon && /* @__PURE__ */ jsx(IconSlot2, {
            children: icon
          }),
          /* @__PURE__ */ jsxs("span", {
            className: "truncate",
            children: [
              parentLabel && /* @__PURE__ */ jsxs(Fragment, {
                children: [
                  /* @__PURE__ */ jsxs("span", {
                    className: "text-muted-foreground",
                    children: [
                      parentLabel,
                      " ",
                      /* @__PURE__ */ jsx(IconSlot2, {
                        children: /* @__PURE__ */ jsx(ChevronRightIcon, {
                          "aria-hidden": true,
                          className: "size-4 rtl:rotate-180"
                        })
                      })
                    ]
                  }),
                  " "
                ]
              }),
              entry.label
            ]
          })
        ]
      }),
      entry.description && /* @__PURE__ */ jsx("span", {
        className: note,
        children: entry.description
      }),
      matchedKeyword && /* @__PURE__ */ jsxs("span", {
        className: note,
        children: [
          "Matches ",
          matchedKeyword
        ]
      })
    ]
  });
}
function PaletteDialog({
  options,
  shortcuts,
  onClose,
  title,
  placeholder,
  renderItem,
  renderEmpty = (query) => `Nothing matches “${query}”`,
  density
}) {
  const { commands, renderIcon } = useCommandContext();
  const [model] = useState(() => createPaletteModel2(commands, options));
  const { query, groups, parent, isLoading, failedGroups } = useSyncExternalStore(model.subscribe, model.getState);
  const [highlight, setHighlight] = useState("");
  const root = useRef(null);
  const input = useRef(null);
  useEffect(() => () => model.dispose(), [model]);
  useCommands2([{ id: CLOSE_PALETTE_ID, label: "Close", hiddenFrom: ["palette", "shortcuts"], shortcuts, run: onClose }], {
    within: root
  });
  const items = groups.flatMap((group) => group.items);
  const highlighted = items.some((item) => item.key === highlight) ? highlight : items.find((item) => !item.entry.disabledReason)?.key ?? items[0]?.key ?? "";
  const back = () => {
    model.back();
    input.current?.focus();
  };
  return /* @__PURE__ */ jsx(CommandDialog2, {
    open: true,
    size: "wide",
    density,
    className: "top-[10dvh] bottom-auto my-0 max-h-[80dvh]",
    onOpenChange: (isOpen) => {
      if (!isOpen)
        onClose();
    },
    title,
    description: "Type to search, then press Enter to run.",
    children: /* @__PURE__ */ jsxs(Command2, {
      ref: root,
      label: parent?.label ?? title,
      shouldFilter: false,
      loop: true,
      vimBindings: false,
      value: highlighted,
      onValueChange: setHighlight,
      onKeyDown: (event) => {
        if (event.key !== "Backspace" || query || !parent)
          return;
        event.preventDefault();
        back();
      },
      children: [
        /* @__PURE__ */ jsx(CommandInput2, {
          ref: input,
          placeholder: parent ? `${parent.label}…` : placeholder,
          value: query,
          onValueChange: model.setQuery
        }),
        parent && /* @__PURE__ */ jsx("div", {
          className: "px-2 pt-1",
          children: /* @__PURE__ */ jsxs(Button2, {
            size: "xs",
            variant: "ghost",
            "aria-label": "Back to all commands",
            onClick: back,
            children: [
              /* @__PURE__ */ jsx(ChevronLeftIcon, {}),
              parent.label
            ]
          })
        }),
        /* @__PURE__ */ jsxs(CommandList2, {
          label: parent?.label ?? title,
          className: "max-h-[min(28rem,65dvh)]",
          children: [
            !isLoading && failedGroups.length === 0 && /* @__PURE__ */ jsx(CommandEmpty2, {
              children: renderEmpty(query)
            }),
            groups.map((group) => /* @__PURE__ */ jsxs(CommandGroup2, {
              heading: group.heading ?? (groups.length > 1 ? UNGROUPED_HEADING : undefined),
              children: [
                group.items.map((item) => {
                  const { entry, key } = item;
                  const [shortcut] = entry.activeShortcuts;
                  return /* @__PURE__ */ jsxs(CommandItem2, {
                    value: key,
                    touchTarget: true,
                    "aria-keyshortcuts": getAriaShortcuts(entry, commands.platform),
                    disabledReason: entry.disabledReason,
                    onDisabledSelect: () => void model.choose(item)?.(),
                    onSelect: () => {
                      const run = model.choose(item);
                      if (!run)
                        return;
                      onClose();
                      setTimeout(run, 0);
                    },
                    children: [
                      renderItem?.(item) ?? /* @__PURE__ */ jsx(PaletteItemContent, {
                        item,
                        icon: renderIcon?.(entry)
                      }),
                      shortcut !== undefined && /* @__PURE__ */ jsx(CommandShortcut2, {
                        children: /* @__PURE__ */ jsx(ShortcutKeys2, {
                          shortcut,
                          isDecorative: true
                        })
                      })
                    ]
                  }, key);
                }),
                group.hiddenCount > 0 && /* @__PURE__ */ jsxs(Text2, {
                  size: "xs",
                  tone: "muted",
                  className: "px-control-x py-1",
                  children: [
                    group.hiddenCount,
                    " more, type to narrow"
                  ]
                })
              ]
            }, group.heading ?? ""))
          ]
        }),
        /* @__PURE__ */ jsxs("div", {
          role: "status",
          className: "px-3 text-xs text-muted-foreground not-empty:py-2",
          children: [
            isLoading && "Searching…",
            !isLoading && failedGroups.length > 0 && `Could not search ${failedGroups.join(", ")}.`
          ]
        })
      ]
    })
  });
}
function CommandPalette({
  shortcuts = DEFAULT_SHORTCUTS,
  group,
  title = "Search commands",
  placeholder = "Search commands…",
  recentLimit,
  recentHeading,
  groupLimit,
  searchDelay,
  ...look
}) {
  const { commands } = useCommandContext();
  const [opened, setOpened] = useState();
  useCommands2([
    { id: OPEN_PALETTE_ID, label: title, group, shortcuts, hiddenFrom: ["palette"], run: () => setOpened({}) }
  ]);
  useEffect(() => commands.addChooser((commandId) => setOpened({ commandId })), [commands]);
  if (!opened)
    return null;
  return /* @__PURE__ */ jsx(PaletteDialog, {
    ...look,
    title,
    placeholder,
    shortcuts,
    options: { recentLimit, recentHeading, groupLimit, searchDelay, ...opened },
    onClose: () => setOpened(undefined)
  });
}
export {
  CommandPalette
};
