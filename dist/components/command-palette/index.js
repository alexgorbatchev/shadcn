import {
  cn2
} from "../../chunk-0crpymmr.js";
import {
  IconSlot2
} from "../../chunk-hf8tp1xr.js";
import"../../chunk-xgxrckbs.js";
import"../../chunk-r4m2rwnx.js";
import"../../chunk-sngtcwn2.js";
import"../../chunk-311evavt.js";
import"../../chunk-rjjwytbx.js";
import"../../chunk-y27kesza.js";
import"../../chunk-jpvw9xqy.js";
import {
  Button2
} from "../../chunk-9b8pb1x0.js";
import"../../chunk-c79b4tq0.js";
import"../../chunk-0jqgcy52.js";
import"../../chunk-gthhk560.js";
import"../../chunk-psyx0tcy.js";
import"../../chunk-yesgb9c1.js";
import"../../chunk-8ntb708w.js";
import {
  Command2,
  CommandDialog2,
  CommandInput2
} from "../../chunk-q3kbsk6t.js";
import {
  CommandPaletteList
} from "../../chunk-z9ktmtan.js";
import"../../chunk-z3wcfch9.js";
import {
  Text2
} from "../../chunk-ae9x09s7.js";
import {
  UNGROUPED_HEADING,
  getAriaShortcuts,
  useCommandContext,
  useCommands2,
  ShortcutKeys2
} from "../../chunk-jfr6eyyd.js";
import"../../chunk-6zmerw5z.js";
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
    className: "top-[calc(var(--visible-top,0px)+0.1*var(--visible-height,100dvh))] bottom-auto my-0 max-h-[calc(0.8*var(--visible-height,100dvh))]",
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
        /* @__PURE__ */ jsx(CommandPaletteList, {
          label: parent?.label ?? title,
          className: "max-h-[min(28rem,calc(0.65*var(--visible-height,100dvh)))]",
          empty: !isLoading && failedGroups.length === 0 ? /* @__PURE__ */ jsx(Fragment, {
            children: renderEmpty(query)
          }) : undefined,
          groups: groups.map((group) => ({
            key: group.heading ?? "",
            heading: group.heading ?? (groups.length > 1 ? UNGROUPED_HEADING : undefined),
            items: group.items,
            footer: group.hiddenCount > 0 ? /* @__PURE__ */ jsxs(Text2, {
              size: "xs",
              tone: "muted",
              className: "px-control-x py-1",
              children: [
                group.hiddenCount,
                " more, type to narrow"
              ]
            }) : undefined
          })),
          getRow: (item) => {
            const { entry, key } = item;
            const [shortcut] = entry.activeShortcuts;
            return {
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
              children: renderItem?.(item) ?? /* @__PURE__ */ jsx(PaletteItemContent, {
                item,
                icon: renderIcon?.(entry)
              }),
              shortcut: shortcut !== undefined ? /* @__PURE__ */ jsx(ShortcutKeys2, {
                shortcut,
                isDecorative: true
              }) : undefined
            };
          }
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
