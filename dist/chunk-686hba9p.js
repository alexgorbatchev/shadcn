import {
  CommandList2,
  CommandEmpty2,
  CommandGroup2,
  CommandItem2,
  CommandShortcut2
} from "./chunk-ffr2nb83.js";

// src/components/command/CommandPaletteList.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function CommandPaletteList({
  label,
  className,
  empty,
  groups,
  getRow
}) {
  return /* @__PURE__ */ jsxs(CommandList2, {
    label,
    className,
    children: [
      empty != null && /* @__PURE__ */ jsx(CommandEmpty2, {
        children: empty
      }),
      groups.map(({ key, heading, items, footer }) => /* @__PURE__ */ jsxs(CommandGroup2, {
        heading,
        children: [
          items.map((item) => {
            const { value, children, icon, shortcut, ...props } = getRow(item);
            return /* @__PURE__ */ jsxs(CommandItem2, {
              value,
              ...props,
              children: [
                icon,
                children,
                shortcut != null && /* @__PURE__ */ jsx(CommandShortcut2, {
                  children: shortcut
                })
              ]
            }, value);
          }),
          footer
        ]
      }, key))
    ]
  });
}

export { CommandPaletteList };
