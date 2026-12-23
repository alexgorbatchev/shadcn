import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-9dt4nref.js";
import {
  MenuPopup,
  MenuItem2
} from "./chunk-9351z63q.js";
import {
  DropdownMenu2,
  DropdownMenuTrigger2
} from "./chunk-k9921w4y.js";
import {
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/RegenerateMenu.tsx
import { RefreshCwIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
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
    className: cn2(cn2("flex w-full max-w-sm flex-col gap-2"), className),
    ...props,
    children: /* @__PURE__ */ jsxs(DropdownMenu2, {
      open,
      onOpenChange: (next) => onOpenChange?.(next),
      children: [
        /* @__PURE__ */ jsx(DropdownMenuTrigger2, {
          disabled: !onOpenChange,
          render: /* @__PURE__ */ jsx(Button2, {
            "aria-label": "Regenerate with a different model",
            variant: "ghost",
            size: "icon"
          }),
          children: /* @__PURE__ */ jsx(RefreshCwIcon, {
            "aria-hidden": "true"
          })
        }),
        /* @__PURE__ */ jsx(MenuPopup, {
          children: options.map((option) => {
            const content = /* @__PURE__ */ jsxs(Fragment, {
              children: [
                /* @__PURE__ */ jsx("span", {
                  className: "min-w-0 flex-1 truncate text-base",
                  children: option.label
                }),
                /* @__PURE__ */ jsx("span", {
                  className: cn2(mono, "text-muted-foreground shrink-0"),
                  children: option.id === currentId ? "current" : option.detail
                })
              ]
            });
            return /* @__PURE__ */ jsx(MenuItem2, {
              disabled: !onPick,
              onClick: () => onPick?.(option.id),
              children: content
            }, option.id);
          })
        })
      ]
    })
  });
}

export { RegenerateMenu2 };
