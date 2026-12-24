import {
  formatShortcut2
} from "./chunk-xgxrckbs.js";
import {
  Kbd2,
  KbdGroup2
} from "./chunk-9rbfjqwf.js";

// src/components/shortcuts/constants.ts
var SHOW_SHORTCUTS_ID = "shortcuts.show";
var EDIT_SHORTCUTS_ID = "shortcuts.edit";
var UNGROUPED_HEADING = "General";

// src/components/shortcuts/getAriaShortcuts.ts
function getAriaShortcuts(entry, platform) {
  const names = entry.activeShortcuts.map((shortcut) => formatShortcut2(shortcut, platform).aria);
  return names.filter((name) => name !== undefined).join(" ") || undefined;
}

// src/components/shortcuts/hooks/useCommandContext.ts
import { use } from "react";

// src/components/shortcuts/CommandContext.ts
import { createContext } from "react";
var CommandContext = createContext(null);

// src/components/shortcuts/hooks/useCommandContext.ts
function useCommandContext() {
  const context = use(CommandContext);
  if (!context)
    throw new Error("Command components and hooks require CommandProvider.");
  return context;
}

// src/components/shortcuts/hooks/useCommands.ts
import { useIsoLayoutEffect } from "@base-ui/utils/useIsoLayoutEffect";
import { useRef } from "react";

// src/components/shortcuts/hooks/useCommandRegistry.ts
function useCommandRegistry2() {
  return useCommandContext().commands;
}

// src/components/shortcuts/hooks/useCommands.ts
function useCommands2(list, { within, exclusive } = {}) {
  const commands = useCommandRegistry2();
  const latest = useRef(list);
  useIsoLayoutEffect(() => {
    latest.current = list;
  });
  useIsoLayoutEffect(() => commands.add(() => latest.current, { within: within && (() => within.current), exclusive }), [commands, within, exclusive]);
  useIsoLayoutEffect(() => commands.refresh());
}

// src/components/shortcuts/ShortcutHint.tsx
import {
  ArrowBigUpIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowRightToLineIcon,
  ArrowUpIcon,
  ChevronUpIcon,
  CommandIcon,
  CornerDownLeftIcon,
  DeleteIcon,
  OptionIcon
} from "lucide-react";

// src/components/shortcuts/hooks/useCommand.ts
import { useSyncExternalStore } from "react";
function useCommand2(id) {
  const commands = useCommandRegistry2();
  const read = () => commands.getEntry(id);
  return useSyncExternalStore(commands.subscribe, read, read);
}

// src/components/shortcuts/ShortcutHint.tsx
import { jsx, jsxs } from "react/jsx-runtime";
"use client";
var KEY_ICONS = {
  "⌘": CommandIcon,
  "⌥": OptionIcon,
  "⇧": ArrowBigUpIcon,
  "⌃": ChevronUpIcon,
  "⌫": DeleteIcon,
  "↵": CornerDownLeftIcon,
  "⇥": ArrowRightToLineIcon,
  "↑": ArrowUpIcon,
  "↓": ArrowDownIcon,
  "←": ArrowLeftIcon,
  "→": ArrowRightIcon
};
function KeyName({ name }) {
  const Icon = KEY_ICONS[name];
  return Icon ? /* @__PURE__ */ jsx(Icon, {}) : /* @__PURE__ */ jsx("span", {
    className: "text-trim-cap",
    children: name
  });
}
function ShortcutKeys2({ shortcut, isDecorative = false, density }) {
  const { platform } = useCommandRegistry2();
  const { steps, text } = formatShortcut2(shortcut, platform);
  return /* @__PURE__ */ jsx(KbdGroup2, {
    density,
    dir: "ltr",
    ...isDecorative ? { "aria-hidden": true } : { role: "img", "aria-label": text },
    children: steps.map((keys, index) => /* @__PURE__ */ jsxs("span", {
      "aria-hidden": true,
      className: "inline-flex items-center gap-1",
      children: [
        index > 0 && /* @__PURE__ */ jsx("span", {
          className: "font-sans text-xs font-normal text-muted-foreground",
          children: "then"
        }),
        keys.map((key) => /* @__PURE__ */ jsx(Kbd2, {
          children: /* @__PURE__ */ jsx(KeyName, {
            name: key
          })
        }, key))
      ]
    }, index))
  });
}
function ShortcutHint2({ commandId, ...props }) {
  const [shortcut] = useCommand2(commandId)?.activeShortcuts ?? [];
  return shortcut === undefined ? null : /* @__PURE__ */ jsx(ShortcutKeys2, {
    shortcut,
    ...props
  });
}

export { SHOW_SHORTCUTS_ID, EDIT_SHORTCUTS_ID, UNGROUPED_HEADING, getAriaShortcuts, CommandContext, useCommandContext, useCommandRegistry2, useCommands2, useCommand2, ShortcutKeys2, ShortcutHint2 };
