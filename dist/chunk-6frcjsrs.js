import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  PanelHeader2
} from "./chunk-xceevn92.js";
import {
  IconSlot2
} from "./chunk-t52zjs20.js";
import {
  TaskStateIcon2
} from "./chunk-jtapdk6e.js";
import {
  TriggerChevron
} from "./chunk-n46fkh03.js";
import {
  paper,
  cardBand,
  cardDivider,
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ToolGroup.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function ToolGroup2({ label, tools, open, onOpenChange, className, ...props }) {
  const running = tools.filter((tool) => tool.state === "running").length;
  const failed = tools.filter((tool) => tool.state === "failed").length;
  const header = /* @__PURE__ */ jsxs(Fragment, {
    children: [
      onOpenChange && /* @__PURE__ */ jsx(TriggerChevron, {}),
      /* @__PURE__ */ jsx("span", {
        className: "min-w-0 flex-1 truncate font-medium",
        children: label
      }),
      /* @__PURE__ */ jsx("span", {
        className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
        children: running > 0 ? `${tools.length - running}/${tools.length}` : failed > 0 ? `${failed} failed` : `${tools.length} done`
      }),
      /* @__PURE__ */ jsx(TaskStateIcon2, {
        state: running > 0 ? "working" : failed > 0 ? "failed" : "done"
      })
    ]
  });
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ToolGroup",
    "data-slot": "tool-group",
    "data-scroll": "none",
    className: cn2(cn2(paper, "flex w-full max-w-sm flex-col overflow-hidden rounded-md"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsx(PanelHeader2, {
        component: "ToolGroup",
        isOpen: open,
        onToggle: onOpenChange ? () => onOpenChange(!open) : undefined,
        children: header
      }),
      open && /* @__PURE__ */ jsx("div", {
        className: cn2(cardDivider, "fade-in slide-in-from-top-1 animate-in grid grid-cols-[auto_fit-content(30%)_minmax(0,1fr)_auto] py-1 duration-200 motion-reduce:animate-none"),
        children: tools.map((tool) => /* @__PURE__ */ jsxs("div", {
          className: cn2(cardBand, "col-span-full grid grid-cols-subgrid items-baseline gap-x-2.5"),
          children: [
            /* @__PURE__ */ jsx(IconSlot2, {
              text: "base",
              children: /* @__PURE__ */ jsx(TaskStateIcon2, {
                state: tool.state === "running" ? "working" : tool.state
              })
            }),
            /* @__PURE__ */ jsx("span", {
              className: "sr-only",
              children: tool.state
            }),
            /* @__PURE__ */ jsx("span", {
              className: cn2(mono, "min-w-0 text-muted-foreground wrap-anywhere"),
              children: tool.name
            }),
            /* @__PURE__ */ jsx("span", {
              className: "text-foreground min-w-0 wrap-anywhere text-base",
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
