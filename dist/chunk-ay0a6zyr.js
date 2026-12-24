import {
  Button2
} from "./chunk-j96rq7kq.js";
import {
  Popover2,
  PopoverTrigger2,
  PopoverContent2,
  PopoverTitle2
} from "./chunk-hv45cmc9.js";
import {
  ContextBreakdown2
} from "./chunk-ebeywdc9.js";
import {
  pct,
  announced
} from "./chunk-v8ks0cfq.js";

// src/components/assistant-ui/elements/ComposerContext.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ComposerContext2({ usage, ...props }) {
  const used = usage.system + usage.tools + usage.messages;
  const percentage = announced(pct(used, usage.total));
  return /* @__PURE__ */ jsx("span", {
    ...props,
    "data-testid": "ComposerContext",
    "data-slot": "composer-context",
    children: /* @__PURE__ */ jsxs(Popover2, {
      children: [
        /* @__PURE__ */ jsxs(PopoverTrigger2, {
          openOnHover: true,
          render: /* @__PURE__ */ jsx(Button2, {
            variant: "ghost",
            "aria-label": "Context usage: " + String(percentage) + "%"
          }),
          children: [
            percentage,
            "%"
          ]
        }),
        /* @__PURE__ */ jsxs(PopoverContent2, {
          children: [
            /* @__PURE__ */ jsx(PopoverTitle2, {
              children: "Context usage"
            }),
            /* @__PURE__ */ jsx(ContextBreakdown2, {
              variant: "embedded",
              limit: usage.total * 1000,
              segments: [
                { label: "System", tokens: usage.system * 1000, tone: "primary" },
                { label: "Tools", tokens: usage.tools * 1000, tone: "success" },
                { label: "Messages", tokens: usage.messages * 1000, tone: "warning" }
              ]
            })
          ]
        })
      ]
    })
  });
}

export { ComposerContext2 };
