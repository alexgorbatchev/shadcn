import {
  Button2
} from "./chunk-p1sd2xb7.js";

// src/components/TableSortButton.tsx
import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function TableSortButton({
  direction,
  priority,
  compact = false,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs(Button2, {
    type: "button",
    variant: "plain",
    size: "inline",
    className: compact ? "-mx-1 px-1 gap-0.5 underline decoration-muted-foreground underline-offset-2 hover:decoration-current [&>svg]:size-3" : "-mx-1 px-1 underline-offset-4 hover:underline",
    ...props,
    children: [
      children,
      priority !== undefined && /* @__PURE__ */ jsx("span", {
        "aria-hidden": "true",
        className: "inline-flex h-3.5 min-w-3.5 items-center justify-center rounded-sm bg-muted px-0.5 text-[10px] leading-none text-foreground",
        children: priority
      }),
      direction === "asc" ? /* @__PURE__ */ jsx(ArrowUpIcon, {
        "aria-hidden": "true"
      }) : direction === "desc" ? /* @__PURE__ */ jsx(ArrowDownIcon, {
        "aria-hidden": "true"
      }) : !compact && /* @__PURE__ */ jsx(ChevronsUpDownIcon, {
        "aria-hidden": "true"
      })
    ]
  });
}

export { TableSortButton };
