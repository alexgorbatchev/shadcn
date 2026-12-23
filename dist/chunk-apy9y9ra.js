import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  Button2
} from "./chunk-3bh94gze.js";
import {
  paper,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/ToolGroup.tsx
import { CheckIcon, ChevronRightIcon, Loader2Icon, XIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function ToolGroup2({ label, tools, open, onOpenChange, className, ...props }) {
  const running = tools.filter((tool) => tool.state === "running").length;
  const failed = tools.filter((tool) => tool.state === "failed").length;
  const headerClassName = cn2("flex items-center gap-2.5 px-3.5 py-2.5 text-start", onOpenChange && "hover:bg-foreground/[0.03] transition-colors");
  const header = /* @__PURE__ */ jsxs(Fragment, {
    children: [
      /* @__PURE__ */ jsx(ChevronRightIcon, {
        "aria-hidden": "true",
        className: cn2("size-4")
      }),
      /* @__PURE__ */ jsx("span", {
        className: "min-w-0 flex-1 truncate text-base",
        children: label
      }),
      /* @__PURE__ */ jsx("span", {
        className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
        children: running > 0 ? `${tools.length - running}/${tools.length}` : failed > 0 ? `${failed} failed` : `${tools.length} done`
      }),
      running > 0 ? /* @__PURE__ */ jsx(Loader2Icon, {
        "aria-hidden": "true",
        className: cn2("size-4", "animate-spin motion-reduce:animate-none")
      }) : failed > 0 ? /* @__PURE__ */ jsx(XIcon, {
        "aria-hidden": "true",
        className: cn2("size-4", "text-destructive")
      }) : /* @__PURE__ */ jsx(CheckIcon, {
        "aria-hidden": "true",
        className: cn2("size-4")
      })
    ]
  });
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ToolGroup",
    "data-slot": "tool-group",
    className: cn2(cn2(paper, "flex w-full max-w-sm flex-col overflow-hidden rounded-md"), className),
    ...props,
    children: [
      onOpenChange ? /* @__PURE__ */ jsx(Button2, {
        type: "button",
        "aria-expanded": open,
        onClick: () => onOpenChange(!open),
        variant: "ghost",
        children: header
      }) : /* @__PURE__ */ jsx("div", {
        className: headerClassName,
        children: header
      }),
      open && /* @__PURE__ */ jsx("div", {
        className: "border-foreground/[0.06] fade-in slide-in-from-top-1 animate-in flex flex-col border-t duration-200",
        children: tools.map((tool) => /* @__PURE__ */ jsxs("div", {
          className: "flex items-center gap-2.5 px-3.5 py-2",
          children: [
            /* @__PURE__ */ jsx("span", {
              className: "flex size-3.5 shrink-0 items-center justify-center",
              children: tool.state === "running" ? /* @__PURE__ */ jsx(Loader2Icon, {
                "aria-hidden": "true",
                className: cn2("size-4", "animate-spin motion-reduce:animate-none")
              }) : tool.state === "failed" ? /* @__PURE__ */ jsx(XIcon, {
                "aria-hidden": "true",
                className: cn2("size-4", "text-destructive")
              }) : /* @__PURE__ */ jsx(CheckIcon, {
                "aria-hidden": "true",
                className: cn2("size-4")
              })
            }),
            /* @__PURE__ */ jsx("span", {
              className: cn2(mono, "text-muted-foreground shrink-0"),
              children: tool.name
            }),
            /* @__PURE__ */ jsx("span", {
              className: "text-foreground min-w-0 flex-1 truncate text-base",
              children: tool.target
            }),
            tool.durationMs !== undefined && /* @__PURE__ */ jsxs("span", {
              className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
              children: [
                tool.durationMs,
                "ms"
              ]
            })
          ]
        }, tool.id))
      })
    ]
  });
}

export { ToolGroup2 };
