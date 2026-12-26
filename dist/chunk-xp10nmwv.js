import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-s38pbnez.js";
import {
  MenuPopup,
  MenuItem2
} from "./chunk-79s8xred.js";
import {
  DropdownMenu2,
  DropdownMenuTrigger2
} from "./chunk-k9921w4y.js";

// src/components/assistant-ui/elements/RegenerateMenu.tsx
import { CheckIcon, RefreshCwIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function RegenerateMenu2({
  options,
  open,
  currentId,
  onOpenChange,
  onPick,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "RegenerateMenu",
    "data-slot": "regenerate-menu",
    className: cn2("flex w-full max-w-sm flex-col gap-2", className),
    ...props,
    children: /* @__PURE__ */ jsxs(DropdownMenu2, {
      open,
      onOpenChange: (next) => onOpenChange?.(next),
      children: [
        /* @__PURE__ */ jsx(DropdownMenuTrigger2, {
          disabled: !onOpenChange,
          render: /* @__PURE__ */ jsx(Button2, {
            "aria-label": "Regenerate with a different model",
            variant: "outline",
            size: "icon",
            hitArea: "large"
          }),
          children: /* @__PURE__ */ jsx(RefreshCwIcon, {
            "aria-hidden": "true"
          })
        }),
        /* @__PURE__ */ jsx(MenuPopup, {
          children: options.map((option) => /* @__PURE__ */ jsxs(MenuItem2, {
            description: option.detail,
            disabled: !onPick,
            onClick: () => onPick?.(option.id),
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "min-w-0 flex-1 truncate",
                children: option.label
              }),
              /* @__PURE__ */ jsx("span", {
                className: "flex size-4 shrink-0 items-center justify-center",
                children: option.id === currentId && /* @__PURE__ */ jsx(CheckIcon, {
                  "aria-hidden": "true"
                })
              }),
              option.id === currentId && /* @__PURE__ */ jsx("span", {
                className: "sr-only",
                children: "current"
              })
            ]
          }, option.id))
        })
      ]
    })
  });
}

export { RegenerateMenu2 };
