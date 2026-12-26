import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-s38pbnez.js";
import {
  InputGroup2,
  InputGroupAddon2,
  InputGroupInput2
} from "./chunk-dkk2g9m6.js";
import {
  field,
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ConversationSearch.tsx
import { ChevronDownIcon, ChevronUpIcon, SearchIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function ConversationSearch2({
  query,
  hits,
  activeIndex,
  onQueryChange,
  onStep,
  ...props
}) {
  const index = hits.length === 0 ? -1 : Math.min(Math.max(activeIndex, 0), hits.length - 1);
  const active = index === -1 ? undefined : hits[index];
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ConversationSearch",
    "data-slot": "conversation-search",
    className: cn2("flex w-full max-w-sm gap-2"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex min-w-0 flex-1 flex-col gap-2",
        children: [
          /* @__PURE__ */ jsxs(InputGroup2, {
            children: [
              /* @__PURE__ */ jsx(InputGroupAddon2, {
                children: /* @__PURE__ */ jsx(SearchIcon, {
                  "aria-hidden": "true"
                })
              }),
              /* @__PURE__ */ jsx(InputGroupInput2, {
                value: query,
                readOnly: !onQueryChange,
                onChange: (event) => onQueryChange?.(event.target.value),
                placeholder: "Find in conversation",
                "aria-label": "Find in conversation"
              }),
              /* @__PURE__ */ jsxs(InputGroupAddon2, {
                align: "inline-end",
                children: [
                  /* @__PURE__ */ jsx("span", {
                    className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
                    children: hits.length === 0 ? "0" : `${index + 1}/${hits.length}`
                  }),
                  onStep && /* @__PURE__ */ jsxs(Fragment, {
                    children: [
                      /* @__PURE__ */ jsx(Button2, {
                        type: "button",
                        "aria-label": "Previous match",
                        onClick: () => onStep(-1),
                        disabled: hits.length === 0,
                        variant: "ghost",
                        size: "icon",
                        children: /* @__PURE__ */ jsx(ChevronUpIcon, {
                          "aria-hidden": "true"
                        })
                      }),
                      /* @__PURE__ */ jsx(Button2, {
                        type: "button",
                        "aria-label": "Next match",
                        onClick: () => onStep(1),
                        disabled: hits.length === 0,
                        variant: "ghost",
                        size: "icon",
                        children: /* @__PURE__ */ jsx(ChevronDownIcon, {
                          "aria-hidden": "true"
                        })
                      })
                    ]
                  })
                ]
              })
            ]
          }),
          active && /* @__PURE__ */ jsxs("div", {
            className: cn2(field, "fade-in animate-in rounded-md px-3 py-2 text-sm leading-relaxed duration-200"),
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "text-muted-foreground",
                children: active.before
              }),
              /* @__PURE__ */ jsx("mark", {
                className: "rounded-sm bg-warning/25 px-0.5 text-foreground",
                children: active.match
              }),
              /* @__PURE__ */ jsx("span", {
                className: "text-muted-foreground",
                children: active.after
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        "aria-hidden": "true",
        className: "bg-foreground/[0.04] inset-ring-border relative w-2 shrink-0 rounded-full inset-ring forced-colors:border",
        children: /* @__PURE__ */ jsx("div", {
          className: "absolute inset-x-0 inset-y-1",
          children: hits.map((hit, i) => /* @__PURE__ */ jsx("span", {
            className: cn2("absolute inset-s-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full forced-color-adjust-none rtl:translate-x-1/2", i === index ? "z-10 h-1.5 w-full bg-warning forced-colors:bg-[Highlight]" : "size-1 bg-muted-foreground forced-colors:bg-[CanvasText]"),
            style: { top: `${hit.position}%` }
          }, hit.id))
        })
      })
    ]
  });
}

export { ConversationSearch2 };
