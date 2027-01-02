import {
  Command2,
  CommandInput2
} from "./chunk-ffr2nb83.js";
import {
  CommandPaletteList
} from "./chunk-686hba9p.js";
import {
  Kbd2,
  KbdGroup2
} from "./chunk-6zmerw5z.js";

// src/components/assistant-ui/elements/CommandPalette.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function CommandPalette2({
  commands,
  query,
  activeId,
  onQueryChange,
  onActiveChange,
  onRun,
  ...props
}) {
  const matches = commands.filter((command) => command.label.toLowerCase().includes(query.toLowerCase()));
  const groups = [...new Set(matches.map((command) => command.group))].map((heading) => ({
    key: heading,
    heading,
    items: matches.filter((command) => command.group === heading)
  }));
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "CommandPalette",
    className: "w-full max-w-sm overflow-hidden rounded-sm border border-frame-edge shadow-frame",
    ...props,
    children: /* @__PURE__ */ jsxs(Command2, {
      label: "Type a command",
      shouldFilter: false,
      loop: true,
      value: activeId,
      onValueChange: onActiveChange,
      children: [
        /* @__PURE__ */ jsx(CommandInput2, {
          value: query,
          onValueChange: onQueryChange,
          readOnly: !onQueryChange,
          placeholder: "Type a command",
          "aria-label": "Type a command"
        }),
        /* @__PURE__ */ jsx(CommandPaletteList, {
          label: "Commands",
          empty: /* @__PURE__ */ jsxs(Fragment, {
            children: [
              "No command matches “",
              query,
              "”"
            ]
          }),
          groups,
          getRow: (command) => ({
            value: command.id,
            disabled: !onRun,
            onSelect: () => onRun?.(command.id),
            icon: command.icon && /* @__PURE__ */ jsx(command.icon, {
              "aria-hidden": "true"
            }),
            children: command.label,
            shortcut: command.keys.length > 0 ? /* @__PURE__ */ jsx(KbdGroup2, {
              children: command.keys.map((key) => /* @__PURE__ */ jsx(Kbd2, {
                children: key
              }, key))
            }) : undefined
          })
        })
      ]
    })
  });
}

export { CommandPalette2 };
