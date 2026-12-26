import {
  Command2,
  CommandInput2,
  CommandList2,
  CommandEmpty2,
  CommandGroup2,
  CommandItem2,
  CommandShortcut2
} from "./chunk-xq56x38s.js";
import {
  Kbd2,
  KbdGroup2
} from "./chunk-0be540y0.js";

// src/components/assistant-ui/elements/CommandPalette.tsx
import { jsx, jsxs } from "react/jsx-runtime";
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
  const groups = [...new Set(matches.map((command) => command.group))];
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
        /* @__PURE__ */ jsxs(CommandList2, {
          label: "Commands",
          children: [
            /* @__PURE__ */ jsxs(CommandEmpty2, {
              children: [
                "No command matches “",
                query,
                "”"
              ]
            }),
            groups.map((group) => /* @__PURE__ */ jsx(CommandGroup2, {
              heading: group,
              children: matches.filter((command) => command.group === group).map((command) => /* @__PURE__ */ jsxs(CommandItem2, {
                value: command.id,
                disabled: !onRun,
                onSelect: () => onRun?.(command.id),
                children: [
                  command.icon && /* @__PURE__ */ jsx(command.icon, {
                    "aria-hidden": "true"
                  }),
                  command.label,
                  command.keys.length > 0 && /* @__PURE__ */ jsx(CommandShortcut2, {
                    children: /* @__PURE__ */ jsx(KbdGroup2, {
                      children: command.keys.map((key) => /* @__PURE__ */ jsx(Kbd2, {
                        children: key
                      }, key))
                    })
                  })
                ]
              }, command.id))
            }, group))
          ]
        })
      ]
    })
  });
}

export { CommandPalette2 };
